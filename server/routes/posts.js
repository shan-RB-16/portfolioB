import { Router } from "express";
import Post from "../models/Post.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const items = await Post.find().sort({ order: 1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Could not load posts." });
  }
});

router.post("/", async (req, res) => {
  try {
    const item = await Post.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: "Could not create post.", details: err.message });
  }
});

export default router;
