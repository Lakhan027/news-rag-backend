// src/config/vectorDb.js
import { QdrantClient } from "@qdrant/js-client-rest";

// Create a Qdrant client
export const qdrant = new QdrantClient({
  url: process.env.QDRANT_URL || "http://localhost:6333", // your Qdrant URL
  checkCompatibility: false, // skip version check
});
