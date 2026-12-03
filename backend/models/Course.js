const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true,
  },

  trainer: {
    type: String,
    required: true,
  },

  description: String,

  videos: [
    {
      title: String,
      videoUrl: String,
      duration: Number,
    },
  ],

  pdfs: [
    {
      title: String,
      pdfUrl: String,
    },
  ],

});

module.exports =
mongoose.model(
  "Course",
  courseSchema
);