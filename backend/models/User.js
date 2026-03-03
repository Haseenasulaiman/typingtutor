const mongoose = require("mongoose");

const achievementSchema = new mongoose.Schema(
  {
    code: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    achievedAt: { type: Date, default: Date.now }
  },
  { _id: false }
);

const testResultSchema = new mongoose.Schema(
  {
    wpm: { type: Number, required: true },
    accuracy: { type: Number, required: true },
    difficulty: { type: String, enum: ["beginner", "intermediate", "advanced"], default: "beginner" },
    lessonId: { type: mongoose.Schema.Types.ObjectId, ref: "Lesson" },
    date: { type: Date, default: Date.now }
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    avatarColor: { type: String, default: "#4f46e5" },
    tests: [testResultSchema],
    achievements: [achievementSchema],
    bestWpm: { type: Number, default: 0 },
    bestAccuracy: { type: Number, default: 0 },
    streakDays: { type: Number, default: 0 },
    lastPracticeAt: { type: Date }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);

