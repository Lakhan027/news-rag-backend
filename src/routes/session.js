// src/routes/session.js
import express from "express";
const router = express.Router();

// Example route: create session
router.post("/", (req, res) => {
  res.json({ message: "Session created!" });
});

// Example route: get session
router.get("/:id", (req, res) => {
  const { id } = req.params;
  res.json({ message: `Get session with id: ${id}` });
});

export default router;
