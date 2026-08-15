import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    stack: [{ type: String }],
    liveUrl: { type: String, default: "" },
    repoUrl: { type: String, default: "" },
    highlight: { type: String, default: "" },  // e.g. "100k+ installs"
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
