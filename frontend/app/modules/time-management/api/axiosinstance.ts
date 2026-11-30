import axios from 'axios';
import { API_ENDPOINTS, ENV } from '@/shared/constants';

export const BASE_URL = `${ENV.API_URL}${API_ENDPOINTS.TIME_MANAGEMENT}`;

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export default axiosInstance;
