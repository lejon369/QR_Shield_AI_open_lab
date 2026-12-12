
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  timeout: 60000
});

export const analyzeQR = async (content) => {
  const response = await api.post("/scan", { content });
  return response.data;
};

export const fetchHistory = async () => {
  const response = await api.get("/history");
  return response.data;
};
