import { useState, useEffect } from "react";
import axios from "axios";

function TrainerAssessments() {

const [showForm, setShowForm] =
useState(false);

const [assessments,
setAssessments] =
useState([]);

const [selectedAssessment,
setSelectedAssessment] =
useState(null);

const [assessmentData,
setAssessmentData] =
useState({

  title: "",

  course: "",
  Marks : "",
  questions: [
    {
      question: "",
      options: ["", "", "", ""],
      correctAnswer: "",
    },
  ],

});


useEffect(() => {
fetchAssessments();
}, []);

const fetchAssessments =
async () => {

  try {

    const res =
      await axios.get(
        "https://smart-student-management-1-ezp9.onrender.com/api/assessments/all"
      );

    setAssessments(
      res.data
    );

  } catch (error) {

    console.log(error);

  }

};


const handleBasicChange =
(e) => {


  setAssessmentData({
    ...assessmentData,
    [e.target.name]:
      e.target.value,
  });

};

const handleQuestionChange =
(index, value) => {

  const updatedQuestions =
    [...assessmentData.questions];

  updatedQuestions[index]
    .question = value;

  setAssessmentData({
    ...assessmentData,
    questions:
      updatedQuestions,
  });

};


const handleOptionChange =
(
qIndex,
oIndex,
value
) => {


  const updatedQuestions =
    [...assessmentData.questions];

  updatedQuestions[qIndex]
    .options[oIndex] =
    value;

  setAssessmentData({
    ...assessmentData,
    questions:
      updatedQuestions,
  });

};

const handleCorrectAnswer =
(index, value) => {


  const updatedQuestions =
    [...assessmentData.questions];

  updatedQuestions[index]
    .correctAnswer =
    value;

  setAssessmentData({
    ...assessmentData,
    questions:
      updatedQuestions,
  });

};


const addQuestion = () => {


setAssessmentData({

  ...assessmentData,

  questions: [

    ...assessmentData.questions,

    {
      question: "",
      options: [
        "",
        "",
        "",
        "",
      ],
      correctAnswer: "",
    },

  ],

});


};

const handleSubmit =
async (e) => {


  e.preventDefault();

  try {

    await axios.post(
      "https://smart-student-management-1-ezp9.onrender.com/api/assessments/create",
      assessmentData
    );

    alert(
      "Assessment Saved Successfully"
    );

    fetchAssessments();

    setAssessmentData({

      title: "",

      course: "",

      Marks: "",

      questions: [
        {
          question: "",
          options: [
            "",
            "",
            "",
            "",
          ],
          correctAnswer:
            "",
        },
      ],

    });

    setShowForm(false);

  } catch (error) {

    console.log(error);

    alert(
      "Failed To Save Assessment"
    );

  }

};


return (


<div className="assessment-container">

  <div className="assessment-header">

    <h1>
      Assessments
    </h1>

    <button
      className="create-btn"
      onClick={() =>
        setShowForm(
          !showForm
        )
      }
    >
      {
        showForm
          ? "Close Form"
          : "Create Assessment"
      }
    </button>

  </div>

  {showForm && (

    <div className="create-assessment-card">

      <h2>
        Create Assessment
      </h2>

      <form
        onSubmit={
          handleSubmit
        }
      >

        <input
          type="text"
          name="title"
          placeholder="Assessment Title"
          value={
            assessmentData.title
          }
          onChange={
            handleBasicChange
          }
          required
        />

        <input
          type="text"
          name="course"
          placeholder="Course Name"
          value={
            assessmentData.course
          }
          onChange={
            handleBasicChange
          }
          required
        />
         <input
          type="number"
          name="marks"
          placeholder="Marks"
          value={
            assessmentData.marks
          }
          onChange={
            handleBasicChange
          }
          required
        />

        {assessmentData.questions.map(
          (
            question,
            qIndex
          ) => (

          <div
            key={qIndex}
            className="question-box"
          >

            <h3>
              Question {qIndex + 1}
            </h3>

            <input
              type="text"
              placeholder="Question"
              value={
                question.question
              }
              onChange={(e) =>
                handleQuestionChange(
                  qIndex,
                  e.target.value
                )
              }
            />

            {question.options.map(
              (
                option,
                oIndex
              ) => (

              <input
                key={oIndex}
                type="text"
                placeholder={`Option ${oIndex + 1}`}
                value={option}
                onChange={(e) =>
                  handleOptionChange(
                    qIndex,
                    oIndex,
                    e.target.value
                  )
                }
              />

            ))}

            <input
              type="text"
              placeholder="Correct Answer"
              value={
                question.correctAnswer
              }
              onChange={(e) =>
                handleCorrectAnswer(
                  qIndex,
                  e.target.value
                )
              }
            />

          </div>

        ))}

        <button
          type="button"
          onClick={
            addQuestion
          }
        >
          Add Question
        </button>

        <button
          type="submit"
        >
          Save Assessment
        </button>

      </form>

    </div>

  )}

  <div className="assessment-grid">

    {assessments.map(
      (assessment) => (

      <div
        className="assessment-card"
        key={assessment._id}
      >

        <h3>
          {assessment.title}
        </h3>

        <p>
          Course:
          {assessment.course}
        </p>

        <p>
          Questions:
          {
            assessment.questions?.length
          }
        </p>

        <p>
          Students Attempted:
          {
            assessment.attemptedStudents || 0
          }
        </p>

        <button
          className="view-btn"
          onClick={() =>
            setSelectedAssessment(
              assessment
            )
          }
        >
          View Details
        </button>

      </div>

    ))}

  </div>

  {selectedAssessment && (

    <div className="details-card">

      <h2>
        Assessment Details
      </h2>

      <h3>
        {
          selectedAssessment.title
        }
      </h3>

      <p>
        Course:
        {
          selectedAssessment.course
        }
      </p>

      <p>
        Questions:
        {
          selectedAssessment.questions?.length
        }
      </p>

      <p>
        Students Attempted:
        {
          selectedAssessment.attemptedStudents || 0
        }
      </p>

      <button
        onClick={() =>
          setSelectedAssessment(
            null
          )
        }
      >
        Close
      </button>

    </div>

  )}

</div>


);

}

export default TrainerAssessments;
