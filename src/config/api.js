// src/services/api.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:7000'; // Replace with your API's base URL

// Create a single Axios instance
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    // You can add other default headers here, like authorization tokens
  },
  timeout: 10000, // Request timeout
});

// Optional: Add request or response interceptors (for handling errors, authentication, etc.)
axiosInstance.interceptors.request.use(
  (config) => {
    // Modify config before sending, e.g., add auth token
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


export default axiosInstance;
