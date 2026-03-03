const express = require("express");
const User = require("../models/User");
const Lesson = require("../models/Lesson");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/lessons", authMiddleware, async (req, res) => {
  try {
    const lessons = await Lesson.find().sort({ order: 1 });
    res.json(lessons);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load lessons" });
  }
});

router.get("/progress", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const recentTests = user.tests.slice(-20);
    res.json({
      bestWpm: user.bestWpm,
      bestAccuracy: user.bestAccuracy,
      streakDays: user.streakDays,
      tests: recentTests,
      achievements: user.achievements
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load progress" });
  }
});

router.post("/test", authMiddleware, async (req, res) => {
  try {
    const { wpm, accuracy, difficulty, lessonId } = req.body;
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const result = { wpm, accuracy, difficulty, lessonId, date: new Date() };
    user.tests.push(result);

    if (wpm > user.bestWpm) user.bestWpm = wpm;
    if (accuracy > user.bestAccuracy) user.bestAccuracy = accuracy;

    const today = new Date();
    const last = user.lastPracticeAt ? new Date(user.lastPracticeAt) : null;
    if (!last) {
      user.streakDays = 1;
    } else {
      const diffDays = Math.floor(
        (today.setHours(0, 0, 0, 0) - last.setHours(0, 0, 0, 0)) / (1000 * 60 * 60 * 24)
      );
      if (diffDays === 1) {
        user.streakDays += 1;
      } else if (diffDays > 1) {
        user.streakDays = 1;
      }
    }
    user.lastPracticeAt = new Date();

    const newAchievements = [];
    if (wpm >= 40 && !user.achievements.find((a) => a.code === "WPM_40")) {
      newAchievements.push({
        code: "WPM_40",
        name: "Speed Sprinter",
        description: "Reach 40 WPM in a test"
      });
    }
    if (wpm >= 60 && !user.achievements.find((a) => a.code === "WPM_60")) {
      newAchievements.push({
        code: "WPM_60",
        name: "Rapid Typer",
        description: "Reach 60 WPM in a test"
      });
    }
    if (accuracy >= 95 && !user.achievements.find((a) => a.code === "ACCURACY_95")) {
      newAchievements.push({
        code: "ACCURACY_95",
        name: "Precision Master",
        description: "Achieve 95% accuracy in a test"
      });
    }
    if (user.streakDays >= 7 && !user.achievements.find((a) => a.code === "STREAK_7")) {
      newAchievements.push({
        code: "STREAK_7",
        name: "Consistency Champ",
        description: "Practice for 7 days in a row"
      });
    }

    user.achievements.push(...newAchievements);

    await user.save();

    res.status(201).json({
      test: result,
      bestWpm: user.bestWpm,
      bestAccuracy: user.bestAccuracy,
      streakDays: user.streakDays,
      newAchievements
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to save test result" });
  }
});

router.get("/leaderboard", authMiddleware, async (req, res) => {
  try {
    const topUsers = await User.find()
      .sort({ bestWpm: -1, bestAccuracy: -1 })
      .limit(20)
      .select("name avatarColor bestWpm bestAccuracy streakDays createdAt");

    res.json(topUsers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load leaderboard" });
  }
});

router.get("/certificate", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const hasMilestone =
      user.bestWpm >= 40 && user.bestAccuracy >= 90 && user.tests.length >= 10;

    if (!hasMilestone) {
      return res.status(400).json({
        message:
          "Keep practicing! You need at least 40 WPM, 90% accuracy, and 10 tests completed to unlock your certificate."
      });
    }

    res.json({
      user: {
        name: user.name,
        bestWpm: user.bestWpm,
        bestAccuracy: user.bestAccuracy
      },
      issuedAt: new Date().toISOString()
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to generate certificate data" });
  }
});

module.exports = router;

