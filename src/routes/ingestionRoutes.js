import express from "express";
import { ingestNews } from "../controllers/ingestionController.js";

const ingestionRoutes = express.Router();
ingestionRoutes.post("/ingest", ingestNews);
export default ingestionRoutes;
    