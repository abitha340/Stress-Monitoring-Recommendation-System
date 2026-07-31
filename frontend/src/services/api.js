import axios from "axios";

const api = axios.create({
  baseURL: "https://stress-monitoring-recommendation-system.onrender.com",
});

export default api;