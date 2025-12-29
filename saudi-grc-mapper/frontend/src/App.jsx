import React, { useState, useEffect, useMemo, useCallback } from 'react';
import apiService from './services/api';

// ============================================================================
// CONFIGURATION
// ============================================================================
const cspConfig = {
  AWS: { logo: "☁️", bg: "#FF9900", text: "#232F3E" },
  Azure: { logo: "🔷", bg: "#0078D4", text: "#FFF" },
  GCP: { logo: "🌐", bg: "#4285F4", text: "#FFF" },
  OCI: { logo: "🔶", bg: "#F80000", text: "#FFF" },
  Alibaba: { logo: "🐲", bg: "#FF6A00", text: "#FFF" }
};

const severityConfig = {
  CRITICAL: { color: "#DC2626", bg: "#FEE2E2", icon: "🔴" },
  HIGH: { color: "#EA580C", bg: "#FFEDD5", icon: "🟠" },
  MEDIUM: { color: "#CA8A04", bg: "#FEF3C7", icon: "🟡" },
  LOW: { color: "#16A34A", bg: "#DCFCE7", icon: "🟢" },
  INFO: { color: "#2563EB", bg: "#DBEAFE", icon: "🔵" }
};

const categoryIcons = { 
  IAM: "🔐", Encryption: "🔒", Network: "🌐", Logging: "📋", 
  "Key Management": "🔑", Compute: "💻", Storage: "💾", 
  Database: "🗄️", Backup: "💿", Configuration: "⚙️"
};

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  // App state
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Data state
  const [frameworks, setFrameworks] = useState({});
  const [policies, setPolicies] = useState([]);
  const [policyStats, setPolicyStats] = useState({});
  
  // Dashboard state
  const [selectedFramework, setSelectedFramework] = useState("CCC");
  const [selectedCSPs, setSelectedCSPs] = useState(["AWS", "Azure", "GCP", "OCI", "Alibaba"]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSeverities, setSelectedSeverities] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [viewMode, setViewMode] = useState("policies");
  const [expandedPolicy, setExpandedPolicy] = useState(null);
  const [frameworkMappings, setFrameworkMappings] = useState({});
  
  // Wizard state
  const [wizardStep, setWizardStep] = useState(1);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [extractedFramework, setExtractedFramework] = useState(null);
  const [aiMappings, setAiMappings] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [mappingDecisions, setMappingDecisions] = useState({});
  const [processingStatus, setProcessingStatus] = useState("");

  // ============================================================================
  // DATA LOADING
  // ============================================================================
  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Load frameworks
      const frameworksData = await apiService.getFrameworks();
      setFrameworks(frameworksData);
      
      // Load policies
      const policiesData = await apiService.getPolicies();
      setPolicies(policiesData.policies || []);
      setPolicyStats(policiesData.stats || {});
      
      // Load existing mappings for default framework
      await loadMappingsForFramework("CCC");
      
    } catch (err) {
      console.error("Failed to load data:", err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMappingsForFramework = async (frameworkId) => {
    try {
      const mappings = await apiService.getMappings(frameworkId);
      if (mappings) {
        setFrameworkMappings(prev => ({
          ...prev,
          [frameworkId]: mappings
        }));
      }
    } catch (err) {
      console.log(`No existing mappings for ${frameworkId}`);
    }
  };

  // ============================================================================
  // COMPUTED VALUES
  // ============================================================================
  const framework = frameworks[selectedFramework] || {};
  const allCategories = [...new Set(policies.map(p => p.category))].filter(Boolean);

  // Get mappings for selected framework
  const currentMappings = frameworkMappings[selectedFramework]?.mappings || [];
  
  // Build policy mappings from AI results
  const policyMappingIndex = useMemo(() => {
    const index = {};
    currentMappings.forEach(mapping => {
      (mapping.policyMappings || []).forEach(pm => {
        if (pm.decision !== 'rejected') {
          if (!index[pm.policyId]) index[pm.policyId] = [];
          index[pm.policyId].push(mapping.controlId);
        }
      });
    });
    return index;
  }, [currentMappings]);

  // Enrich policies with mappings
  const enrichedPolicies = useMemo(() => {
    return policies.map(policy => ({
      ...policy,
      mappings: {
        ...policy.mappings,
        [selectedFramework]: policyMappingIndex[policy.policyId] || []
      }
    }));
  }, [policies, selectedFramework, policyMappingIndex]);

  // Filter policies
  const filteredPolicies = useMemo(() => {
    return enrichedPolicies.filter(policy => {
      if (!selectedCSPs.includes(policy.csp)) return false;
      if (!policy.mappings[selectedFramework]?.length) return false;
      if (selectedCategories.length && !selectedCategories.includes(policy.category)) return false;
      if (selectedSeverities.length && !selectedSeverities.includes(policy.severity)) return false;
      if (searchTerm && !policy.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
          !policy.policyId.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      if (selectedDomain) {
        const hasMapping = policy.mappings[selectedFramework]?.some(m => 
          m.startsWith(selectedDomain + "-") || m.startsWith(selectedDomain + ".")
        );
        if (!hasMapping) return false;
      }
      return true;
    });
  }, [enrichedPolicies, selectedFramework, selectedCSPs, selectedCategories, selectedSeverities, searchTerm, selectedDomain]);

  // Group by controls
  const controlMappings = useMemo(() => {
    const mappings = {};
    filteredPolicies.forEach(policy => {
      policy.mappings[selectedFramework]?.forEach(controlId => {
        if (!mappings[controlId]) mappings[controlId] = [];
        mappings[controlId].push(policy);
      });
    });
    return mappings;
  }, [filteredPolicies, selectedFramework]);

  // ============================================================================
  // EVENT HANDLERS
  // ============================================================================
  const toggleCSP = (csp) => setSelectedCSPs(prev => 
    prev.includes(csp) ? prev.filter(c => c !== csp) : [...prev, csp]
  );
  const toggleCategory = (cat) => setSelectedCategories(prev => 
    prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
  );
  const toggleSeverity = (sev) => setSelectedSeverities(prev => 
    prev.includes(sev) ? prev.filter(s => s !== sev) : [...prev, sev]
  );

  const handleFrameworkChange = async (key) => {
    setSelectedFramework(key);
    setSelectedDomain(null);
    if (!frameworkMappings[key]) {
      await loadMappingsForFramework(key);
    }
  };

  // ============================================================================
  // WIZARD HANDLERS
  // ============================================================================
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) setUploadedFile(file);
  };

  const processUploadedFile = async () => {
    if (!uploadedFile) return;
    
    setIsProcessing(true);
    setProcessingStatus("Extracting framework structure...");
    
    try {
      const result = await apiService.uploadFrameworkDocument(uploadedFile);
      setExtractedFramework(result.framework);
      setWizardStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsProcessing(false);
      setProcessingStatus("");
    }
  };

  const generateAIMappings = async () => {
    if (!extractedFramework) return;
    
    setIsProcessing(true);
    setProcessingStatus("Generating AI mappings... This may take 30-60 seconds.");
    
    try {
      const result = await apiService.generateMappings(extractedFramework);
      
      // Transform to UI format
      const mappings = result.mappings.flatMap(m => 
        (m.policyMappings || []).map(pm => ({
          id: `${m.controlId}-${pm.policyId}`,
          controlId: m.controlId,
          controlName: m.controlName,
          controlDescription: m.controlDescription,
          policy: policies.find(p => p.policyId === pm.policyId) || { policyId: pm.policyId, name: pm.policyId },
          confidence: pm.confidence,
          coverage: pm.coverage,
          rationale: pm.rationale,
          matchReasons: [pm.rationale?.substring(0, 50) + '...'],
          status: pm.confidence >= 85 ? "auto-accepted" : pm.confidence >= 60 ? "suggested" : "low-confidence"
        }))
      );
      
      setAiMappings(mappings);
      
      // Initialize decisions
      const decisions = {};
      mappings.forEach(m => {
        decisions[m.id] = m.status === "auto-accepted" ? "accepted" : "pending";
      });
      setMappingDecisions(decisions);
      
      setWizardStep(3);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsProcessing(false);
      setProcessingStatus("");
    }
  };

  const updateMappingDecision = (mappingId, decision) => {
    setMappingDecisions(prev => ({ ...prev, [mappingId]: decision }));
  };

  const bulkAcceptHighConfidence = () => {
    const newDecisions = { ...mappingDecisions };
    aiMappings.forEach(m => {
      if (m.confidence >= 80) newDecisions[m.id] = "accepted";
    });
    setMappingDecisions(newDecisions);
  };

  const publishFramework = async () => {
    if (!extractedFramework) return;
    
    setIsProcessing(true);
    setProcessingStatus("Publishing framework...");
    
    try {
      // Save framework
      await apiService.saveFramework({
        key: extractedFramework.key,
        ...extractedFramework
      });
      
      // Update local state
      setFrameworks(prev => ({
        ...prev,
        [extractedFramework.key]: extractedFramework
      }));
      
      // Store accepted mappings
      const acceptedMappings = aiMappings.filter(m => mappingDecisions[m.id] === "accepted");
      
      // Update framework mappings
      setFrameworkMappings(prev => ({
        ...prev,
        [extractedFramework.key]: {
          frameworkId: extractedFramework.key,
          mappings: groupMappingsByControl(acceptedMappings)
        }
      }));
      
      setWizardStep(4);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsProcessing(false);
      setProcessingStatus("");
    }
  };

  const groupMappingsByControl = (mappings) => {
    const grouped = {};
    mappings.forEach(m => {
      if (!grouped[m.controlId]) {
        grouped[m.controlId] = {
          controlId: m.controlId,
          controlName: m.controlName,
          policyMappings: []
        };
      }
      grouped[m.controlId].policyMappings.push({
        policyId: m.policy.policyId,
        confidence: m.confidence,
        coverage: m.coverage,
        rationale: m.rationale,
        decision: 'accepted'
      });
    });
    return Object.values(grouped);
  };

  const finishWizard = () => {
    setSelectedFramework(extractedFramework.key);
    setCurrentPage("dashboard");
    resetWizard();
  };

  const resetWizard = () => {
    setWizardStep(1);
    setUploadedFile(null);
    setExtractedFramework(null);
    setAiMappings([]);
    setMappingDecisions({});
  };

  // ============================================================================
  // EXPORT HANDLERS
  // ============================================================================
  const handleExportJson = async () => {
    try {
      await apiService.exportMappingsJson(selectedFramework);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleExportCsv = async () => {
    try {
      await apiService.exportMappingsCsv(selectedFramework);
    } catch (err) {
      setError(err.message);
    }
  };

  // ============================================================================
  // LOADING STATE
  // ============================================================================
  if (isLoading) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "20px",
        fontFamily: "'SF Mono', monospace",
        color: "#E2E8F0"
      }}>
        <div style={{ fontSize: "48px" }}>🛡️</div>
        <div style={{ fontSize: "18px" }}>Loading Saudi GRC Evidence Mapper...</div>
        <div style={{ fontSize: "12px", color: "#64748B" }}>Fetching frameworks and policies</div>
      </div>
    );
  }

  // ============================================================================
  // RENDER HEADER
  // ============================================================================
  const renderHeader = () => (
    <header style={{
      background: "rgba(15,23,42,0.95)",
      borderBottom: "1px solid rgba(148,163,184,0.1)",
      padding: "14px 24px",
      backdropFilter: "blur(20px)",
      position: "sticky",
      top: 0,
      zIndex: 100
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", maxWidth: "1400px", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "40px",
            height: "40px",
            background: currentPage === "wizard" 
              ? "linear-gradient(135deg, #6366F1, #8B5CF6)" 
              : `linear-gradient(135deg, ${framework?.color || "#10B981"}, ${framework?.color || "#10B981"}88)`,
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "20px"
          }}>
            {currentPage === "wizard" ? "🧙" : "🛡️"}
          </div>
          <div>
            <h1 style={{
              margin: 0,
              fontSize: "18px",
              fontWeight: "700",
              background: currentPage === "wizard" 
                ? "linear-gradient(90deg, #FFF, #A78BFA)" 
                : `linear-gradient(90deg, #FFF, ${framework?.color || "#10B981"})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>
              {currentPage === "wizard" ? "Framework Upload Wizard" : "Saudi GRC Evidence Mapper"}
            </h1>
            <p style={{ margin: 0, fontSize: "10px", color: "#64748B" }}>
              {currentPage === "wizard" ? "AI-Powered Control Mapping" : "Prisma Cloud ↔ Regulatory Mapping"}
            </p>
          </div>
        </div>
        
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {error && (
            <span style={{ fontSize: "11px", color: "#EF4444", background: "rgba(239,68,68,0.1)", padding: "6px 12px", borderRadius: "6px" }}>
              ⚠️ {error}
            </span>
          )}
          
          {currentPage === "dashboard" && (
            <>
              <span style={{ fontSize: "11px", color: "#64748B", background: "rgba(30,41,59,0.8)", padding: "6px 12px", borderRadius: "6px" }}>
                <strong style={{ color: framework?.color || "#10B981" }}>{filteredPolicies.length}</strong> policies • 
                <strong style={{ color: framework?.color || "#10B981" }}> {Object.keys(controlMappings).length}</strong> controls
              </span>
              
              <button
                onClick={handleExportCsv}
                style={{
                  background: "rgba(51,65,85,0.5)",
                  color: "#94A3B8",
                  border: "1px solid rgba(148,163,184,0.2)",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  fontSize: "11px",
                  fontWeight: "600",
                  cursor: "pointer"
                }}
              >
                📥 Export CSV
              </button>
              
              <button
                onClick={() => setCurrentPage("wizard")}
                style={{
                  background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                  color: "#FFF",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  fontSize: "12px",
                  fontWeight: "600",
                  cursor: "pointer"
                }}
              >
                ➕ Add Framework
              </button>
            </>
          )}
          
          {currentPage === "wizard" && wizardStep < 4 && (
            <button
              onClick={() => { setCurrentPage("dashboard"); resetWizard(); }}
              style={{
                background: "rgba(51,65,85,0.5)",
                color: "#94A3B8",
                border: "1px solid rgba(148,163,184,0.2)",
                padding: "10px 20px",
                borderRadius: "8px",
                fontSize: "12px",
                fontWeight: "600",
                cursor: "pointer"
              }}
            >
              ← Back to Dashboard
            </button>
          )}
        </div>
      </div>
    </header>
  );

  // ============================================================================
  // RENDER WIZARD STEPS (simplified for brevity)
  // ============================================================================
  const renderWizardSteps = () => (
    <div style={{
      display: "flex",
      justifyContent: "center",
      padding: "24px",
      background: "rgba(30,41,59,0.5)",
      borderBottom: "1px solid rgba(148,163,184,0.1)"
    }}>
      {[
        { num: 1, label: "Upload", icon: "📄" },
        { num: 2, label: "Extract", icon: "🔍" },
        { num: 3, label: "Map", icon: "🔗" },
        { num: 4, label: "Publish", icon: "✅" }
      ].map((step, idx, arr) => (
        <React.Fragment key={step.num}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              background: wizardStep >= step.num ? "linear-gradient(135deg, #6366F1, #8B5CF6)" : "rgba(51,65,85,0.5)",
              border: wizardStep === step.num ? "3px solid #A78BFA" : "2px solid transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px"
            }}>
              {wizardStep > step.num ? "✓" : step.icon}
            </div>
            <span style={{ fontSize: "11px", fontWeight: wizardStep === step.num ? "700" : "500", color: wizardStep >= step.num ? "#FFF" : "#64748B" }}>
              {step.label}
            </span>
          </div>
          {idx < arr.length - 1 && (
            <div style={{
              width: "80px",
              height: "3px",
              background: wizardStep > step.num ? "linear-gradient(90deg, #6366F1, #8B5CF6)" : "rgba(51,65,85,0.5)",
              margin: "0 8px",
              marginBottom: "24px",
              borderRadius: "2px"
            }} />
          )}
        </React.Fragment>
      ))}
    </div>
  );

  const renderWizardStep1 = () => (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "40px 24px" }}>
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h2 style={{ margin: "0 0 8px", fontSize: "28px", color: "#FFF" }}>Upload Your Framework</h2>
        <p style={{ margin: 0, color: "#94A3B8", fontSize: "14px" }}>
          Upload a Saudi regulatory framework document and let AI extract the control structure
        </p>
      </div>
      
      <div
        onClick={() => document.getElementById("file-upload").click()}
        style={{
          border: "2px dashed rgba(99, 102, 241, 0.4)",
          borderRadius: "16px",
          padding: "60px 40px",
          textAlign: "center",
          background: uploadedFile ? "rgba(99, 102, 241, 0.1)" : "rgba(30, 41, 59, 0.5)",
          cursor: "pointer"
        }}
      >
        <input id="file-upload" type="file" accept=".pdf,.docx,.json,.csv" onChange={handleFileUpload} style={{ display: "none" }} />
        
        {uploadedFile ? (
          <>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>📄</div>
            <h3 style={{ margin: "0 0 8px", color: "#FFF", fontSize: "18px" }}>{uploadedFile.name}</h3>
            <p style={{ margin: 0, color: "#94A3B8", fontSize: "13px" }}>
              {(uploadedFile.size / 1024).toFixed(1)} KB • Ready for processing
            </p>
          </>
        ) : (
          <>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>📁</div>
            <h3 style={{ margin: "0 0 8px", color: "#FFF", fontSize: "18px" }}>Drop your file here</h3>
            <p style={{ margin: 0, color: "#94A3B8", fontSize: "13px" }}>Supports PDF, DOCX, JSON, CSV</p>
          </>
        )}
      </div>
      
      <div style={{ marginTop: "32px", display: "flex", justifyContent: "center" }}>
        <button
          onClick={processUploadedFile}
          disabled={!uploadedFile || isProcessing}
          style={{
            background: uploadedFile && !isProcessing ? "linear-gradient(135deg, #6366F1, #8B5CF6)" : "rgba(51,65,85,0.5)",
            color: uploadedFile && !isProcessing ? "#FFF" : "#64748B",
            border: "none",
            padding: "14px 40px",
            borderRadius: "10px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: uploadedFile && !isProcessing ? "pointer" : "not-allowed"
          }}
        >
          {isProcessing ? `⏳ ${processingStatus}` : "🤖 Extract with AI"}
        </button>
      </div>
    </div>
  );

  const renderWizardStep2 = () => (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "40px 24px" }}>
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <h2 style={{ margin: "0 0 8px", fontSize: "24px", color: "#FFF" }}>Review Extracted Structure</h2>
        <p style={{ margin: 0, color: "#94A3B8", fontSize: "14px" }}>
          AI has extracted the following framework structure
        </p>
      </div>
      
      {extractedFramework && (
        <>
          <div style={{
            background: `linear-gradient(135deg, ${extractedFramework.color}20, transparent)`,
            border: `1px solid ${extractedFramework.color}40`,
            borderRadius: "12px",
            padding: "20px 24px",
            marginBottom: "24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div style={{
                width: "56px",
                height: "56px",
                background: extractedFramework.color,
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px"
              }}>
                {extractedFramework.icon || "📋"}
              </div>
              <div>
                <h3 style={{ margin: "0 0 4px", color: "#FFF", fontSize: "18px" }}>{extractedFramework.name}</h3>
                <p style={{ margin: 0, color: "#94A3B8", fontSize: "12px" }}>
                  Key: {extractedFramework.key} • Version: {extractedFramework.version}
                </p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "24px", textAlign: "center" }}>
              <div>
                <div style={{ fontSize: "24px", fontWeight: "700", color: extractedFramework.color }}>
                  {Object.keys(extractedFramework.domains || {}).length}
                </div>
                <div style={{ fontSize: "10px", color: "#64748B" }}>Domains</div>
              </div>
              <div>
                <div style={{ fontSize: "24px", fontWeight: "700", color: extractedFramework.color }}>
                  {Object.keys(extractedFramework.controlDetails || {}).length}
                </div>
                <div style={{ fontSize: "10px", color: "#64748B" }}>Controls</div>
              </div>
            </div>
          </div>
          
          <div style={{ marginTop: "32px", display: "flex", justifyContent: "center", gap: "16px" }}>
            <button onClick={() => setWizardStep(1)} style={{
              background: "rgba(51,65,85,0.5)",
              color: "#94A3B8",
              border: "1px solid rgba(148,163,184,0.2)",
              padding: "14px 32px",
              borderRadius: "10px",
              fontSize: "14px",
              cursor: "pointer"
            }}>
              ← Re-upload
            </button>
            <button
              onClick={generateAIMappings}
              disabled={isProcessing}
              style={{
                background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                color: "#FFF",
                border: "none",
                padding: "14px 40px",
                borderRadius: "10px",
                fontSize: "14px",
                fontWeight: "600",
                cursor: isProcessing ? "not-allowed" : "pointer"
              }}
            >
              {isProcessing ? `⏳ ${processingStatus}` : "🔗 Generate AI Mappings"}
            </button>
          </div>
        </>
      )}
    </div>
  );

  const renderWizardStep3 = () => {
    const acceptedCount = Object.values(mappingDecisions).filter(d => d === "accepted").length;
    const rejectedCount = Object.values(mappingDecisions).filter(d => d === "rejected").length;
    const pendingCount = Object.values(mappingDecisions).filter(d => d === "pending").length;
    
    const mappingsByControl = {};
    aiMappings.forEach(m => {
      if (!mappingsByControl[m.controlId]) {
        mappingsByControl[m.controlId] = { controlId: m.controlId, controlName: m.controlName, mappings: [] };
      }
      mappingsByControl[m.controlId].mappings.push(m);
    });
    
    return (
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px" }}>
        <div style={{ display: "flex", gap: "24px" }}>
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: "24px" }}>
              <h2 style={{ margin: "0 0 8px", fontSize: "22px", color: "#FFF" }}>Review AI Mappings</h2>
              <p style={{ margin: 0, color: "#94A3B8", fontSize: "13px" }}>
                {aiMappings.length} suggestions found. Accept or reject each mapping.
              </p>
            </div>
            
            <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
              <button onClick={bulkAcceptHighConfidence} style={{
                background: "rgba(16, 185, 129, 0.2)",
                color: "#10B981",
                border: "1px solid rgba(16, 185, 129, 0.3)",
                padding: "10px 20px",
                borderRadius: "8px",
                fontSize: "12px",
                cursor: "pointer"
              }}>
                ✅ Accept All ≥80%
              </button>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {Object.values(mappingsByControl).map(control => (
                <div key={control.controlId} style={{
                  background: "rgba(30, 41, 59, 0.6)",
                  borderRadius: "12px",
                  border: "1px solid rgba(148,163,184,0.1)",
                  overflow: "hidden"
                }}>
                  <div style={{
                    padding: "14px 18px",
                    background: `linear-gradient(90deg, ${extractedFramework?.color || "#6366F1"}15, transparent)`,
                    borderBottom: "1px solid rgba(148,163,184,0.1)"
                  }}>
                    <span style={{
                      background: extractedFramework?.color || "#6366F1",
                      color: "#0F172A",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      fontSize: "12px",
                      fontWeight: "700",
                      marginRight: "12px"
                    }}>
                      {control.controlId}
                    </span>
                    <span style={{ color: "#FFF", fontSize: "13px" }}>{control.controlName}</span>
                  </div>
                  
                  <div style={{ padding: "12px 16px" }}>
                    {control.mappings.map(mapping => (
                      <div key={mapping.id} style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "12px",
                        background: mappingDecisions[mapping.id] === "accepted" 
                          ? "rgba(16, 185, 129, 0.1)" 
                          : mappingDecisions[mapping.id] === "rejected"
                            ? "rgba(239, 68, 68, 0.1)"
                            : "rgba(15,23,42,0.3)",
                        borderRadius: "8px",
                        marginBottom: "8px",
                        border: mappingDecisions[mapping.id] === "accepted"
                          ? "1px solid rgba(16, 185, 129, 0.3)"
                          : mappingDecisions[mapping.id] === "rejected"
                            ? "1px solid rgba(239, 68, 68, 0.3)"
                            : "1px solid transparent"
                      }}>
                        <div style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "50%",
                          background: mapping.confidence >= 80 ? "rgba(16, 185, 129, 0.2)" : mapping.confidence >= 60 ? "rgba(245, 158, 11, 0.2)" : "rgba(239, 68, 68, 0.2)",
                          border: `2px solid ${mapping.confidence >= 80 ? "#10B981" : mapping.confidence >= 60 ? "#F59E0B" : "#EF4444"}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}>
                          <span style={{ fontSize: "14px", fontWeight: "700", color: mapping.confidence >= 80 ? "#10B981" : mapping.confidence >= 60 ? "#F59E0B" : "#EF4444" }}>
                            {mapping.confidence}%
                          </span>
                        </div>
                        
                        <div style={{ flex: 1 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                            <span style={{
                              background: cspConfig[mapping.policy.csp]?.bg || "#666",
                              color: cspConfig[mapping.policy.csp]?.text || "#FFF",
                              padding: "3px 8px",
                              borderRadius: "4px",
                              fontSize: "10px",
                              fontWeight: "700"
                            }}>
                              {mapping.policy.csp}
                            </span>
                            <span style={{ color: "#A78BFA", fontSize: "11px", fontWeight: "600" }}>
                              {mapping.policy.policyId}
                            </span>
                          </div>
                          <div style={{ color: "#E2E8F0", fontSize: "12px" }}>{mapping.policy.name}</div>
                        </div>
                        
                        <div style={{ display: "flex", gap: "6px" }}>
                          <button
                            onClick={() => updateMappingDecision(mapping.id, "accepted")}
                            style={{
                              width: "36px",
                              height: "36px",
                              borderRadius: "8px",
                              border: "none",
                              background: mappingDecisions[mapping.id] === "accepted" ? "#10B981" : "rgba(16, 185, 129, 0.2)",
                              color: mappingDecisions[mapping.id] === "accepted" ? "#FFF" : "#10B981",
                              cursor: "pointer",
                              fontSize: "16px"
                            }}
                          >✓</button>
                          <button
                            onClick={() => updateMappingDecision(mapping.id, "rejected")}
                            style={{
                              width: "36px",
                              height: "36px",
                              borderRadius: "8px",
                              border: "none",
                              background: mappingDecisions[mapping.id] === "rejected" ? "#EF4444" : "rgba(239, 68, 68, 0.2)",
                              color: mappingDecisions[mapping.id] === "rejected" ? "#FFF" : "#EF4444",
                              cursor: "pointer",
                              fontSize: "16px"
                            }}
                          >✕</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div style={{ width: "280px" }}>
            <div style={{ position: "sticky", top: "100px" }}>
              <div style={{
                background: "rgba(30, 41, 59, 0.6)",
                borderRadius: "12px",
                border: "1px solid rgba(148,163,184,0.1)",
                padding: "20px",
                marginBottom: "16px"
              }}>
                <h4 style={{ margin: "0 0 16px", color: "#FFF", fontSize: "14px" }}>Progress</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#10B981", fontSize: "12px" }}>✅ Accepted</span>
                    <span style={{ color: "#10B981", fontWeight: "700" }}>{acceptedCount}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#EF4444", fontSize: "12px" }}>❌ Rejected</span>
                    <span style={{ color: "#EF4444", fontWeight: "700" }}>{rejectedCount}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#F59E0B", fontSize: "12px" }}>⏳ Pending</span>
                    <span style={{ color: "#F59E0B", fontWeight: "700" }}>{pendingCount}</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={publishFramework}
                disabled={acceptedCount === 0 || isProcessing}
                style={{
                  background: acceptedCount > 0 && !isProcessing ? "linear-gradient(135deg, #10B981, #059669)" : "rgba(51,65,85,0.5)",
                  color: acceptedCount > 0 && !isProcessing ? "#FFF" : "#64748B",
                  border: "none",
                  padding: "16px 24px",
                  borderRadius: "12px",
                  fontSize: "14px",
                  fontWeight: "700",
                  cursor: acceptedCount > 0 && !isProcessing ? "pointer" : "not-allowed",
                  width: "100%"
                }}
              >
                🚀 Publish Framework
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderWizardStep4 = () => (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "60px 24px", textAlign: "center" }}>
      <div style={{
        width: "100px",
        height: "100px",
        background: "linear-gradient(135deg, #10B981, #059669)",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "48px",
        margin: "0 auto 24px"
      }}>✓</div>
      
      <h2 style={{ margin: "0 0 12px", fontSize: "28px", color: "#FFF" }}>Framework Published!</h2>
      <p style={{ margin: "0 0 32px", color: "#94A3B8", fontSize: "14px" }}>
        {extractedFramework?.name} has been added to the Evidence Mapper
      </p>
      
      <button
        onClick={finishWizard}
        style={{
          background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
          color: "#FFF",
          border: "none",
          padding: "16px 48px",
          borderRadius: "12px",
          fontSize: "16px",
          fontWeight: "700",
          cursor: "pointer"
        }}
      >
        View in Evidence Mapper →
      </button>
    </div>
  );

  // ============================================================================
  // RENDER DASHBOARD (simplified)
  // ============================================================================
  const renderDashboard = () => (
    <div style={{ display: "flex", maxWidth: "1400px", margin: "0 auto" }}>
      {/* Sidebar */}
      <aside style={{
        width: "280px",
        minHeight: "calc(100vh - 72px)",
        background: "rgba(30,41,59,0.5)",
        borderRight: "1px solid rgba(148,163,184,0.1)",
        padding: "20px",
        overflowY: "auto"
      }}>
        {/* Framework Selector */}
        <div style={{ marginBottom: "24px" }}>
          <label style={{ display: "block", fontSize: "10px", fontWeight: "600", color: "#94A3B8", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "10px" }}>
            Framework
          </label>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {Object.entries(frameworks).map(([key, fw]) => (
              <button
                key={key}
                onClick={() => handleFrameworkChange(key)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "10px 14px",
                  background: selectedFramework === key ? `linear-gradient(90deg, ${fw.color}20, transparent)` : "rgba(51,65,85,0.3)",
                  border: selectedFramework === key ? `1px solid ${fw.color}` : "1px solid transparent",
                  borderRadius: "8px",
                  cursor: "pointer",
                  textAlign: "left"
                }}
              >
                <div style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "6px",
                  background: fw.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px"
                }}>
                  {fw.icon || "📋"}
                </div>
                <div>
                  <div style={{ color: selectedFramework === key ? "#FFF" : "#CBD5E1", fontSize: "12px", fontWeight: "500" }}>
                    {key}
                    {fw.isCustom && <span style={{ marginLeft: "6px", background: "#6366F1", color: "#FFF", padding: "1px 5px", borderRadius: "3px", fontSize: "8px" }}>NEW</span>}
                  </div>
                  <div style={{ fontSize: "9px", color: "#64748B" }}>{fw.version}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* CSP Filter */}
        <div style={{ marginBottom: "24px" }}>
          <label style={{ display: "block", fontSize: "10px", fontWeight: "600", color: "#94A3B8", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "10px" }}>
            Cloud Providers
          </label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {Object.keys(cspConfig).map(csp => (
              <button
                key={csp}
                onClick={() => toggleCSP(csp)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  padding: "6px 10px",
                  background: selectedCSPs.includes(csp) ? cspConfig[csp].bg : "rgba(51,65,85,0.3)",
                  color: selectedCSPs.includes(csp) ? cspConfig[csp].text : "#94A3B8",
                  border: "none",
                  borderRadius: "16px",
                  cursor: "pointer",
                  fontSize: "10px",
                  fontWeight: "600",
                  opacity: selectedCSPs.includes(csp) ? 1 : 0.5
                }}
              >
                {cspConfig[csp].logo} {csp}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div style={{ marginBottom: "24px" }}>
          <label style={{ display: "block", fontSize: "10px", fontWeight: "600", color: "#94A3B8", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "10px" }}>
            Category
          </label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
            {allCategories.slice(0, 8).map(cat => (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                style={{
                  padding: "5px 10px",
                  background: selectedCategories.includes(cat) ? "rgba(59,130,246,0.2)" : "rgba(51,65,85,0.3)",
                  border: selectedCategories.includes(cat) ? "1px solid #3B82F6" : "1px solid transparent",
                  borderRadius: "5px",
                  color: selectedCategories.includes(cat) ? "#FFF" : "#94A3B8",
                  cursor: "pointer",
                  fontSize: "10px"
                }}
              >
                {categoryIcons[cat] || "📁"} {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Severity Filter */}
        <div>
          <label style={{ display: "block", fontSize: "10px", fontWeight: "600", color: "#94A3B8", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "10px" }}>
            Severity
          </label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
            {["CRITICAL", "HIGH", "MEDIUM", "LOW"].map(sev => (
              <button
                key={sev}
                onClick={() => toggleSeverity(sev)}
                style={{
                  padding: "5px 10px",
                  background: selectedSeverities.includes(sev) ? severityConfig[sev].bg : "rgba(51,65,85,0.3)",
                  border: selectedSeverities.includes(sev) ? `1px solid ${severityConfig[sev].color}` : "1px solid transparent",
                  borderRadius: "5px",
                  color: selectedSeverities.includes(sev) ? severityConfig[sev].color : "#94A3B8",
                  cursor: "pointer",
                  fontSize: "10px",
                  fontWeight: "600"
                }}
              >
                {severityConfig[sev].icon} {sev}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: "20px 24px" }}>
        {/* Search & Toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
          <div style={{ flex: 1, position: "relative" }}>
            <input
              type="text"
              placeholder="Search policies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: "100%",
                padding: "12px 16px 12px 40px",
                background: "rgba(30,41,59,0.8)",
                border: "1px solid rgba(148,163,184,0.2)",
                borderRadius: "10px",
                color: "#FFF",
                fontSize: "13px",
                outline: "none"
              }}
            />
            <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}>🔍</span>
          </div>
          <div style={{ display: "flex", background: "rgba(30,41,59,0.8)", borderRadius: "8px", padding: "3px" }}>
            <button onClick={() => setViewMode("policies")} style={{
              padding: "8px 16px",
              background: viewMode === "policies" ? framework.color : "transparent",
              color: viewMode === "policies" ? "#0F172A" : "#94A3B8",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "11px",
              fontWeight: "600"
            }}>📋 Policies</button>
            <button onClick={() => setViewMode("controls")} style={{
              padding: "8px 16px",
              background: viewMode === "controls" ? framework.color : "transparent",
              color: viewMode === "controls" ? "#0F172A" : "#94A3B8",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "11px",
              fontWeight: "600"
            }}>🎯 Controls</button>
          </div>
        </div>

        {/* Framework Banner */}
        <div style={{
          background: `linear-gradient(90deg, ${framework.color || "#10B981"}15, transparent)`,
          border: `1px solid ${framework.color || "#10B981"}40`,
          borderRadius: "10px",
          padding: "14px 20px",
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "16px", color: "#FFF" }}>
              <span style={{ background: framework.color, color: "#0F172A", padding: "3px 10px", borderRadius: "5px", fontSize: "12px", fontWeight: "700", marginRight: "10px" }}>
                {selectedFramework}
              </span>
              {framework.name}
            </h2>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "28px", fontWeight: "700", color: framework.color }}>{filteredPolicies.length}</div>
            <div style={{ fontSize: "9px", color: "#64748B", textTransform: "uppercase" }}>Mapped Policies</div>
          </div>
        </div>

        {/* Policy List */}
        {viewMode === "policies" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {filteredPolicies.slice(0, 50).map(policy => (
              <div
                key={policy.id}
                style={{
                  background: "rgba(30,41,59,0.6)",
                  borderRadius: "10px",
                  border: expandedPolicy === policy.id ? `1px solid ${framework.color}` : "1px solid rgba(148,163,184,0.1)",
                  overflow: "hidden"
                }}
              >
                <div
                  onClick={() => setExpandedPolicy(expandedPolicy === policy.id ? null : policy.id)}
                  style={{ padding: "14px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px" }}
                >
                  <div style={{
                    background: cspConfig[policy.csp]?.bg || "#666",
                    color: cspConfig[policy.csp]?.text || "#FFF",
                    padding: "6px 10px",
                    borderRadius: "6px",
                    fontSize: "10px",
                    fontWeight: "700",
                    minWidth: "60px",
                    textAlign: "center"
                  }}>
                    {cspConfig[policy.csp]?.logo} {policy.csp}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "3px" }}>
                      <span style={{ color: framework.color, fontSize: "11px", fontWeight: "600", background: `${framework.color}20`, padding: "2px 6px", borderRadius: "3px" }}>
                        {policy.policyId}
                      </span>
                      <span style={{
                        background: severityConfig[policy.severity]?.bg || "#FEF3C7",
                        color: severityConfig[policy.severity]?.color || "#CA8A04",
                        padding: "2px 6px",
                        borderRadius: "3px",
                        fontSize: "9px",
                        fontWeight: "700"
                      }}>{policy.severity}</span>
                      <span style={{ color: "#64748B", fontSize: "10px" }}>{categoryIcons[policy.category]} {policy.category}</span>
                    </div>
                    <div style={{ color: "#E2E8F0", fontSize: "12px" }}>{policy.name}</div>
                  </div>
                  <div style={{
                    background: `${framework.color}20`,
                    border: `1px solid ${framework.color}40`,
                    borderRadius: "6px",
                    padding: "6px 12px",
                    textAlign: "center"
                  }}>
                    <div style={{ fontSize: "16px", fontWeight: "700", color: framework.color }}>
                      {policy.mappings[selectedFramework]?.length || 0}
                    </div>
                    <div style={{ fontSize: "8px", color: "#64748B" }}>Controls</div>
                  </div>
                </div>
                
                {expandedPolicy === policy.id && (
                  <div style={{ borderTop: "1px solid rgba(148,163,184,0.1)", padding: "16px", background: "rgba(15,23,42,0.5)" }}>
                    <div style={{ fontSize: "10px", color: "#94A3B8", marginBottom: "10px", textTransform: "uppercase" }}>Mapped Controls</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {policy.mappings[selectedFramework]?.map(controlId => (
                        <div key={controlId} style={{
                          background: framework.color,
                          color: "#0F172A",
                          padding: "6px 12px",
                          borderRadius: "6px",
                          fontWeight: "700",
                          fontSize: "11px"
                        }}>
                          {controlId}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Controls View */}
        {viewMode === "controls" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {Object.entries(controlMappings).sort(([a], [b]) => a.localeCompare(b)).slice(0, 30).map(([controlId, pols]) => (
              <div key={controlId} style={{
                background: "rgba(30,41,59,0.6)",
                borderRadius: "10px",
                border: "1px solid rgba(148,163,184,0.1)",
                overflow: "hidden"
              }}>
                <div style={{
                  padding: "14px 16px",
                  background: `linear-gradient(90deg, ${framework.color}15, transparent)`,
                  borderBottom: "1px solid rgba(148,163,184,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between"
                }}>
                  <div style={{
                    background: framework.color,
                    color: "#0F172A",
                    padding: "8px 14px",
                    borderRadius: "6px",
                    fontWeight: "700",
                    fontSize: "12px"
                  }}>{controlId}</div>
                  <div style={{
                    background: "rgba(15,23,42,0.8)",
                    borderRadius: "6px",
                    padding: "6px 12px",
                    textAlign: "center"
                  }}>
                    <div style={{ fontSize: "16px", fontWeight: "700", color: "#FFF" }}>{pols.length}</div>
                    <div style={{ fontSize: "8px", color: "#64748B" }}>Policies</div>
                  </div>
                </div>
                <div style={{ padding: "14px 16px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {pols.slice(0, 10).map(policy => (
                    <div key={policy.id} style={{
                      background: "rgba(15,23,42,0.5)",
                      borderRadius: "6px",
                      padding: "8px 12px",
                      border: "1px solid rgba(148,163,184,0.1)",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px"
                    }}>
                      <span style={{
                        background: cspConfig[policy.csp]?.bg || "#666",
                        color: cspConfig[policy.csp]?.text || "#FFF",
                        padding: "2px 6px",
                        borderRadius: "4px",
                        fontSize: "9px",
                        fontWeight: "700"
                      }}>{policy.csp}</span>
                      <span style={{ color: "#CBD5E1", fontSize: "10px" }}>{policy.policyId}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredPolicies.length === 0 && (
          <div style={{
            textAlign: "center",
            padding: "60px 30px",
            background: "rgba(30,41,59,0.4)",
            borderRadius: "12px",
            border: "1px dashed rgba(148,163,184,0.2)"
          }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>🔍</div>
            <h3 style={{ color: "#FFF", margin: "0 0 6px" }}>No Mappings Found</h3>
            <p style={{ color: "#64748B", margin: 0, fontSize: "12px" }}>
              {currentMappings.length === 0 
                ? "Generate mappings using the wizard to see policy connections"
                : "Adjust your filters or search"}
            </p>
          </div>
        )}
      </main>
    </div>
  );

  // ============================================================================
  // MAIN RENDER
  // ============================================================================
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)",
      fontFamily: "'SF Mono', 'Fira Code', monospace",
      color: "#E2E8F0"
    }}>
      {renderHeader()}
      
      {currentPage === "wizard" && (
        <>
          {renderWizardSteps()}
          {wizardStep === 1 && renderWizardStep1()}
          {wizardStep === 2 && renderWizardStep2()}
          {wizardStep === 3 && renderWizardStep3()}
          {wizardStep === 4 && renderWizardStep4()}
        </>
      )}
      
      {currentPage === "dashboard" && renderDashboard()}
    </div>
  );
}
