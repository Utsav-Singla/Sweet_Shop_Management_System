// src/services/api.ts
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,  // <-- ✅ take from .env
});

// INTERCEPTOR: Attach token before every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers = config.headers ?? {};
      config.headers["Authorization"] = `Bearer ${token}`;
      console.log("[API] sending token:", token);
    } else {
      console.log("[API] sending token: null");
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
