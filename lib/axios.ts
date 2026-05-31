import axios from 'axios';

// Route API calls through our local proxy to bypass CORS
// The proxy at /api/proxy/* forwards requests server-side to the Railway backend
const API_BASE_URL = typeof window !== 'undefined'
  ? '/api/proxy'  // Browser: use local proxy to avoid CORS
  : (process.env.NEXT_PUBLIC_API_BASE_URL || 'https://uklbewisata-production.up.railway.app'); // Server: direct

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
