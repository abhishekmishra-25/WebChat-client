import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

import api from "./lib/axios";

const response = await api.get("/api/messages");

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("webchat_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
