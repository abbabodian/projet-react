import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ============ AUTH ============
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');

// ============ ARTICLES ============
export const getDashboard = () => API.get('/articles/dashboard');
export const getMyArticles = () => API.get('/articles/mine');
export const createArticle = (data) => API.post('/articles/', data);
export const getArticle = (id) => API.get(`/articles/${id}`);
export const updateArticle = (id, data) => API.put(`/articles/${id}`, data);
export const deleteArticle = (id) => API.delete(`/articles/${id}`);

// ============ FRIENDS ============
export const getAllUsers = () => API.get('/friends/all-users');
export const searchUsers = (query) => API.get(`/friends/search?q=${query}`);
export const addFriendDirect = (userId) => API.post(`/friends/add-direct/${userId}`);
export const sendFriendRequest = (userId) => API.post(`/friends/request/${userId}`);
export const getFriendRequests = () => API.get('/friends/requests');
export const acceptRequest = (friendshipId) => API.put(`/friends/accept/${friendshipId}`);
export const rejectRequest = (friendshipId) => API.delete(`/friends/reject/${friendshipId}`);
export const getFriends = () => API.get('/friends/');
export const removeFriend = (friendshipId) => API.delete(`/friends/${friendshipId}`);
export const blockUser = (userId) => API.put(`/friends/block/${userId}`);

// ============ PROFILE ============
export const getUserProfile = (userId) => API.get(`/auth/profile/${userId}`);
export const updateProfile = (data) => API.put('/auth/update-profile', data);

export default API;