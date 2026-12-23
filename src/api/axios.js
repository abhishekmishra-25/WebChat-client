// import axios from "axios";

// const api = axios.create({
//   baseURL: "/api",
//   withCredentials: true,
// });

// import api from "./lib/axios";

// const response = await api.get("/api/messages");

// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("webchat_token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default api;

import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL ? `${API_URL}/api` : "/api",
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("webchat_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;