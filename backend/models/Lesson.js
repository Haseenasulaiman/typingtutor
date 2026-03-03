const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    difficulty: { type: String, enum: ["beginner", "intermediate", "advanced"], default: "beginner" },
    content: { type: String, required: true },
    fingerHints: [{ type: String }],
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lesson", lessonSchema);

