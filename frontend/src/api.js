// frontend/src/api.js
import axios from "axios";

const API = axios.create({
  // Use Vite's environment variable feature
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

export default API;