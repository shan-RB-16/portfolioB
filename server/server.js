import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import experienceRoutes from "./routes/experience.js";
import projectRoutes from "./routes/projects.js";
import postRoutes from "./routes/posts.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/darshan-folio-v2";

app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "darshan-folio-v2-api" });
});

app.use("/api/experience", experienceRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/posts", postRoutes);

app.use("/api", (req, res) => {
  res.status(404).json({ error: "Route not found." });
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
