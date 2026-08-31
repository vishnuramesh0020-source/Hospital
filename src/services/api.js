import axios from 'axios';
import { toast } from 'react-toastify';
import { API_ERROR_MESSAGES } from '../constants/appConstants';
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com',
  timeout: 10000, 
  headers: {
    'Content-Type': 'application/json',
  },
});
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('vhms_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!window.navigator.onLine) {
      toast.error(API_ERROR_MESSAGES.NETWORK_ERROR);
      return Promise.reject(error);
    }
    if (error.code === 'ECONNABORTED') {
      toast.error(API_ERROR_MESSAGES.TIMEOUT);
      return Promise.reject(error);
    }
    const status = error.response ? error.response.status : null;
    switch (status) {
      case 400:
        toast.error(API_ERROR_MESSAGES[400]);
        break;
      case 401:
        toast.error(API_ERROR_MESSAGES[401]);
        localStorage.removeItem('vhms_token');
        localStorage.removeItem('vhms_user');
        break;
      case 403:
        toast.error(API_ERROR_MESSAGES[403]);
        break;
      case 404:
        toast.error(API_ERROR_MESSAGES[404]);
        break;
      case 500:
        toast.error(API_ERROR_MESSAGES[500]);
        break;
      default:
        toast.error('An unexpected server error occurred. Please try again.');
        break;
    }
    return Promise.reject(error);
  }
);
export default api;