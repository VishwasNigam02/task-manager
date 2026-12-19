import axios from "axios";

// Deployed backend on Render. For local dev, set REACT_APP_API_URL=http://localhost:8082 in frontend/.env.
export const API_URL = process.env.REACT_APP_API_URL || "https://task-manager-tvyb.onrender.com";

const api = axios.create({ baseURL: `${API_URL}/tasks` });

export const fetchTasks = async () => (await api.get("/")).data;

export const createTask = async (formData) => (await api.post("/", formData)).data;

export const updateTask = async (id, formData) => (await api.put(`/${id}`, formData)).data;

export const markTaskAsDone = async (id) => (await api.patch(`/${id}/done`)).data;

export const deleteTask = async (id) => api.delete(`/${id}`);

export const downloadTaskFile = async (id) =>
  (await api.get(`/${id}/file`, { responseType: "blob" })).data;
