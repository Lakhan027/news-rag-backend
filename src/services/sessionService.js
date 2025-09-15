import { redis } from "../config/redis.js";

export async function saveSession(id, data) {
  await redis.set(`session:${id}`, JSON.stringify(data), "EX", 3600);
}

export async function getSession(id) {
  const data = await redis.get(`session:${id}`);
  return data ? JSON.parse(data) : null;
}

export async function deleteSession(id) {
  await redis.del(`session:${id}`);
}
