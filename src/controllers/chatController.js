import { fetchNewsArticles } from "../services/ingestion.js";
import { embedText } from "../services/embeddings.js";
import { qdrant } from "../config/qdrant.js";

export async function handleChat(req, res) {
  const { message } = req.body;

  // Example: fetch and embed
  const vector = await embedText(message);
  const results = await qdrant.search({ collectionName: "news_articles", vector, limit: 5 });

  res.json({ results });
}
