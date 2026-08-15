import { Router } from "express";
import Experience from "../models/Experience.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const items = await Experience.find().sort({ order: 1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Could not load experience." });
  }
});

router.post("/", async (req, res) => {
  try {
    const item = await Experience.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: "Could not create entry.", details: err.message });
  }
});

export default router;
