import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema(
  {
    company: { type: String, required: true },
    companyUrl: { type: String, default: "" },
    role: { type: String, required: true },
    range: { type: String, required: true },      // e.g. "2024 — Present"
    bullets: [{ type: String }],
    stack: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Experience", experienceSchema);
