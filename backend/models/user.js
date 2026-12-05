const mongoose = require("mongoose");

const userSchema =
  new mongoose.Schema(
    {
      name: {
        type: String,
        required: true,
      },

      email: {
        type: String,
        required: true,
        unique: true,
      },

      password: {
        type: String,
        required: true,
      },

      role: {
        type: String,
        enum: [
          "Admin",
          "Trainer",
          "Student",
        ],
        default: "Student",
      },
      phone: String,
      college: String,
      bio: String,
      specialization: String,
      experience: String,
      qualification: String,
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "User",
    userSchema
  );