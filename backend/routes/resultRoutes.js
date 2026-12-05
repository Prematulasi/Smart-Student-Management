const express = require("express");
const router = express.Router();

const AssessmentResult =
require("../models/AssessmentResult");
const User = require("../models/user");
const { authenticate, requireRole } = require("../middleware/auth");

router.post("/save", authenticate, async (req, res) => {
  try {
    const { assessmentId, assessmentTitle, course, totalQuestions, score } = req.body;
    const total = Number(totalQuestions);
    const marks = Number(score);

    if (
      !assessmentId ||
      !assessmentTitle ||
      !Number.isInteger(total) ||
      total <= 0 ||
      !Number.isFinite(marks) ||
      marks < 0 ||
      marks > total
    ) {
      return res.status(400).json({ message: "Invalid assessment result" });
    }

    const student = await User.findById(req.userId).select("name email");
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const result = await AssessmentResult.create({
      studentId: student._id,
      studentName: student.name,
      studentEmail: student.email,
      assessmentId: String(assessmentId),
      assessmentTitle: String(assessmentTitle),
      course: typeof course === "string" ? course : "",
      totalQuestions: total,
      score: marks,
      percentage: Number(((marks / total) * 100).toFixed(2)),
    });

    res.status(201).json(result);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
});

router.get("/my", authenticate, async (req, res) => {
  try {
    const results = await AssessmentResult.find({ studentId: req.userId }).sort({
      submittedAt: -1,
    });
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/all", authenticate, requireRole("Trainer"), async (req, res) => {
  try {
    const results = await AssessmentResult.find()
      .populate("studentId", "name email role")
      .sort({ submittedAt: -1 });
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;