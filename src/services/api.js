import axios from "axios";

// Create a base instance for all API calls
const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

// Request Interceptor: Automatically attaches the JWT token if it exists in localStorage
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Authentication Endpoints
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);

// Mock Interview Endpoints
export const analyzeMock = (data) => API.post("/mock/analyze", data);
export const getHistory = () => API.get("/mock/history");
export const getAccuracyChart = () => API.get("/mock/charts/accuracy");
export const getAttemptChart = () => API.get("/mock/charts/attempts");
export const getRiskChart = () => API.get("/mock/charts/risk");

export default API;