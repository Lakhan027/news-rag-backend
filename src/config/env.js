import dotenv from "dotenv";
dotenv.config();

export const ENV = {
  PORT: process.env.PORT || 3000,
  REDIS_URL: process.env.REDIS_URL,
  QDRANT_URL: process.env.QDRANT_URL,
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  JINA_API_KEY:process.env.JINA_API_KEY,
};
