const mongoose = require("mongoose");

const assessmentSchema = new mongoose.Schema({
  title: String,
  course: String,

  questions: [
    {
      question: String,
      options: [String],
      correctAnswer: String,
    },
  ],

  attemptedStudents: {
    type: Number,
    default: 0,
  },

});

module.exports = mongoose.model(
  "Assessment",
  assessmentSchema
);