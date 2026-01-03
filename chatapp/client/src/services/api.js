import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth services
export const authAPI = {
  register: (name, email, password) =>
    api.post('/auth/register', { name, email, password }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  getMe: () => api.get('/auth/me'),
  getUsers: () => api.get('/auth/users'),
};

// Chat services
export const chatAPI = {
  accessChat: (userId) => api.post('/chat', { userId }),
  fetchChats: () => api.get('/chat'),
  createGroupChat: (users, name) =>
    api.post('/chat/group', { users, name }),
  renameGroup: (chatId, chatName) =>
    api.put('/chat/rename', { chatId, chatName }),
  addToGroup: (chatId, userId) =>
    api.put('/chat/groupadd', { chatId, userId }),
  removeFromGroup: (chatId, userId) =>
    api.put('/chat/groupremove', { chatId, userId }),
};

// Message services
export const messageAPI = {
  sendMessage: (content, chatId, mediaUrl) =>
    api.post('/message', { content, chatId, mediaUrl }),
  fetchMessages: (chatId) => api.get(`/message/${chatId}`),
};

export default api;
