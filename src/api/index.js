// frontend/src/api/index.js
import axios from 'axios';

// Create an Axios instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Your backend URL
});

// Add a request interceptor to include the token in headers
api.interceptors.request.use(
  (config) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      const token = JSON.parse(userInfo).token;
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth endpoints
export const loginUser = (credentials) => api.post('/auth/login', credentials);
export const registerUser = (userData) => api.post('/auth/register', userData);

// Job endpoints
export const fetchJobs = (params) => api.get('/jobs', { params });
export const fetchJobById = (id) => api.get(`/jobs/${id}`);
export const createJob = (jobData) => api.post('/jobs', jobData);
export const updateJob = (id, jobData) => api.put(`/jobs/${id}`, jobData);
export const deleteJob = (id) => api.delete(`/jobs/${id}`);

// Application endpoint
export const applyForJob = (jobId) => api.post(`/apply/${jobId}`);

// Upload endpoint
export const uploadResume = (formData) => api.post('/upload/resume', formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
});

// Payment endpoints
export const createPaymentOrder = () => api.post('/payment/orders');
export const verifyPayment = (paymentData) => api.post('/payment/verify', paymentData);

export default api;