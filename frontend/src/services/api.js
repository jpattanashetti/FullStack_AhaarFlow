
import axios from "axios";

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "");

const api = axios.create({
  baseURL: configuredApiUrl || (import.meta.env.DEV ? "http://localhost:5000/api" : "/api")
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("ahaarflow_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const authAPI = {
  login: (data) => api.post("/auth/login", data),

  forgotPassword: (email) => api.post("/auth/forgot-password", { email }),

  resetPassword: (data) => api.post("/auth/reset-password", data),

  googleLogin: (idToken) => api.post("/auth/google", { idToken }),

  register: (data) => api.post("/auth/register", data),

  me: () => api.get("/auth/me"),

  updateMe: (data) => api.patch("/auth/me", data)
};

export const foodAPI = {
  getAll: () => api.get("/food"),

  getAllForNGO: () => api.get("/food/ngo"),

  create: (data) => api.post("/food", data),

  mine: () => api.get("/food/my"),

  update: (id, data) =>
    api.put(`/food/${id}`, data),

  remove: (id) =>
    api.delete(`/food/${id}`)
};

export const requestAPI = {
  create: (foodId, data) => api.post(`/requests/${foodId}`, data),

  mine: () => api.get("/requests/my"),

  updateStatus: (id, status) => api.patch(`/requests/${id}/status`, { status }),

  updateCollection: (id, status) => api.patch(`/requests/${id}/collection`, { status })
};

export const notificationAPI = {
  mine: () => api.get("/notifications/my"),
  markRead: (id) => api.patch(`/notifications/${id}/read`)
};

export default api;
