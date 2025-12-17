// backend/node-service/index.js
import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const FASTAPI_BASE = "http://127.0.0.1:5000";

// Health check route
app.get("/health", (req, res) => {
  res.json({ status: "Node service is running 🚀" });
});

// ---------- Emotion Analyzer ----------
app.post("/analyze", async (req, res) => {
  try {
    const response = await fetch(`${FASTAPI_BASE}/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Error calling FastAPI /analyze:", err);
    res.status(500).json({ error: "FastAPI service unavailable" });
  }
});

// ---------- Chatbot ----------
app.post("/chat", async (req, res) => {
  try {
    const response = await fetch(`${FASTAPI_BASE}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Error calling FastAPI /chat:", err);
    res.status(500).json({ error: "FastAPI service unavailable" });
  }
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`Node service running on http://127.0.0.1:${PORT}`)
);
