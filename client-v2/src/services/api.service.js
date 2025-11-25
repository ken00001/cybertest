const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/ranknow/api';

// Helper function to get auth token
const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Helper function for API requests
const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }
    
    return { data, status: response.status };
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// API service functions
export const apiService = {
  // Schools
  getSchools: () => apiRequest('/getschoollist/'),
  
  // Degrees
  getDegrees: () => apiRequest('/getdegreelist/'),
  
  // Authentication
  sendOtp: (data) => apiRequest('/sendotp/', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  
  login: (data) => apiRequest('/login', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  
  // Generic methods
  get: (url, config) => apiRequest(url, { ...config, method: 'GET' }),
  post: (url, data, config) => apiRequest(url, {
    ...config,
    method: 'POST',
    body: JSON.stringify(data),
  }),
};

// Legacy export for backward compatibility
export const apiGet = async (url) => {
  const response = await fetch(url);
  return response.json();
};
