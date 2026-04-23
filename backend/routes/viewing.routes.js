import express from "express";
import { createViewingSlots } from "../controllers/viewing.controller.js";

const router = express.Router();

router.post("/ai-schedule", createViewingSlots);

export default router;