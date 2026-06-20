// API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4567/api';

console.log('Environment variables:', {
  VITE_API_URL: import.meta.env.VITE_API_URL,
  NODE_ENV: import.meta.env.NODE_ENV,
  DEV: import.meta.env.DEV
});

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    console.log('🔗 API Base URL:', this.baseURL);
  }

  async makeRequest(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    console.log('🌐 Making request to:', url);
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      console.log(' Request config:', config);
      const response = await fetch(url, config);
      console.log(' Response status:', response.status);
      
      const data = await response.json();
      console.log(' Response data:', data);

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error(' API request failed:', {
        url,
        error: error.message,
        config
      });
      throw error;
    }
  }

  async submitContact(contactData) {
    return this.makeRequest('/contact', {
      method: 'POST',
      body: JSON.stringify(contactData),
    });
  }

  async getServices() {
    return this.makeRequest('/contact/services');
  }

  async healthCheck() {
    try {
      console.log(' Testing backend connection...');
      return this.makeRequest('/health');
    } catch (error) {
      console.error(' Health check failed:', error);
      throw error;
    }
  }
}

export default new ApiService();