
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const resultRoutes = require("./routes/resultRoutes");
const connectDB = require("./config/db");
const assessmentRoutes = require("./routes/assessmentRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Smart Student Management Backend is Running!");
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/jobs", require("./routes/jobRoutes"));
app.use("/api/assessments", assessmentRoutes);
app.use("/api/results", resultRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server Running on Port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
