// Optional: store chat transcripts in SQL
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function saveChat(userId, message) {
  return prisma.chat.create({
    data: { userId, message },
  });
}

export async function getChats(userId) {
  return prisma.chat.findMany({ where: { userId } });
}
