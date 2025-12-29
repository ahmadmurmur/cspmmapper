/**
 * Claude AI Mapping Service
 * Handles AI-powered mapping of regulatory controls to Prisma policies
 */

const Anthropic = require('@anthropic-ai/sdk');

class ClaudeMappingService {
  constructor(apiKey) {
    this.client = new Anthropic({ apiKey: apiKey || process.env.ANTHROPIC_API_KEY });
    this.model = 'claude-sonnet-4-20250514';
    this.maxTokens = 4096;
  }

  /**
   * System prompt that sets Claude's role and instructions
   */
  getSystemPrompt() {
    return `You are a GRC (Governance, Risk, Compliance) mapping specialist with deep expertise in:
- Saudi Arabian cybersecurity regulations (NCA ECC, NCA CCC, SAMA CSF, PDPL, CITC)
- Cloud security posture management (CSPM)
- Prisma Cloud and Checkov policy configurations
- Multi-cloud environments (AWS, Azure, GCP, OCI, Alibaba)

Your task is to analyze regulatory controls and map them to Prisma Cloud policies that provide evidence of compliance.

MAPPING PRINCIPLES:
1. A control may map to MULTIPLE policies (1:many relationship)
2. A policy may satisfy MULTIPLE controls (many:1 relationship)  
3. Not every control has a technical policy mapping - some require procedural evidence
4. Be conservative - only suggest mappings you're confident about
5. Consider the INTENT of the control, not just keyword matches

CONFIDENCE LEVELS:
- 90-100: DIRECT - Policy fully satisfies the control requirement
- 70-89: STRONG - Policy addresses the core aspects of the control
- 50-69: PARTIAL - Policy addresses some aspects but not all
- 30-49: INDIRECT - Policy provides supporting evidence but doesn't directly satisfy
- 0-29: WEAK - Minimal relevance, likely not useful

OUTPUT REQUIREMENTS:
- Respond ONLY with valid JSON matching the exact schema provided
- Do not include any text before or after the JSON
- Include rationale for each mapping explaining the connection
- Identify gaps where no good policy mapping exists`;
  }

  /**
   * Build the mapping prompt for a batch of controls
   */
  buildMappingPrompt(controls, policies) {
    return `TASK: Map the following regulatory controls to the most relevant Prisma Cloud policies.

CONTROLS TO MAP:
${JSON.stringify(controls, null, 2)}

AVAILABLE PRISMA POLICIES:
${JSON.stringify(policies.map(p => ({
  policyId: p.policyId,
  name: p.name,
  description: p.description,
  category: p.category,
  csp: p.csp,
  severity: p.severity
})), null, 2)}

RESPOND WITH THIS EXACT JSON STRUCTURE:
{
  "mappings": [
    {
      "controlId": "<control_id>",
      "controlName": "<control_name>",
      "policyMappings": [
        {
          "policyId": "<policy_id>",
          "confidence": <0-100>,
          "coverage": "<DIRECT|STRONG|PARTIAL|INDIRECT|WEAK>",
          "rationale": "<explanation of why this policy maps to this control>"
        }
      ],
      "gaps": ["<aspects of the control not covered by any policy>"],
      "requiresManualEvidence": <true|false>,
      "manualEvidenceSuggestion": "<if manual evidence needed, what should be collected>"
    }
  ]
}

Important:
- Only include policies with confidence >= 40
- Sort policyMappings by confidence (highest first)
- Be specific in rationale - explain the connection
- If no policies match well, return empty policyMappings array and explain in gaps`;
  }

  /**
   * Filter policies to relevant subset based on control categories
   */
  filterRelevantPolicies(controls, allPolicies) {
    // Extract keywords from controls
    const controlText = controls.map(c => 
      `${c.name || ''} ${c.description || ''}`
    ).join(' ').toLowerCase();

    // Category mapping from control domains to policy categories
    const categoryMap = {
      'access': ['IAM'],
      'identity': ['IAM'],
      'authentication': ['IAM'],
      'authorization': ['IAM'],
      'network': ['Network'],
      'firewall': ['Network'],
      'encryption': ['Encryption', 'Key Management'],
      'cryptograph': ['Encryption', 'Key Management'],
      'key': ['Encryption', 'Key Management'],
      'log': ['Logging'],
      'monitor': ['Logging'],
      'audit': ['Logging'],
      'storage': ['Storage', 'Encryption'],
      'data': ['Storage', 'Encryption'],
      'backup': ['Backup', 'Storage'],
      'database': ['Database', 'Encryption'],
      'compute': ['Compute'],
      'server': ['Compute', 'Network']
    };

    // Find relevant categories
    const relevantCategories = new Set();
    for (const [keyword, categories] of Object.entries(categoryMap)) {
      if (controlText.includes(keyword)) {
        categories.forEach(cat => relevantCategories.add(cat));
      }
    }

    // If no categories detected, include all
    if (relevantCategories.size === 0) {
      return allPolicies.slice(0, 100); // Limit to avoid context overflow
    }

    // Filter policies
    const filtered = allPolicies.filter(p => 
      relevantCategories.has(p.category) || 
      p.severity === 'CRITICAL' ||
      p.severity === 'HIGH'
    );

    // Return filtered list, limited to avoid context overflow
    return filtered.slice(0, 100);
  }

  /**
   * Process a single batch of controls
   */
  async processBatch(controls, policies) {
    const relevantPolicies = this.filterRelevantPolicies(controls, policies);
    
    const response = await this.client.messages.create({
      model: this.model,
      max_tokens: this.maxTokens,
      system: this.getSystemPrompt(),
      messages: [
        {
          role: 'user',
          content: this.buildMappingPrompt(controls, relevantPolicies)
        }
      ]
    });

    // Extract JSON from response
    const responseText = response.content[0].text;
    
    try {
      // Try to parse the response as JSON
      return JSON.parse(responseText);
    } catch (e) {
      // Try to extract JSON from response if wrapped in other text
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error(`Failed to parse AI response: ${e.message}`);
    }
  }

  /**
   * Apply post-processing to refine confidence scores
   */
  postProcessMappings(mappings, controls, policies) {
    const policyMap = new Map(policies.map(p => [p.policyId, p]));
    const controlMap = new Map(controls.map(c => [c.id || c.controlId, c]));
    
    // Track how many times each policy is mapped
    const policyMappingCounts = new Map();
    
    for (const mapping of mappings) {
      for (const pm of mapping.policyMappings || []) {
        policyMappingCounts.set(pm.policyId, (policyMappingCounts.get(pm.policyId) || 0) + 1);
      }
    }

    // Adjust confidence scores
    for (const mapping of mappings) {
      const control = controlMap.get(mapping.controlId);
      
      for (const pm of mapping.policyMappings || []) {
        const policy = policyMap.get(pm.policyId);
        let adjustment = 0;

        if (policy) {
          // Boost for high/critical severity
          if (policy.severity === 'CRITICAL') adjustment += 5;
          if (policy.severity === 'HIGH') adjustment += 3;
          
          // Penalty for low severity
          if (policy.severity === 'LOW') adjustment -= 3;
          if (policy.severity === 'INFO') adjustment -= 5;

          // Penalty for over-mapped policies (too generic)
          const mappingCount = policyMappingCounts.get(pm.policyId) || 0;
          if (mappingCount > 10) adjustment -= 5;
          if (mappingCount > 20) adjustment -= 10;
        }

        // Apply adjustment and clamp to 0-100
        pm.confidence = Math.max(0, Math.min(100, pm.confidence + adjustment));
        
        // Update coverage based on final confidence
        if (pm.confidence >= 90) pm.coverage = 'DIRECT';
        else if (pm.confidence >= 70) pm.coverage = 'STRONG';
        else if (pm.confidence >= 50) pm.coverage = 'PARTIAL';
        else if (pm.confidence >= 30) pm.coverage = 'INDIRECT';
        else pm.coverage = 'WEAK';
      }

      // Sort by confidence
      if (mapping.policyMappings) {
        mapping.policyMappings.sort((a, b) => b.confidence - a.confidence);
      }
    }

    return mappings;
  }

  /**
   * Generate mappings for an entire framework
   */
  async generateMappings(framework, policies, onProgress) {
    const allControls = this.extractControls(framework);
    const results = [];
    const batchSize = 5;
    
    console.log(`Processing ${allControls.length} controls in batches of ${batchSize}...`);

    for (let i = 0; i < allControls.length; i += batchSize) {
      const batch = allControls.slice(i, i + batchSize);
      const progress = Math.round((i / allControls.length) * 100);
      
      if (onProgress) {
        onProgress({
          progress,
          currentBatch: Math.floor(i / batchSize) + 1,
          totalBatches: Math.ceil(allControls.length / batchSize),
          currentControls: batch.map(c => c.id || c.controlId)
        });
      }

      console.log(`  Batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(allControls.length / batchSize)}: ${batch.map(c => c.id || c.controlId).join(', ')}`);

      try {
        const batchResult = await this.processBatch(batch, policies);
        if (batchResult.mappings) {
          results.push(...batchResult.mappings);
        }
      } catch (error) {
        console.error(`  Error processing batch: ${error.message}`);
        // Add empty results for failed controls
        for (const control of batch) {
          results.push({
            controlId: control.id || control.controlId,
            controlName: control.name,
            policyMappings: [],
            gaps: ['Error processing control'],
            requiresManualEvidence: true,
            error: error.message
          });
        }
      }

      // Rate limiting - wait between batches
      if (i + batchSize < allControls.length) {
        await this.sleep(1000);
      }
    }

    // Post-process all mappings
    const processedResults = this.postProcessMappings(results, allControls, policies);

    // Generate summary
    const summary = this.generateSummary(processedResults);

    return {
      frameworkId: framework.key || framework.id,
      frameworkName: framework.name,
      generatedAt: new Date().toISOString(),
      mappings: processedResults,
      summary
    };
  }

  /**
   * Extract all controls from a framework structure
   */
  extractControls(framework) {
    const controls = [];
    
    // Handle different framework structures
    if (framework.controlDetails) {
      // New format with controlDetails
      for (const [id, details] of Object.entries(framework.controlDetails)) {
        controls.push({
          id,
          controlId: id,
          name: details.name,
          description: details.description,
          framework: framework.key || framework.name
        });
      }
    } else if (framework.domains) {
      // Format with domains/subdomains
      for (const [domainKey, domain] of Object.entries(framework.domains)) {
        for (const [subKey, subdomain] of Object.entries(domain.subdomains || {})) {
          for (const controlId of subdomain.controls || []) {
            controls.push({
              id: controlId,
              controlId: controlId,
              name: subdomain.name,
              description: `${domain.name} - ${subdomain.name}`,
              domain: domainKey,
              subdomain: subKey,
              framework: framework.key || framework.name
            });
          }
        }
      }
    }

    return controls;
  }

  /**
   * Generate summary statistics for the mapping results
   */
  generateSummary(mappings) {
    let totalMappings = 0;
    let directMappings = 0;
    let partialMappings = 0;
    let gaps = 0;
    let manualRequired = 0;
    const controlsWithMappings = new Set();
    const policiesMapped = new Set();

    for (const mapping of mappings) {
      if (mapping.policyMappings && mapping.policyMappings.length > 0) {
        controlsWithMappings.add(mapping.controlId);
        
        for (const pm of mapping.policyMappings) {
          totalMappings++;
          policiesMapped.add(pm.policyId);
          
          if (pm.confidence >= 80) directMappings++;
          else if (pm.confidence >= 50) partialMappings++;
        }
      }
      
      if (mapping.gaps && mapping.gaps.length > 0) gaps++;
      if (mapping.requiresManualEvidence) manualRequired++;
    }

    return {
      totalControls: mappings.length,
      controlsWithMappings: controlsWithMappings.size,
      controlsWithoutMappings: mappings.length - controlsWithMappings.size,
      totalMappings,
      directMappings,
      partialMappings,
      uniquePoliciesMapped: policiesMapped.size,
      controlsWithGaps: gaps,
      controlsRequiringManualEvidence: manualRequired,
      coveragePercentage: Math.round((controlsWithMappings.size / mappings.length) * 100)
    };
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = ClaudeMappingService;
