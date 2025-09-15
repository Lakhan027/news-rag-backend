// src/app.js
import express from "express";
import { embedText } from "./services/embeddings.js";
import "./config/redis.js";
import { ENV } from "./config/env.js";

import sessionRouter from "./routes/session.js";
import chatRouter from "./routes/chatRoutes.js";
import ingestionRoutes from "./routes/ingestionRoutes.js";

const app = express();
app.use(express.json());

// ✅ Embed route
app.post("/embed", async (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: "Text is required" });
  }

  try {
    const vector = await embedText(text);
    res.json({ vector });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Use your routers
app.use("/session", sessionRouter);
app.use("/chat", chatRouter);


// app.use("/api", historyRoutes);
app.use("/", ingestionRoutes);

export default app;



