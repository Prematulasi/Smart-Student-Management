const Assessment =
require("../models/Assessment");

const createAssessment =
async (req, res) => {

  try {

    const assessment =
      await Assessment.create(
        req.body
      );

    res.status(201).json(
      assessment
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

const getAssessments =
async (req, res) => {

  try {

    const assessments =
      await Assessment.find();

    res.status(200).json(
      assessments
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

module.exports = {
  createAssessment,
  getAssessments,
};