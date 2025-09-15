import express from "express";
import { createSession, fetchSession, removeSession } from "../controllers/historyController.js";

const router = express.Router();
router.post("/session", createSession);
router.get("/session/:id", fetchSession);
router.delete("/session/:id", removeSession);

export default router;
