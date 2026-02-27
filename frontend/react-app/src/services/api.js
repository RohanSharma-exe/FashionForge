import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api/v1',
  withCredentials: true
});

export const fetchProducts = async () => {
  const { data } = await api.get('/products');
  return data.data;
};
