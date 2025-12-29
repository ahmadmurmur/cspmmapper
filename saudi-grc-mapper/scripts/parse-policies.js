/**
 * Policy Parser
 * Extracts structured policy data from consolidated markdown files
 * 
 * Usage: node scripts/parse-policies.js
 * Output: data/policies.json
 */

const fs = require('fs');
const path = require('path');

// Category detection keywords
const categoryKeywords = {
  'IAM': ['iam', 'identity', 'access', 'permission', 'role', 'user', 'policy', 'privilege', 'authentication', 'authorization', 'sso', 'mfa', 'credential', 'password', 'principal'],
  'Encryption': ['encrypt', 'kms', 'cmk', 'ssl', 'tls', 'https', 'cipher', 'cryptograph', 'certificate', 'tde'],
  'Network': ['network', 'security group', 'firewall', 'vpc', 'subnet', 'ingress', 'egress', 'port', 'traffic', 'nacl', 'load balancer', 'elb', 'alb', 'nlb', 'ddos', 'waf'],
  'Logging': ['log', 'audit', 'cloudtrail', 'monitor', 'trace', 'cloudwatch', 'event'],
  'Storage': ['s3', 'bucket', 'storage', 'ebs', 'efs', 'blob', 'object storage', 'disk'],
  'Database': ['rds', 'database', 'db', 'sql', 'dynamo', 'neptune', 'documentdb', 'redshift', 'elasticache'],
  'Compute': ['ec2', 'instance', 'vm', 'lambda', 'function', 'container', 'ecs', 'eks', 'fargate', 'compute'],
  'Key Management': ['key management', 'kms', 'key vault', 'hsm', 'key rotation', 'signing key'],
  'Backup': ['backup', 'snapshot', 'recovery', 'retention', 'replication'],
  'Configuration': ['config', 'setting', 'parameter', 'tag', 'metadata']
};

function detectCategory(policyName, description) {
  const text = `${policyName} ${description}`.toLowerCase();
  
  let bestMatch = 'Configuration';
  let highestScore = 0;
  
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    let score = 0;
    for (const keyword of keywords) {
      if (text.includes(keyword)) {
        score += keyword.length; // Longer matches score higher
      }
    }
    if (score > highestScore) {
      highestScore = score;
      bestMatch = category;
    }
  }
  
  return bestMatch;
}

function parseMarkdownPolicies(content, csp) {
  const policies = [];
  
  // Split by policy sections (## headers)
  const sections = content.split(/\n## /).slice(1); // Skip everything before first ##
  
  for (const section of sections) {
    try {
      const lines = section.split('\n');
      const name = lines[0].trim();
      
      // Skip the summary table section
      if (name.startsWith('Policy Summary') || name.includes('| Policy Name')) {
        continue;
      }
      
      // Extract fields
      let prismaId = '';
      let checkovId = '';
      let severity = 'MEDIUM';
      let subtype = '';
      let frameworks = '';
      let description = '';
      
      let inDescription = false;
      
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        
        if (line.startsWith('**Prisma Cloud Policy ID:**')) {
          prismaId = line.replace('**Prisma Cloud Policy ID:**', '').trim();
        } else if (line.startsWith('**Checkov ID:**')) {
          checkovId = line.replace('**Checkov ID:**', '').trim();
        } else if (line.startsWith('**Severity:**')) {
          severity = line.replace('**Severity:**', '').trim().toUpperCase();
        } else if (line.startsWith('**Subtype:**')) {
          subtype = line.replace('**Subtype:**', '').trim();
        } else if (line.startsWith('**Frameworks:**')) {
          frameworks = line.replace('**Frameworks:**', '').trim();
        } else if (line === '### Description') {
          inDescription = true;
        } else if (line.startsWith('### Fix') || line.startsWith('---')) {
          inDescription = false;
        } else if (inDescription && line && !line.startsWith('#')) {
          description += (description ? ' ' : '') + line;
        }
      }
      
      // Generate a policy ID if none exists
      const policyId = checkovId || prismaId || `${csp}_${policies.length + 1}`;
      
      if (name && policyId) {
        policies.push({
          id: `${csp.toLowerCase()}-${policies.length + 1}`.padStart(3, '0'),
          csp: csp,
          policyId: policyId,
          prismaId: prismaId || null,
          checkovId: checkovId || null,
          name: name.length > 100 ? name.substring(0, 97) + '...' : name,
          fullName: name,
          description: description || name,
          severity: ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFO'].includes(severity) ? severity : 'MEDIUM',
          category: detectCategory(name, description),
          subtype: subtype || 'Build',
          frameworks: frameworks ? frameworks.split(',').map(f => f.trim()) : [],
          mappings: {} // Will be populated by AI mapping
        });
      }
    } catch (err) {
      console.error(`Error parsing policy section: ${err.message}`);
    }
  }
  
  return policies;
}

function parseAllPolicies(dataDir) {
  const allPolicies = [];
  
  const files = [
    { file: 'aws-policies-consolidated.md', csp: 'AWS' },
    { file: 'azure-policies-consolidated.md', csp: 'Azure' },
    { file: 'google-cloud-policies-consolidated.md', csp: 'GCP' },
    { file: 'oci-policies-consolidated.md', csp: 'OCI' },
    { file: 'alibaba-policies-consolidated.md', csp: 'Alibaba' }
  ];
  
  for (const { file, csp } of files) {
    const filePath = path.join(dataDir, file);
    
    if (fs.existsSync(filePath)) {
      console.log(`Parsing ${file}...`);
      const content = fs.readFileSync(filePath, 'utf-8');
      const policies = parseMarkdownPolicies(content, csp);
      console.log(`  Found ${policies.length} policies`);
      allPolicies.push(...policies);
    } else {
      console.log(`  File not found: ${filePath}`);
    }
  }
  
  return allPolicies;
}

// Generate summary statistics
function generateStats(policies) {
  const stats = {
    total: policies.length,
    byCSP: {},
    byCategory: {},
    bySeverity: {}
  };
  
  for (const policy of policies) {
    stats.byCSP[policy.csp] = (stats.byCSP[policy.csp] || 0) + 1;
    stats.byCategory[policy.category] = (stats.byCategory[policy.category] || 0) + 1;
    stats.bySeverity[policy.severity] = (stats.bySeverity[policy.severity] || 0) + 1;
  }
  
  return stats;
}

// Main execution
function main() {
  const dataDir = process.argv[2] || './data';
  const outputFile = process.argv[3] || './data/policies.json';
  
  console.log('='.repeat(50));
  console.log('Prisma Cloud Policy Parser');
  console.log('='.repeat(50));
  
  const policies = parseAllPolicies(dataDir);
  const stats = generateStats(policies);
  
  // Create output directory if needed
  const outputDir = path.dirname(outputFile);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  // Write policies to JSON
  fs.writeFileSync(outputFile, JSON.stringify({ policies, stats }, null, 2));
  
  console.log('\n' + '='.repeat(50));
  console.log('Summary:');
  console.log('='.repeat(50));
  console.log(`Total policies: ${stats.total}`);
  console.log('\nBy CSP:');
  for (const [csp, count] of Object.entries(stats.byCSP)) {
    console.log(`  ${csp}: ${count}`);
  }
  console.log('\nBy Category:');
  for (const [cat, count] of Object.entries(stats.byCategory)) {
    console.log(`  ${cat}: ${count}`);
  }
  console.log('\nBy Severity:');
  for (const [sev, count] of Object.entries(stats.bySeverity)) {
    console.log(`  ${sev}: ${count}`);
  }
  console.log(`\nOutput written to: ${outputFile}`);
}

// Export for use as module
module.exports = { parseMarkdownPolicies, parseAllPolicies, detectCategory };

// Run if executed directly
if (require.main === module) {
  main();
}
