import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5001/ranknow/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Log request in development mode
    console.log('API Request:', {
      method: config.method?.toUpperCase(),
      url: config.url,
      data: config.data,
      params: config.params,
    });

    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    // Log response in development mode
    console.log('API Response:', {
      status: response.status,
      url: response.config.url,
      data: response.data,
    });

    return response;
  },
  (error) => {
    // Log error
    console.error('API Error:', {
      status: error.response?.status,
      message: error.message,
      url: error.config?.url,
      data: error.response?.data,
    });

    // Handle specific error cases
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('userid');
      window.location.href = '/';
    }

    return Promise.reject(error);
  }
);

// API endpoints
export const API_ENDPOINTS = {
  // Schools
  GET_SCHOOLS: '/getschoollist/',
  GET_DEGREES: '/getdegreelist/',
  
  // People
  GET_PEOPLE: '/getpeople',
  
  // Authentication
  SIGN_IN: '/signin',
  SIGN_UP: '/signup',
  SEND_OTP: '/sendotp/',
  LOGIN: '/login',
  
  // Reports
  GET_USER_REPORT: '/get_user_report',
  
  // Privacy
  GET_PRIVACY: '/getprivacy/',
  
  // Ranking
  SUBMIT_RANKING: '/ranknow/',
  GET_RANKING_DATA: '/getrankingdata/',
  UPDATE_RANKING: (userId) => `/update/${userId}`,
  GET_RANKING_QUESTIONS: '/getrankingquestions/',
  GET_USER_DETAILS: '/details/',
  GET_PREVIOUSLY_RATED_STUDENTS: '/getpreviouslyratedstudents/',
  
  // Other endpoints can be added here
};

// API service functions
export const apiService = {
  // Schools
  getSchools: () => api.get(API_ENDPOINTS.GET_SCHOOLS),
  getDegrees: () => api.get(API_ENDPOINTS.GET_DEGREES),
  
  // People
  getPeople: (userId) => api.get(`${API_ENDPOINTS.GET_PEOPLE}?user_id=${userId}`),
  
  // Authentication
  signIn: (data) => api.post(API_ENDPOINTS.SIGN_IN, data),
  signUp: (data) => api.post(API_ENDPOINTS.SIGN_UP, data),
  sendOtp: (data) => api.post(API_ENDPOINTS.SEND_OTP, data),
  login: (data) => api.post(API_ENDPOINTS.LOGIN, data),
  
  // Reports
  getUserReport: (data) => api.post(API_ENDPOINTS.GET_USER_REPORT, data, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  }),
  
  // Privacy
  getPrivacy: () => api.get(API_ENDPOINTS.GET_PRIVACY),
  
  // Ranking
  submitRanking: (data) => api.post(API_ENDPOINTS.SUBMIT_RANKING, data),
  getRankingData: (userId) => api.get(`${API_ENDPOINTS.GET_RANKING_DATA}?user_id=${userId}`),
  updateRanking: (userId, data) => api.put(API_ENDPOINTS.UPDATE_RANKING(userId), data),
  getRankingQuestions: () => api.get(API_ENDPOINTS.GET_RANKING_QUESTIONS),
  getUserDetails: (userId) => api.get(`${API_ENDPOINTS.GET_USER_DETAILS}${userId}`),
  getPreviouslyRatedStudents: (schoolId, classYear, degreeId) => api.get(`${API_ENDPOINTS.GET_PREVIOUSLY_RATED_STUDENTS}?school_id=${schoolId}&class_year=${classYear}&degree_id=${degreeId}`),
  
  // Generic methods
  get: (url, config) => api.get(url, config),
  post: (url, data, config) => api.post(url, data, config),
  put: (url, data, config) => api.put(url, data, config),
  delete: (url, config) => api.delete(url, config),
};

export default api;
