import axios from "axios";

const API_URL = "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_URL,
});

// This runs before every single request made with "api"
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getTransactions = () => api.get("/transactions");
export const createTransaction = (data) => api.post("/transactions", data);
export const deleteTransaction = (id) => api.delete(`/transactions/${id}`);
export const getCategories = () => api.get("/categories");