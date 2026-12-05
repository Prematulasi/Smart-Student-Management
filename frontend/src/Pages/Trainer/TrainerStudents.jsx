import { useEffect, useState } from "react";
import API from "../../Services/api";

function TrainerStudents() {
  const [progress, setProgress] = useState([]);
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const loadData = () => {
      Promise.all([API.get("/progress/trainer/all"), API.get("/results/all")])
        .then(([progressResponse, resultsResponse]) => {
          if (!active) return;
          setProgress(progressResponse.data);
          setResults(resultsResponse.data);
          setError("");
        })
        .catch((requestError) => {
          if (!active) return;
          setError(
            requestError.response?.data?.message ||
              "Unable to load student records."
          );
        });
    };

    loadData();
    const refreshTimer = window.setInterval(loadData, 30000);
    return () => {
      active = false;
      window.clearInterval(refreshTimer);
    };
  }, []);

  return (
    <div className="trainer-students">
      <h1>Students</h1>
      {error && <p className="lms-form-error" role="alert">{error}</p>}
      <div className="student-table">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Email</th>
              <th>Course</th>
              <th>Progress</th>
              <th>Assessment Marks</th>
            </tr>
          </thead>
          <tbody>
            {progress.map((item) => {
              const studentId = item.studentId?._id;
              const result = results.find(
                (record) =>
                  record.studentId?._id === studentId &&
                  (!record.course || record.course === item.courseTitle)
              );

              return (
                <tr key={item._id}>
                  <td>{item.studentId?.name || "Student"}</td>
                  <td>{item.studentId?.email || "—"}</td>
                  <td>{item.courseTitle}</td>
                  <td>{item.percent}%{item.percent >= 100 ? " · Completed" : ""}</td>
                  <td>
                    {result
                      ? `${result.score}/${result.totalQuestions} (${result.percentage}%)`
                      : "No assessment result"}
                  </td>
                </tr>
              );
            })}
            {!progress.length && !error && (
              <tr><td colSpan="5">Student course activity will appear here.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TrainerStudents;
