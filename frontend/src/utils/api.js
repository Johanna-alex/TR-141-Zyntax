// ============================================================
//  API UTILITY — All backend calls centralized
// ============================================================
import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Axios instance
const api = axios.create({ baseURL: BASE_URL });

// Auto-attach JWT
api.interceptors.request.use(config => {
  const token = localStorage.getItem('rsxToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth API
export const authAPI = {
  register: async (data) => {
    const res = await api.post('/auth/register', data);
    return res.data;
  },
  login: async (username, password) => {
    const res = await api.post('/auth/login', { username, password });
    return res.data;
  },
  verify: async (token) => {
    const res = await axios.get(`${BASE_URL}/auth/verify`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
  },
  checkUsername: async (username) => {
    const res = await api.get(`/auth/check-username/${username}`);
    return res.data;
  }
};

// Safety API
export const safetyAPI = {
  getBlackspots: async (params = {}) => {
    const res = await api.get('/safety/blackspots', { params });
    return res.data;
  },
  getNearby: async (lat, lon, radius = 100) => {
    const res = await api.get('/safety/blackspots/nearby', { params: { lat, lon, radius } });
    return res.data;
  },
  predict: async (data) => {
    const res = await api.post('/safety/predict', data);
    return res.data;
  }
};

// Social API
export const socialAPI = {
  getNearbyUsers: async (lat, lon) => {
    const res = await api.get('/social/nearby', { params: { lat, lon } });
    return res.data;
  },
  getGuides: async (lat, lon) => {
    const res = await api.get('/social/guides', { params: { lat, lon } });
    return res.data;
  },
  createFollowGroup: async (groupName, color) => {
    const res = await api.post('/social/follow-group/create', { groupName, color });
    return res.data;
  }
};

// User API
export const userAPI = {
  getProfile: async () => {
    const res = await api.get('/users/profile');
    return res.data;
  },
  updateProfile: async (data) => {
    const res = await api.put('/users/profile', data);
    return res.data;
  }
};

export default api;