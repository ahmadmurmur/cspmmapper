/**
 * Saudi GRC Evidence Mapper - Backend Server
 * Express API server handling frameworks, policies, and AI mapping
 */

const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const ClaudeMappingService = require('./services/claude-mapping-service');
const DocumentParserService = require('./services/document-parser-service');

// Initialize Express
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// File upload configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Initialize services
const claudeService = new ClaudeMappingService(process.env.ANTHROPIC_API_KEY);
const documentParser = new DocumentParserService(process.env.ANTHROPIC_API_KEY);

// Data storage paths
const DATA_DIR = path.join(__dirname, 'data');
const FRAMEWORKS_FILE = path.join(DATA_DIR, 'frameworks.json');
const POLICIES_FILE = path.join(DATA_DIR, 'policies.json');
const MAPPINGS_DIR = path.join(DATA_DIR, 'mappings');

// Ensure data directories exist
[DATA_DIR, MAPPINGS_DIR].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// ============================================================================
// DATA HELPERS
// ============================================================================

function loadFrameworks() {
  if (fs.existsSync(FRAMEWORKS_FILE)) {
    return JSON.parse(fs.readFileSync(FRAMEWORKS_FILE, 'utf-8'));
  }
  return require('./data/default-frameworks.json');
}

function saveFrameworks(frameworks) {
  fs.writeFileSync(FRAMEWORKS_FILE, JSON.stringify(frameworks, null, 2));
}

function loadPolicies() {
  if (fs.existsSync(POLICIES_FILE)) {
    return JSON.parse(fs.readFileSync(POLICIES_FILE, 'utf-8'));
  }
  return { policies: [], stats: {} };
}

function saveMappings(frameworkId, mappings) {
  const filePath = path.join(MAPPINGS_DIR, `${frameworkId}-mappings.json`);
  fs.writeFileSync(filePath, JSON.stringify(mappings, null, 2));
}

function loadMappings(frameworkId) {
  const filePath = path.join(MAPPINGS_DIR, `${frameworkId}-mappings.json`);
  if (fs.existsSync(filePath)) {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  }
  return null;
}

// ============================================================================
// API ROUTES
// ============================================================================

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ----------------------------------------------------------------------------
// FRAMEWORKS
// ----------------------------------------------------------------------------

// Get all frameworks
app.get('/api/frameworks', (req, res) => {
  try {
    const frameworks = loadFrameworks();
    res.json(frameworks);
  } catch (error) {
    console.error('Error loading frameworks:', error);
    res.status(500).json({ error: 'Failed to load frameworks' });
  }
});

// Get single framework
app.get('/api/frameworks/:id', (req, res) => {
  try {
    const frameworks = loadFrameworks();
    const framework = frameworks[req.params.id];
    
    if (!framework) {
      return res.status(404).json({ error: 'Framework not found' });
    }
    
    res.json({ id: req.params.id, ...framework });
  } catch (error) {
    console.error('Error loading framework:', error);
    res.status(500).json({ error: 'Failed to load framework' });
  }
});

// Create/update framework
app.post('/api/frameworks', (req, res) => {
  try {
    const frameworks = loadFrameworks();
    const { key, ...frameworkData } = req.body;
    
    if (!key) {
      return res.status(400).json({ error: 'Framework key is required' });
    }
    
    frameworks[key] = {
      ...frameworkData,
      updatedAt: new Date().toISOString()
    };
    
    saveFrameworks(frameworks);
    res.json({ success: true, framework: { key, ...frameworks[key] } });
  } catch (error) {
    console.error('Error saving framework:', error);
    res.status(500).json({ error: 'Failed to save framework' });
  }
});

// Delete framework
app.delete('/api/frameworks/:id', (req, res) => {
  try {
    const frameworks = loadFrameworks();
    
    if (!frameworks[req.params.id]) {
      return res.status(404).json({ error: 'Framework not found' });
    }
    
    // Don't allow deleting built-in frameworks
    if (!frameworks[req.params.id].isCustom) {
      return res.status(403).json({ error: 'Cannot delete built-in frameworks' });
    }
    
    delete frameworks[req.params.id];
    saveFrameworks(frameworks);
    
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting framework:', error);
    res.status(500).json({ error: 'Failed to delete framework' });
  }
});

// ----------------------------------------------------------------------------
// POLICIES
// ----------------------------------------------------------------------------

// Get all policies
app.get('/api/policies', (req, res) => {
  try {
    const data = loadPolicies();
    
    // Apply filters if provided
    let policies = data.policies || [];
    
    if (req.query.csp) {
      policies = policies.filter(p => p.csp === req.query.csp);
    }
    
    if (req.query.category) {
      policies = policies.filter(p => p.category === req.query.category);
    }
    
    if (req.query.severity) {
      policies = policies.filter(p => p.severity === req.query.severity);
    }
    
    if (req.query.search) {
      const search = req.query.search.toLowerCase();
      policies = policies.filter(p => 
        p.name.toLowerCase().includes(search) ||
        p.policyId.toLowerCase().includes(search) ||
        p.description?.toLowerCase().includes(search)
      );
    }
    
    res.json({
      policies,
      stats: data.stats,
      total: policies.length
    });
  } catch (error) {
    console.error('Error loading policies:', error);
    res.status(500).json({ error: 'Failed to load policies' });
  }
});

// Get policy by ID
app.get('/api/policies/:id', (req, res) => {
  try {
    const data = loadPolicies();
    const policy = data.policies.find(p => p.policyId === req.params.id || p.id === req.params.id);
    
    if (!policy) {
      return res.status(404).json({ error: 'Policy not found' });
    }
    
    res.json(policy);
  } catch (error) {
    console.error('Error loading policy:', error);
    res.status(500).json({ error: 'Failed to load policy' });
  }
});

// ----------------------------------------------------------------------------
// DOCUMENT UPLOAD & PARSING
// ----------------------------------------------------------------------------

// Upload and parse framework document
app.post('/api/upload/framework', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    
    console.log(`Processing uploaded file: ${req.file.originalname}`);
    
    // Parse the document
    const framework = await documentParser.processUpload(
      req.file.path,
      req.file.originalname
    );
    
    // Clean up uploaded file
    fs.unlinkSync(req.file.path);
    
    res.json({
      success: true,
      framework
    });
  } catch (error) {
    console.error('Error processing upload:', error);
    
    // Clean up on error
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    
    res.status(500).json({ error: `Failed to process document: ${error.message}` });
  }
});

// ----------------------------------------------------------------------------
// AI MAPPING
// ----------------------------------------------------------------------------

// Generate AI mappings for a framework
app.post('/api/mappings/generate', async (req, res) => {
  try {
    const { framework } = req.body;
    
    if (!framework) {
      return res.status(400).json({ error: 'Framework data is required' });
    }
    
    console.log(`Generating mappings for framework: ${framework.name || framework.key}`);
    
    // Load policies
    const policiesData = loadPolicies();
    const policies = policiesData.policies || [];
    
    if (policies.length === 0) {
      return res.status(400).json({ error: 'No policies loaded. Run policy parser first.' });
    }
    
    // Generate mappings
    const result = await claudeService.generateMappings(framework, policies, (progress) => {
      console.log(`  Progress: ${progress.progress}% - Batch ${progress.currentBatch}/${progress.totalBatches}`);
    });
    
    // Save mappings
    const frameworkId = framework.key || framework.shortName || 'custom';
    saveMappings(frameworkId, result);
    
    res.json({
      success: true,
      frameworkId,
      ...result
    });
  } catch (error) {
    console.error('Error generating mappings:', error);
    res.status(500).json({ error: `Failed to generate mappings: ${error.message}` });
  }
});

// Get mappings for a framework
app.get('/api/mappings/:frameworkId', (req, res) => {
  try {
    const mappings = loadMappings(req.params.frameworkId);
    
    if (!mappings) {
      return res.status(404).json({ error: 'Mappings not found for this framework' });
    }
    
    res.json(mappings);
  } catch (error) {
    console.error('Error loading mappings:', error);
    res.status(500).json({ error: 'Failed to load mappings' });
  }
});

// Update mapping decision (accept/reject)
app.patch('/api/mappings/:frameworkId/decision', (req, res) => {
  try {
    const { controlId, policyId, decision, userId } = req.body;
    
    const mappings = loadMappings(req.params.frameworkId);
    
    if (!mappings) {
      return res.status(404).json({ error: 'Mappings not found' });
    }
    
    // Find and update the mapping
    const controlMapping = mappings.mappings.find(m => m.controlId === controlId);
    if (!controlMapping) {
      return res.status(404).json({ error: 'Control mapping not found' });
    }
    
    const policyMapping = controlMapping.policyMappings.find(p => p.policyId === policyId);
    if (!policyMapping) {
      return res.status(404).json({ error: 'Policy mapping not found' });
    }
    
    // Update decision
    policyMapping.decision = decision; // 'accepted', 'rejected', 'pending'
    policyMapping.decidedBy = userId;
    policyMapping.decidedAt = new Date().toISOString();
    
    // Save updated mappings
    saveMappings(req.params.frameworkId, mappings);
    
    res.json({ success: true, mapping: policyMapping });
  } catch (error) {
    console.error('Error updating mapping decision:', error);
    res.status(500).json({ error: 'Failed to update mapping decision' });
  }
});

// Bulk update mapping decisions
app.post('/api/mappings/:frameworkId/bulk-decision', (req, res) => {
  try {
    const { decisions, userId } = req.body;
    // decisions: [{ controlId, policyId, decision }]
    
    const mappings = loadMappings(req.params.frameworkId);
    
    if (!mappings) {
      return res.status(404).json({ error: 'Mappings not found' });
    }
    
    let updated = 0;
    
    for (const { controlId, policyId, decision } of decisions) {
      const controlMapping = mappings.mappings.find(m => m.controlId === controlId);
      if (!controlMapping) continue;
      
      const policyMapping = controlMapping.policyMappings.find(p => p.policyId === policyId);
      if (!policyMapping) continue;
      
      policyMapping.decision = decision;
      policyMapping.decidedBy = userId;
      policyMapping.decidedAt = new Date().toISOString();
      updated++;
    }
    
    saveMappings(req.params.frameworkId, mappings);
    
    res.json({ success: true, updated });
  } catch (error) {
    console.error('Error bulk updating decisions:', error);
    res.status(500).json({ error: 'Failed to bulk update decisions' });
  }
});

// ----------------------------------------------------------------------------
// EXPORT
// ----------------------------------------------------------------------------

// Export mappings as JSON
app.get('/api/export/:frameworkId/json', (req, res) => {
  try {
    const mappings = loadMappings(req.params.frameworkId);
    
    if (!mappings) {
      return res.status(404).json({ error: 'Mappings not found' });
    }
    
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="${req.params.frameworkId}-mappings.json"`);
    res.json(mappings);
  } catch (error) {
    console.error('Error exporting mappings:', error);
    res.status(500).json({ error: 'Failed to export mappings' });
  }
});

// Export mappings as CSV
app.get('/api/export/:frameworkId/csv', (req, res) => {
  try {
    const mappings = loadMappings(req.params.frameworkId);
    
    if (!mappings) {
      return res.status(404).json({ error: 'Mappings not found' });
    }
    
    // Build CSV
    const rows = ['Control ID,Control Name,Policy ID,Policy Name,CSP,Confidence,Coverage,Decision,Rationale'];
    
    for (const mapping of mappings.mappings) {
      for (const pm of mapping.policyMappings || []) {
        rows.push([
          mapping.controlId,
          `"${(mapping.controlName || '').replace(/"/g, '""')}"`,
          pm.policyId,
          `"${(pm.policyName || '').replace(/"/g, '""')}"`,
          pm.csp || '',
          pm.confidence,
          pm.coverage,
          pm.decision || 'pending',
          `"${(pm.rationale || '').replace(/"/g, '""')}"`
        ].join(','));
      }
    }
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="${req.params.frameworkId}-mappings.csv"`);
    res.send(rows.join('\n'));
  } catch (error) {
    console.error('Error exporting CSV:', error);
    res.status(500).json({ error: 'Failed to export CSV' });
  }
});

// ============================================================================
// START SERVER
// ============================================================================

app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('Saudi GRC Evidence Mapper - Backend Server');
  console.log('='.repeat(50));
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API endpoints:`);
  console.log(`  GET  /api/health`);
  console.log(`  GET  /api/frameworks`);
  console.log(`  GET  /api/frameworks/:id`);
  console.log(`  POST /api/frameworks`);
  console.log(`  GET  /api/policies`);
  console.log(`  POST /api/upload/framework`);
  console.log(`  POST /api/mappings/generate`);
  console.log(`  GET  /api/mappings/:frameworkId`);
  console.log(`  GET  /api/export/:frameworkId/json`);
  console.log(`  GET  /api/export/:frameworkId/csv`);
  console.log('='.repeat(50));
});

module.exports = app;
