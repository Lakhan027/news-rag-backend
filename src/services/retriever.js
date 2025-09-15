import { qdrant } from "../config/qdrant.js";

export async function retrieveSimilarVectors(vector, collectionName = "news_articles") {
  const results = await qdrant.search({
    collectionName,
    vector,
    limit: 5,
  });
  return results;
}
