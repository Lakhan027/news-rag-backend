import { JinaEmbeddings } from "@langchain/community/embeddings/jina";
import { ENV } from "../config/env.js";

const jina = new JinaEmbeddings({ apiKey: ENV.JINA_API_KEY });

export async function embedText(text) {
  try {
    return await jina.embedQuery(text);
  } catch (err) {
    console.error("Embedding failed:", err.message);
    return null;
  }
}
