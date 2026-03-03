const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");
const Lesson = require("./models/Lesson");

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/typing_tutor";

async function seed() {
  try {
    await mongoose.connect(MONGO_URI, { dbName: "typing_tutor" });
    console.log("Connected to MongoDB for seeding");

    await User.deleteMany({});
    await Lesson.deleteMany({});

    const lessons = await Lesson.insertMany([
      {
        title: "Home Row Basics",
        description: "Learn the core home row keys for both hands.",
        difficulty: "beginner",
        content: "asdf jkl; asdf jkl; fj fj fj dk dk dk sl sl sl aaaa ssss dddd ffff jjjj kkkk l;;;",
        fingerHints: [
          "Left pinky: A",
          "Left ring: S",
          "Left middle: D",
          "Left index: F",
          "Right index: J",
          "Right middle: K",
          "Right ring: L",
          "Right pinky: ;"
        ],
        order: 1
      },
      {
        title: "Top Row Expansion",
        description: "Add the top row keys to your muscle memory.",
        difficulty: "beginner",
        content: "qwer uiop qwer uiop qw qw qw er er er ty ty ty",
        fingerHints: [
          "Left hand: Q W E R",
          "Right hand: U I O P"
        ],
        order: 2
      },
      {
        title: "Bottom Row Mastery",
        description: "Strengthen your control of the bottom row keys.",
        difficulty: "intermediate",
        content: "zxcv m,./ zxcv m,./ zx zx zx cv cv cv mn mn mn",
        fingerHints: [
          "Left hand: Z X C V",
          "Right hand: M , . /"
        ],
        order: 3
      }
    ]);

    const demoUser = await User.create({
      name: "Demo Learner",
      email: "demo@typetutor.test",
      passwordHash: "$2a$10$123456789012345678901uQYh0FfakehashOnlyForDemo",
      avatarColor: "#ec4899",
      tests: [
        { wpm: 25, accuracy: 88, difficulty: "beginner", lessonId: lessons[0]._id },
        { wpm: 32, accuracy: 90, difficulty: "beginner", lessonId: lessons[0]._id },
        { wpm: 40, accuracy: 93, difficulty: "intermediate", lessonId: lessons[1]._id }
      ],
      bestWpm: 40,
      bestAccuracy: 93,
      streakDays: 3,
      achievements: [
        {
          code: "FIRST_STEPS",
          name: "First Steps",
          description: "Completed your very first typing test."
        }
      ]
    });

    console.log("Seeded lessons:", lessons.length);
    console.log("Seeded demo user:", demoUser.email);
  } catch (err) {
    console.error("Seeding error:", err);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  }
}

seed();

