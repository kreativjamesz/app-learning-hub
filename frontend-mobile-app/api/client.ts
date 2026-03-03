import axios, { AxiosError } from 'axios';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.response) {
      // NestJS sent a response (e.g., 400 Bad Request, 500 Internal Server Error)
      const { status, data } = error.response;
      
      // Log specific error types
      if (status >= 500) {
        console.error('💥 Server Error - Check NestJS backend logs');
      } else if (status === 401) {
        console.error('🔐 Authentication Error - Token may be expired');
      } else if (status === 400) {
        console.error('📝 Validation Error - Check request data');
      } else if (status === 404) {
        console.error('🔍 Not Found - Endpoint may not exist');
      }
    } else if (error.request) {
      // Network error (NestJS server is down or IP is wrong)
      console.error(`🌐 Network Error: ${error.message}`);
      console.error('💡 Check if NestJS server is running on:', API_BASE_URL);
    } else {
      // Other errors
      console.error(`❌ Unknown Error: ${error.message}`);
    }
    
    return Promise.reject(error);
  }
);

export default api;
