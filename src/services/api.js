import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const AuthAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (username, email, password) => api.post('/auth/register', { username, email, password }),
  me: () => api.get('/auth/me'),
};

export const SkillsAPI = {
  list: (q, category) => api.get('/skills', { params: { q, category } }),
  create: (payload) => api.post('/skills', payload),
};

export const SwapsAPI = {
  list: () => api.get('/swaps'),
  request: (skillId) => api.post('/swaps/request', { skillId }),
  respond: (swapId, status) => api.post('/swaps/respond', { swapId, status }),
};

export const MessagesAPI = {
  conversations: () => api.get('/messages/conversations'),
  thread: (peerId) => api.get(`/messages/thread/${peerId}`),
  send: (peerId, text) => api.post('/messages/send', { peerId, text }),
};

export default api;
