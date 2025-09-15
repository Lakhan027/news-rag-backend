import { fetchNewsArticles } from "../services/ingestion.js";
import { embedText } from "../services/embeddings.js";
import { qdrant } from "../config/qdrant.js";

export async function ingestNews(req, res) {
  const articles = await fetchNewsArticles();

  const points = [];
  for (let i = 0; i < articles.length; i++) {
    const vector = await embedText(articles[i]);
    if (vector) points.push({ id: i.toString(), vector, payload: { text: articles[i] } });
  }

  await qdrant.upsert({ collectionName: "news_articles", points });
  res.json({ status: "ok", indexed: points.length });
}
