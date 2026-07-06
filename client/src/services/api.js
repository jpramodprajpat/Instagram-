import axios from 'axios';

// Base URL comes from the environment so it can point at the real backend
// once it exists, without touching any code below.
const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attaches the JWT (once auth exists) to every outgoing request.
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Placeholder response interceptor — wire up refresh-token / redirect-to-login
// logic here once the backend defines its error contract.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

/**
 * Auth endpoints
 * Not implemented — backend not connected yet.
 */
export const authApi = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  register: (payload) => apiClient.post('/auth/register', payload),
  logout: () => apiClient.post('/auth/logout'),
  getCurrentUser: () => apiClient.get('/auth/me'),
};

/**
 * Post endpoints
 * Not implemented — backend not connected yet.
 */
export const postsApi = {
  getFeed: (params) => apiClient.get('/posts', { params }),
  getPostById: (postId) => apiClient.get(`/posts/${postId}`),
  createPost: (formData) =>
    apiClient.post('/posts', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  deletePost: (postId) => apiClient.delete(`/posts/${postId}`),
  likePost: (postId) => apiClient.post(`/posts/${postId}/like`),
  unlikePost: (postId) => apiClient.delete(`/posts/${postId}/like`),
  savePost: (postId) => apiClient.post(`/posts/${postId}/save`),
  unsavePost: (postId) => apiClient.delete(`/posts/${postId}/save`),
  addComment: (postId, text) => apiClient.post(`/posts/${postId}/comments`, { text }),
  getComments: (postId) => apiClient.get(`/posts/${postId}/comments`),
};

/**
 * User endpoints
 * Not implemented — backend not connected yet.
 */
export const usersApi = {
  getUserByUsername: (username) => apiClient.get(`/users/${username}`),
  updateProfile: (payload) => apiClient.put('/users/me', payload),
  followUser: (userId) => apiClient.post(`/users/${userId}/follow`),
  unfollowUser: (userId) => apiClient.delete(`/users/${userId}/follow`),
  getFollowers: (userId) => apiClient.get(`/users/${userId}/followers`),
  getFollowing: (userId) => apiClient.get(`/users/${userId}/following`),
  getSuggestedUsers: () => apiClient.get('/users/suggested'),
};

/**
 * Search endpoints
 * Not implemented — backend not connected yet.
 */
export const searchApi = {
  searchUsers: (query) => apiClient.get('/search', { params: { q: query } }),
};

export default apiClient;
