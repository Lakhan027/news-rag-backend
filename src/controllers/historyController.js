import { getSession, saveSession, deleteSession } from "../services/sessionService.js";

export async function createSession(req, res) {
  const { id, data } = req.body;
  await saveSession(id, data);
  res.json({ status: "ok" });
}

export async function fetchSession(req, res) {
  const { id } = req.params;
  const data = await getSession(id);
  res.json({ data });
}

export async function removeSession(req, res) {
  const { id } = req.params;
  await deleteSession(id);
  res.json({ status: "deleted" });
}
