import axios from "axios";

export const api = axios.create({
  baseURL: "/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export async function signup(data: any) {
  return (await api.post("/auth/signup", data)).data;
}

export async function login(data: any) {
  return (await api.post("/auth/login", data)).data;
}

export async function sendMessage(text: string, sessionId?: number) {
  return (await api.post("/chat/", { text, session_id: sessionId || null }))
    .data;
}

export async function getSessions() {
  return (await api.get("/chat/sessions")).data;
}

export async function getSessionMessages(id: number) {
  return (await api.get(`/chat/session/${id}`)).data;
}

export async function analyzeText(text: string) {
  try {
    const res = await api.post("/analytics/analyze", { text });
    return res.data;
  } catch (err) {
    console.error("Analyzer error:", err);
    return null;
  }
}
