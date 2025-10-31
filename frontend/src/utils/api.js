import axios from "axios";

const API_BASE_URL = "http://localhost:8000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const startSession = async (form) => {
  const { data } = await apiClient.post("/session/start", { form });
  return data.data; // full session object
};

export const getSessionMessages = async (sessionId) => {
  const { data } = await apiClient.get(`/session/${sessionId}/messages`);
  return data.data.messages;
};

export const sendChatMessage = async ({ sessionId, message }) => {
  const { data } = await apiClient.post("/session/message", { sessionId, message });
  return data.data; // { answer, sessionId }
};

export const generateReport = async ({ sessionId, messages }) => {
  const { data } = await apiClient.post(`/session/generate-report/${sessionId}`, { messages });
  return data.formattedResponse;
};

export default apiClient;


