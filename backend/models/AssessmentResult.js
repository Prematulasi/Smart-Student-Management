const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
  studentName: String,
  assessmentId: String,
  assessmentTitle: String,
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