const mongoose = require("mongoose");

const courseProgressSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    courseId: {
      type: String,
      required: true,
    },
    courseTitle: {
      type: String,
      required: true,
    },
    trainerName: String,
    percent: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    completedAt: Date,
  },
  { timestamps: true }
);

courseProgressSchema.index({ studentId: 1, courseId: 1 }, { unique: true });

module.exports = mongoose.model("CourseProgress", courseProgressSchema);