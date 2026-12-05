import { useEffect, useState } from "react";
import API from "../Services/api";

function Assessments() {
  const [assessments, setAssessments] = useState([]);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const [completedAssessments, setCompletedAssessments] = useState([]);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    Promise.all([API.get("/assessments/all"), API.get("/results/my")])
      .then(([assessmentsResponse, resultsResponse]) => {
        setAssessments(assessmentsResponse.data);
        setCompletedAssessments(
          resultsResponse.data.map((result) => String(result.assessmentId))
        );
      })
      .catch((requestError) => {
        setError(
          requestError.response?.data?.message ||
            "Unable to load assessments. Please try again."
        );
      });
  }, []);

  const handleAnswerChange = (questionIndex, option) => {
    setAnswers((current) => ({ ...current, [questionIndex]: option }));
  };

  const handleSubmit = async () => {
    if (!selectedAssessment || submitting) return;

    const totalQuestions = selectedAssessment.questions.length;
    const totalScore = selectedAssessment.questions.reduce(
      (total, question, index) =>
        total + (answers[index] === question.correctAnswer ? 1 : 0),
      0
    );

    setSubmitting(true);
    setError("");

    try {
      await API.post("/results/save", {
        assessmentId: selectedAssessment._id,
        assessmentTitle: selectedAssessment.title,
        course: selectedAssessment.course,
        totalQuestions,
        score: totalScore,
      });

      setCompletedAssessments((current) => [
        ...new Set([...current, String(selectedAssessment._id)]),
      ]);
      setScore(totalScore);
      setSubmitted(true);

      try {
        await API.put(`/assessments/attempt/${selectedAssessment._id}`);
      } catch {
        setError("Your result was saved, but the assessment attempt count did not update.");
      }
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to save your result. Check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="student-assessment-page">
      <h1>Student Assessments</h1>
      <br />
      {error && <p className="lms-form-error" role="alert">{error}</p>}

      {!selectedAssessment && (
        <div className="assessment-grid">
          {assessments.map((assessment) => (
            <div key={assessment._id} className="assessment-card">
              <h3>{assessment.title}</h3>
              <p>Course: {assessment.course}</p>
              <p>Total Marks: {assessment.questions.length}</p>
              <p>Questions: {assessment.questions.length}</p>
              {completedAssessments.includes(String(assessment._id)) ? (
                <button className="submitted-btn" disabled>Submitted</button>
              ) : (
                <button
                  className="start-btn"
                  onClick={() => {
                    setSelectedAssessment(assessment);
                    setSubmitted(false);
                    setAnswers({});
                    setError("");
                  }}
                >
                  Start Assessment
                </button>
              )}
            </div>
          ))}
          {!assessments.length && !error && <p>No assessments available.</p>}
        </div>
      )}

      {selectedAssessment && !submitted && (
        <div className="assessment-container">
          <h2>{selectedAssessment.title}</h2>
          <h4>{selectedAssessment.course}</h4>
          <h4>Total Marks: {selectedAssessment.questions.length}</h4>

          {selectedAssessment.questions.map((question, questionIndex) => (
            <div key={question._id || questionIndex} className="question-card">
              <h3>Q{questionIndex + 1}. {question.question}</h3>
              {question.options.map((option, optionIndex) => (
                <label key={optionIndex} className="option">
                  <input
                    type="radio"
                    name={`question-${questionIndex}`}
                    value={option}
                    checked={answers[questionIndex] === option}
                    onChange={() => handleAnswerChange(questionIndex, option)}
                  />
                  {option}
                </label>
              ))}
            </div>
          ))}

          <button className="submit-btn" onClick={handleSubmit} disabled={submitting}>
            {submitting ? "Saving result..." : "Submit Assessment"}
          </button>
        </div>
      )}

      {submitted && (
        <div className="result-card">
          <h2>Assessment Result</h2>
          <p>Marks Obtained: {score}/{selectedAssessment.questions.length}</p>
          <p>
            Percentage: {((score / selectedAssessment.questions.length) * 100).toFixed(2)}%
          </p>
          <button
            className="back-btn"
            onClick={() => {
              setSelectedAssessment(null);
              setSubmitted(false);
              setAnswers({});
              setScore(null);
              setError("");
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
