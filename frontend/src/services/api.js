import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

export async function explainCode(language, code) {
  const response = await api.post('/explain', { language, code });
  return response.data;
}

export async function getHistory() {
  const response = await api.get('/history');
  return response.data;
}

export async function deleteHistory(id) {
  const response = await api.delete(`/history/${id}`);
  return response.data;
}

export default api;
