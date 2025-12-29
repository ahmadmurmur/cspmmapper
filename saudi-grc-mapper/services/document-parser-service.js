/**
 * Document Parser Service
 * Extracts framework structure from uploaded documents (PDF, DOCX, etc.)
 */

const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const Anthropic = require('@anthropic-ai/sdk');

class DocumentParserService {
  constructor(apiKey) {
    this.client = new Anthropic({ apiKey: apiKey || process.env.ANTHROPIC_API_KEY });
    this.model = 'claude-sonnet-4-20250514';
  }

  /**
   * Parse a document and extract text
   */
  async extractText(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    
    switch (ext) {
      case '.pdf':
        return await this.parsePDF(filePath);
      case '.docx':
        return await this.parseDocx(filePath);
      case '.txt':
      case '.md':
        return fs.readFileSync(filePath, 'utf-8');
      case '.json':
        return JSON.stringify(JSON.parse(fs.readFileSync(filePath, 'utf-8')), null, 2);
      default:
        throw new Error(`Unsupported file type: ${ext}`);
    }
  }

  /**
   * Parse PDF file
   */
  async parsePDF(filePath) {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);
    return data.text;
  }

  /**
   * Parse DOCX file
   */
  async parseDocx(filePath) {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value;
  }

  /**
   * Use Claude to extract framework structure from document text
   */
  async extractFrameworkStructure(text, fileName) {
    const prompt = `You are analyzing a regulatory or compliance framework document. Extract the complete hierarchical structure of controls.

DOCUMENT NAME: ${fileName}

DOCUMENT TEXT (may be truncated):
${text.substring(0, 50000)}

TASK: Extract the framework structure and return as JSON.

EXPECTED OUTPUT FORMAT:
{
  "name": "Full framework name",
  "shortName": "ACRONYM or short name (e.g., CCC, ECC, SAMA)",
  "version": "Version number if found",
  "description": "Brief description of the framework's purpose",
  "domains": {
    "1": {
      "name": "Domain Name",
      "description": "Domain description if available",
      "subdomains": {
        "1.1": {
          "name": "Subdomain Name",
          "description": "Subdomain description",
          "controls": ["1.1.1", "1.1.2"]
        }
      }
    }
  },
  "controlDetails": {
    "1.1.1": {
      "name": "Control Name",
      "description": "Full control requirement text",
      "applicability": "Who this applies to (e.g., CSP, CST, Organization)"
    }
  }
}

INSTRUCTIONS:
1. Identify the main domains/sections of the framework
2. Identify subdomains or control categories within each domain
3. Extract individual control IDs and their requirements
4. Preserve the original numbering scheme used in the document
5. Include as much detail as possible for each control

Return ONLY valid JSON, no other text.`;

    const response = await this.client.messages.create({
      model: this.model,
      max_tokens: 8000,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    });

    const responseText = response.content[0].text;
    
    try {
      return JSON.parse(responseText);
    } catch (e) {
      // Try to extract JSON from response
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error(`Failed to parse framework structure: ${e.message}`);
    }
  }

  /**
   * Process an uploaded file and extract framework structure
   */
  async processUpload(filePath, originalName) {
    console.log(`Processing uploaded file: ${originalName}`);
    
    // Extract text from document
    const text = await this.extractText(filePath);
    console.log(`Extracted ${text.length} characters of text`);
    
    // Use Claude to extract structure
    const structure = await this.extractFrameworkStructure(text, originalName);
    
    // Generate a unique key for the framework
    const key = this.generateFrameworkKey(structure.shortName || structure.name);
    
    // Add metadata
    const framework = {
      ...structure,
      key,
      isCustom: true,
      uploadedAt: new Date().toISOString(),
      sourceFile: originalName,
      color: this.generateColor(key),
      icon: '📋'
    };
    
    // Count controls
    const controlCount = Object.keys(framework.controlDetails || {}).length;
    const domainCount = Object.keys(framework.domains || {}).length;
    const subdomainCount = Object.values(framework.domains || {}).reduce(
      (acc, d) => acc + Object.keys(d.subdomains || {}).length, 0
    );
    
    framework.stats = {
      domains: domainCount,
      subdomains: subdomainCount,
      controls: controlCount
    };
    
    console.log(`Extracted: ${domainCount} domains, ${subdomainCount} subdomains, ${controlCount} controls`);
    
    return framework;
  }

  /**
   * Generate a unique framework key from name
   */
  generateFrameworkKey(name) {
    return name
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '_')
      .substring(0, 10)
      .replace(/_+$/, '');
  }

  /**
   * Generate a random color for the framework
   */
  generateColor(seed) {
    const colors = [
      '#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444',
      '#06B6D4', '#EC4899', '#84CC16', '#F97316', '#6366F1'
    ];
    
    // Use seed to pick a consistent color
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = ((hash << 5) - hash) + seed.charCodeAt(i);
      hash = hash & hash;
    }
    
    return colors[Math.abs(hash) % colors.length];
  }

  /**
   * Parse JSON or CSV structured input directly
   */
  async parseStructuredInput(content, format) {
    if (format === 'json') {
      const data = JSON.parse(content);
      
      // If already in correct format, return as-is
      if (data.domains && data.controlDetails) {
        return data;
      }
      
      // Otherwise, try to transform common formats
      return this.transformToStandardFormat(data);
    }
    
    if (format === 'csv') {
      return this.parseCSV(content);
    }
    
    throw new Error(`Unsupported format: ${format}`);
  }

  /**
   * Parse CSV content into framework structure
   */
  parseCSV(content) {
    const lines = content.split('\n').filter(l => l.trim());
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    
    const framework = {
      name: 'Imported Framework',
      domains: {},
      controlDetails: {}
    };
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',');
      const row = {};
      
      headers.forEach((h, idx) => {
        row[h] = values[idx]?.trim() || '';
      });
      
      const controlId = row['control_id'] || row['id'] || row['control'] || `CTRL-${i}`;
      const domain = row['domain'] || 'General';
      const subdomain = row['subdomain'] || row['category'] || 'Controls';
      
      // Add to domains
      if (!framework.domains[domain]) {
        framework.domains[domain] = { name: domain, subdomains: {} };
      }
      if (!framework.domains[domain].subdomains[subdomain]) {
        framework.domains[domain].subdomains[subdomain] = { name: subdomain, controls: [] };
      }
      framework.domains[domain].subdomains[subdomain].controls.push(controlId);
      
      // Add control details
      framework.controlDetails[controlId] = {
        name: row['name'] || row['title'] || controlId,
        description: row['description'] || row['requirement'] || ''
      };
    }
    
    return framework;
  }

  /**
   * Transform various JSON formats to standard structure
   */
  transformToStandardFormat(data) {
    // Handle array of controls
    if (Array.isArray(data)) {
      const framework = {
        name: 'Imported Framework',
        domains: { '1': { name: 'Controls', subdomains: { '1.1': { name: 'All Controls', controls: [] } } } },
        controlDetails: {}
      };
      
      data.forEach((item, idx) => {
        const id = item.id || item.control_id || `CTRL-${idx + 1}`;
        framework.domains['1'].subdomains['1.1'].controls.push(id);
        framework.controlDetails[id] = {
          name: item.name || item.title || id,
          description: item.description || item.requirement || ''
        };
      });
      
      return framework;
    }
    
    // Return as-is and hope for the best
    return data;
  }
}

module.exports = DocumentParserService;
