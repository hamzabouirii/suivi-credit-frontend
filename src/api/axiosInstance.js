import axios from 'axios';
import { getToken } from '../auth/keycloak';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:8080', // Your backend
});

axiosInstance.interceptors.request.use(config => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
