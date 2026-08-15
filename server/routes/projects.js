import { Router } from "express";
import Project from "../models/Project.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const items = await Project.find().sort({ order: 1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Could not load projects." });
  }
});

router.post("/", async (req, res) => {
  try {
    const item = await Project.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: "Could not create project.", details: err.message });
  }
});

export default router;
