import { useEffect, useState } from "react";
import axios from "axios";

function Assessments() {

const [assessments,
setAssessments] =
useState([]);

const [selectedAssessment,
setSelectedAssessment] =
useState(null);

const [answers,
setAnswers] =
useState({});

const [submitted,
setSubmitted] =
useState(false);

const [score,
setScore] =
useState(null);

const [completedAssessments,
setCompletedAssessments] =
useState([]);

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

const handleAnswerChange =
(questionIndex, option) => {

setAnswers({
  ...answers,
  [questionIndex]:
  option,
});

};

const handleSubmit = async () => {

  let totalScore = 0;

  selectedAssessment.questions.forEach(
    (question, index) => {

      if (
        answers[index] ===
        question.correctAnswer
      ) {
        totalScore++;
      }

    }
  );

  const percentage =
    (
      totalScore /
      selectedAssessment.questions.length
    ) * 100;

  try {

    await axios.post(
      "https://smart-student-management-1-ezp9.onrender.com/api/results/save",
      {
        studentName: "Student",
        assessmentId:
          selectedAssessment._id,
        assessmentTitle:
          selectedAssessment.title,
        totalQuestions:
          selectedAssessment.questions.length,
        score: totalScore,
        percentage:
          percentage.toFixed(2),
      }
    );

  } catch (error) {

    console.log(error);

  }
 setCompletedAssessments([
  ...completedAssessments,
  selectedAssessment._id,
]);
  setScore(totalScore);
  setSubmitted(true);



  // Assessment attempt count update
  await axios.put(
    `https://smart-student-management-1-ezp9.onrender.com/api/assessments/attempt/${selectedAssessment._id}`
  );

  setScore(totalScore);

alert(
`Assessment Submitted Successfully!\nScore: ${totalScore}/${selectedAssessment.questions.length}`
);

setSubmitted(true);
};

return (


<div className="student-assessment-page">

  <h1>
    Student Assessments
  </h1>
  <br />
  {!selectedAssessment && (

    <div className="assessment-grid">

      {assessments.map(
        (
          assessment
        ) => (

        <div
          key={
            assessment._id
          }
          className="assessment-card"
        >

          <h3>
            {
              assessment.title
            }
          </h3>

          <p>
            Course:
            {
              assessment.course
            }
          </p>
         <p>
        Total Marks :
         {
             assessment.questions.length
         }
        </p>
          <p>
            Questions:
            {
              assessment.questions.length
            }
          </p>

         {completedAssessments.includes(
  assessment._id
) ? (

  <button
    className="submitted-btn"
    disabled
  >
    Submitted
  </button>

) : (

  <button
    className="start-btn"
    onClick={() => {

      setSelectedAssessment(
        assessment
      );

      setSubmitted(
        false
      );

      setAnswers(
        {}
      );

    }}
  >
    Start Assessment
  </button>

)}

        </div>

      ))}

    </div>

  )}

  {selectedAssessment &&
    !submitted && (

    <div className="assessment-container">

      <h2>
        {
          selectedAssessment.title
        }
      </h2>
      
   
      <h4>
        {
          selectedAssessment.course
        }
      </h4>
       <h4>
          Total Marks :
          {
            selectedAssessment
              .questions.length
          }
        </h4>

      {selectedAssessment.questions.map(
        (
          question,
          qIndex
        ) => (

        <div
          key={qIndex}
          className="question-card"
        >

          <h3>
            Q{qIndex + 1}.
            {
              question.question
            }
          </h3>

          {question.options.map(
            (
              option,
              oIndex
            ) => (

            <label
              key={oIndex}
              className="option"
            >

              <input
                type="radio"
                name={`question-${qIndex}`}
                value={option}
                onChange={() =>
                  handleAnswerChange(
                    qIndex,
                    option
                  )
                }
              />

              {option}

            </label>

          ))}

        </div>

      ))}

      <button
        className="submit-btn"
        onClick={
          handleSubmit
        }
      >
        Submit Assessment
      </button>

    </div>

  )}

 {submitted && (

<div className="result-card">

  <h2>
    Assessment Result
  </h2>

  <p>
    Marks Obtained:
    {score}/
    {
      selectedAssessment
      ?.questions.length
    }
  </p>

  <p>
    Percentage:
    {(
      (
        score /
        selectedAssessment
          ?.questions.length
      ) * 100
    ).toFixed(2)}
    %
  </p>

  <button
    className="back-btn"
    onClick={() => {

      setSelectedAssessment(
        null
      );

      setSubmitted(
        false
      );

      setAnswers(
        {}
      );

      setScore(
        null
      );

    }}
  >
    Back
  </button>

</div>

)}
</div>


);

}

export default Assessments;
