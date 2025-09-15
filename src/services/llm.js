// Example wrapper to call Gemini API for RAG
import fetch from "node-fetch";
import { ENV } from "../config/env.js";

export async function callGemini(prompt) {
  const res = await fetch("https://api.gemini.example.com/v1/generate", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${ENV.GEMINI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt }),
  });
  return res.json();
}
