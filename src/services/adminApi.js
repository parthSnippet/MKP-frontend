import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4567/api';

class AdminApiService {
  constructor() {
    this.api = axios.create({
      baseURL: `${API_BASE_URL}/admin`,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('adminToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        console.log('📤 API Request:', config.method.toUpperCase(), config.url, config.data || config.params);
        return config;
      },
      (error) => {
        console.error('❌ Request interceptor error:', error);
        return Promise.reject(error);
      }
    );

    this.api.interceptors.response.use(
      (response) => {
        console.log('📥 API Response:', response.status, response.data);
        return response;
      },
      (error) => {
        console.error(' API Response Error:', error.response?.status, error.response?.data || error.message);
        
        if (error.response?.status === 401) {
          localStorage.removeItem('adminToken');
          window.location.href = '/admin/login';
        }
        
        return Promise.reject(error);
      }
    );

    console.log('🔗 Admin API initialized with base URL:', `${API_BASE_URL}/admin`);
  }

  async getContacts(params = {}) {
    try {
      const response = await this.api.get('/contacts', { params });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message || 'Failed to fetch contacts');
    }
  }

  async getContact(id) {
    try {
      const response = await this.api.get(`/contacts/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message || 'Failed to fetch contact');
    }
  }

  async updateContact(id, updateData) {
    try {
      const response = await this.api.put(`/contacts/${id}`, updateData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message || 'Failed to update contact');
    }
  }

  async addContactNote(id, noteData) {
    try {
      const response = await this.api.post(`/contacts/${id}/notes`, noteData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message || 'Failed to add note');
    }
  }

  async bulkUpdateContacts(updateData) {
    try {
      const response = await this.api.put('/contacts/bulk-update', updateData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message || 'Failed to bulk update contacts');
    }
  }

  async deleteContact(id) {
    try {
      const response = await this.api.delete(`/contacts/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message || 'Failed to delete contact');
    }
  }

  async getContactStats(period = '30d') {
    try {
      const response = await this.api.get(`/contacts/stats`, { params: { period } });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message || 'Failed to fetch contact stats');
    }
  }

  // Lead API methods
  async getLeads(params = {}) {
    try {
      const response = await this.api.get('/leads', { params });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message || 'Failed to fetch leads');
    }
  }

  async getLead(id) {
    try {
      const response = await this.api.get(`/leads/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message || 'Failed to fetch lead');
    }
  }

  async updateLead(id, updateData) {
    try {
      const response = await this.api.put(`/leads/${id}`, updateData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message || 'Failed to update lead');
    }
  }

  // Dashboard API methods
  async getDashboardStats() {
    try {
      const response = await this.api.get('/dashboard/stats');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message || 'Failed to fetch dashboard stats');
    }
  }

  // Auth API methods
  async login(credentials) {
    try {
      const response = await this.api.post('/auth/login', credentials);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message || 'Login failed');
    }
  }

  async logout() {
    try {
      const response = await this.api.post('/auth/logout');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message || 'Logout failed');
    }
  }

  async getProfile() {
    try {
      const response = await this.api.get('/auth/profile');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message || 'Failed to fetch profile');
    }
  }

  async updateProfile(profileData) {
    try {
      const response = await this.api.put('/auth/profile', profileData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message || 'Failed to update profile');
    }
  }

  // Health check
  async healthCheck() {
    try {
      const response = await this.api.get('/dashboard/stats');
      return response.data;
    } catch (error) {
      console.error(' Admin health check failed:', error);
      throw new Error(error.response?.data?.message || error.message || 'Health check failed');
    }
  }
}

export default new AdminApiService();