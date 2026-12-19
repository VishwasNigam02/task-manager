import axios from "axios";

// Locally this is http://localhost:8082. On Netlify, set REACT_APP_API_URL to the Render URL.
export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8082";

const api = axios.create({ baseURL: `${API_URL}/tasks` });

export const fetchTasks = async () => (await api.get("/")).data;

export const createTask = async (formData) => (await api.post("/", formData)).data;

export const updateTask = async (id, formData) => (await api.put(`/${id}`, formData)).data;

export const markTaskAsDone = async (id) => (await api.patch(`/${id}/done`)).data;

export const deleteTask = async (id) => api.delete(`/${id}`);

export const downloadTaskFile = async (id) =>
  (await api.get(`/${id}/file`, { responseType: "blob" })).data;
