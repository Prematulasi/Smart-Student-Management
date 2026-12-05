const router = require("express").Router();
const CourseProgress = require("../models/courseProgress");
const { authenticate, requireRole } = require("../middleware/auth");

router.get("/me", authenticate, async (req, res) => {
  try {
    const progress = await CourseProgress.find({ studentId: req.userId }).sort({
      updatedAt: -1,
    });
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put("/me", authenticate, async (req, res) => {
  try {
    const { courseId, courseTitle, trainerName, percent, completedAt } = req.body;
    const numericPercent = Number(percent);

    if (
      !courseId ||
      !courseTitle ||
      !Number.isFinite(numericPercent) ||
      numericPercent < 0 ||
      numericPercent > 100
    ) {
      return res.status(400).json({ message: "Invalid course progress" });
    }

    const existing = await CourseProgress.findOne({
      studentId: req.userId,
      courseId: String(courseId),
    });
    const nextPercent = Math.max(existing?.percent || 0, numericPercent);
    const nextCompletedAt =
      nextPercent >= 100
        ? existing?.completedAt || completedAt || new Date()
        : null;

    const progress = await CourseProgress.findOneAndUpdate(
      { studentId: req.userId, courseId: String(courseId) },
      {
        $set: {
          courseTitle: String(courseTitle),
          trainerName: typeof trainerName === "string" ? trainerName : "",
          percent: nextPercent,
          completedAt: nextCompletedAt,
        },
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get(
  "/trainer/all",
  authenticate,
  requireRole("Trainer"),
  async (req, res) => {
    try {
      const progress = await CourseProgress.find()
        .populate("studentId", "name email role")
        .sort({ updatedAt: -1 });
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

module.exports = router;