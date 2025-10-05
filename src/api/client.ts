import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'https://backend-production-564e.up.railway.app';

export const apiClient = axios.create({
  baseURL,
  timeout: 10_000
});
