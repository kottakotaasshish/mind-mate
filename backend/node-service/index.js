import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

// allow all origins for now (fine for dev)
app.use(cors());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`node-service listening on http://127.0.0.1:${PORT}`);
});
