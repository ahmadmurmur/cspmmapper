/**
 * API Service
 * Handles all communication between frontend and backend
 */

const API_BASE = process.env.REACT_APP_API_URL || '/api';

class ApiService {
  // ============================================================================
  // FRAMEWORKS
  // ============================================================================

  async getFrameworks() {
    const response = await fetch(`${API_BASE}/frameworks`);
    if (!response.ok) throw new Error('Failed to load frameworks');
    return response.json();
  }

  async getFramework(id) {
    const response = await fetch(`${API_BASE}/frameworks/${id}`);
    if (!response.ok) throw new Error('Framework not found');
    return response.json();
  }

  async saveFramework(framework) {
    const response = await fetch(`${API_BASE}/frameworks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(framework),
    });
    if (!response.ok) throw new Error('Failed to save framework');
    return response.json();
  }

  async deleteFramework(id) {
    const response = await fetch(`${API_BASE}/frameworks/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete framework');
    return response.json();
  }

  // ============================================================================
  // POLICIES
  // ============================================================================

  async getPolicies(filters = {}) {
    const params = new URLSearchParams();
    if (filters.csp) params.append('csp', filters.csp);
    if (filters.category) params.append('category', filters.category);
    if (filters.severity) params.append('severity', filters.severity);
    if (filters.search) params.append('search', filters.search);

    const url = `${API_BASE}/policies${params.toString() ? '?' + params : ''}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to load policies');
    return response.json();
  }

  async getPolicy(id) {
    const response = await fetch(`${API_BASE}/policies/${id}`);
    if (!response.ok) throw new Error('Policy not found');
    return response.json();
  }

  // ============================================================================
  // DOCUMENT UPLOAD
  // ============================================================================

  async uploadFrameworkDocument(file, onProgress) {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE}/upload/framework`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to upload document');
    }

    return response.json();
  }

  // ============================================================================
  // AI MAPPING
  // ============================================================================

  async generateMappings(framework) {
    const response = await fetch(`${API_BASE}/mappings/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ framework }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to generate mappings');
    }

    return response.json();
  }

  async getMappings(frameworkId) {
    const response = await fetch(`${API_BASE}/mappings/${frameworkId}`);
    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error('Failed to load mappings');
    }
    return response.json();
  }

  async updateMappingDecision(frameworkId, controlId, policyId, decision, userId = 'user') {
    const response = await fetch(`${API_BASE}/mappings/${frameworkId}/decision`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ controlId, policyId, decision, userId }),
    });

    if (!response.ok) throw new Error('Failed to update decision');
    return response.json();
  }

  async bulkUpdateDecisions(frameworkId, decisions, userId = 'user') {
    const response = await fetch(`${API_BASE}/mappings/${frameworkId}/bulk-decision`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ decisions, userId }),
    });

    if (!response.ok) throw new Error('Failed to bulk update decisions');
    return response.json();
  }

  // ============================================================================
  // EXPORT
  // ============================================================================

  async exportMappingsJson(frameworkId) {
    const response = await fetch(`${API_BASE}/export/${frameworkId}/json`);
    if (!response.ok) throw new Error('Failed to export');
    
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${frameworkId}-mappings.json`;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  async exportMappingsCsv(frameworkId) {
    const response = await fetch(`${API_BASE}/export/${frameworkId}/csv`);
    if (!response.ok) throw new Error('Failed to export');
    
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${frameworkId}-mappings.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  // ============================================================================
  // HEALTH CHECK
  // ============================================================================

  async healthCheck() {
    try {
      const response = await fetch(`${API_BASE}/health`);
      return response.ok;
    } catch {
      return false;
    }
  }
}

// Export singleton instance
const apiService = new ApiService();
export default apiService;
