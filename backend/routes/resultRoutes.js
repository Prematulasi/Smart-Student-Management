const express = require("express");
const router = express.Router();

const AssessmentResult =
require("../models/AssessmentResult");

router.post("/save", async (req, res) => {
  try {

    const result =
    await AssessmentResult.create(req.body);

    res.status(201).json(result);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
});

router.get("/all", async (req, res) => {
  try {

    const results =
    await AssessmentResult.find();

    res.json(results);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
});

module.exports = router;