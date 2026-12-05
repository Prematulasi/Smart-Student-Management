const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  studentEmail: {
    type: String,
    required: true,
  },
  studentName: String,
  assessmentId: String,
  assessmentTitle: String,
  course: String,
  totalQuestions: Number,
  score: Number,
  percentage: Number,
  submittedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model(
  "AssessmentResult",
  resultSchema
);