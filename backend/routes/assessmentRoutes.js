const express = require("express");
const router = express.Router();

const Assessment =
require("../models/Assessment");

router.post("/create",
async (req,res)=>{

  try{

    const assessment =
    await Assessment.create(
      req.body
    );

    res.status(201).json(
      assessment
    );

  }catch(error){

    res.status(500).json({
      message:error.message
    });

  }

});

router.get("/all",
async(req,res)=>{

  const assessments =
  await Assessment.find();

  res.json(
    assessments
  );

});
router.put(
  "/attempt/:id",
  async (req, res) => {

    try {

      const assessment =
      await Assessment.findByIdAndUpdate(
        req.params.id,
        {
          $inc: {
            attemptedStudents: 1,
          },
        },
        { new: true }
      );

      res.json(assessment);

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  }
);

module.exports = router;