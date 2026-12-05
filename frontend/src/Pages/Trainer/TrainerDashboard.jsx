import { useEffect, useMemo, useState } from "react";
import {
  FaUsers,
  FaBook,
  FaClipboardList,
  FaChartBar,
  FaCircleCheck,
  FaArrowTrendUp,
} from "react-icons/fa6";
import API from "../../Services/api";
import { getProfile } from "../../utils/storage";

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
};

function TrainerDashboard() {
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
              "Unable to load student progress and assessment results."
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

  const studentCount = useMemo(() => {
    const ids = new Set();
    progress.forEach((item) => item.studentId?._id && ids.add(item.studentId._id));
    results.forEach((item) => item.studentId?._id && ids.add(item.studentId._id));
    return ids.size;
  }, [progress, results]);
  const courseCount = new Set(progress.map((item) => item.courseTitle)).size;
  const completedCount = progress.filter((item) => item.percent >= 100).length;
  const averageScore = results.length
    ? Math.round(
        results.reduce((sum, item) => sum + Number(item.percentage || 0), 0) /
          results.length
      )
    : 0;
  const firstName = getProfile().fullName.split(" ")[0];

  return (
    <main className="trainer-dashboard">
      <section className="trainer-dashboard-intro">
        <div>
          <span className="trainer-dashboard-eyebrow">OVERVIEW</span>
          <h1>Welcome back, {firstName}</h1>
          <p>Monitor student learning progress and assessment outcomes.</p>
        </div>
        <span className="trainer-sync-status">
          <span /> Updates every 30 seconds
        </span>
      </section>

      {error && <p className="trainer-dashboard-error" role="alert">{error}</p>}

      <section className="trainer-metrics" aria-label="Training overview">
        <article className="trainer-metric-card">
          <span className="trainer-metric-icon trainer-metric-blue"><FaUsers /></span>
          <div><p>Active students</p><strong>{studentCount}</strong></div>
        </article>
        <article className="trainer-metric-card">
          <span className="trainer-metric-icon trainer-metric-violet"><FaBook /></span>
          <div><p>Courses with progress</p><strong>{courseCount}</strong></div>
        </article>
        <article className="trainer-metric-card">
          <span className="trainer-metric-icon trainer-metric-green"><FaCircleCheck /></span>
          <div><p>Course completions</p><strong>{completedCount}</strong></div>
        </article>
        <article className="trainer-metric-card">
          <span className="trainer-metric-icon trainer-metric-amber"><FaClipboardList /></span>
          <div><p>Assessment submissions</p><strong>{results.length}</strong></div>
        </article>
        <article className="trainer-metric-card">
          <span className="trainer-metric-icon trainer-metric-cyan"><FaChartBar /></span>
          <div><p>Average assessment score</p><strong>{averageScore}%</strong></div>
        </article>
      </section>

      <section className="trainer-live-section">
        <div className="trainer-section-heading">
          <div>
            <h2>Student course progress</h2>
            <p>Latest learning activity across your students</p>
          </div>
          <span className="trainer-section-count">{progress.length} records</span>
        </div>

        {!progress.length ? (
          <div className="trainer-dashboard-empty">
            <FaBook />
            <p>Student course activity will appear here.</p>
          </div>
        ) : (
          <div className="trainer-progress-list">
            {progress.map((item) => {
              const percent = Math.max(0, Math.min(Number(item.percent) || 0, 100));
              return (
                <article className="trainer-progress-item" key={item._id}>
                  <div className="trainer-progress-info">
                    <span className="trainer-student-avatar">
                      {(item.studentId?.name || "S").charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <strong>{item.studentId?.name || "Student"}</strong>
                      <span>{item.courseTitle}</span>
                    </div>
                  </div>
                  <div className="trainer-progress-detail">
                    <div className="trainer-progress-track">
                      <span style={{ width: `${percent}%` }} />
                    </div>
                    <strong>{percent}%</strong>
                    {percent >= 100 && <span className="trainer-complete">Completed</span>}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="trainer-live-section trainer-results-section">
        <div className="trainer-section-heading">
          <div>
            <h2>Assessment results</h2>
            <p>Marks submitted by students</p>
          </div>
          <span className="trainer-section-count">
            <FaArrowTrendUp /> {results.length} submissions
          </span>
        </div>

        {!results.length ? (
          <div className="trainer-dashboard-empty">
            <FaClipboardList />
            <p>Submitted assessment marks will appear here.</p>
          </div>
        ) : (
          <div className="trainer-results-table-wrap">
            <table className="trainer-results-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Assessment</th>
                  <th>Course</th>
                  <th>Marks</th>
                  <th>Score</th>
                  <th>Submitted</th>
                </tr>
              </thead>
              <tbody>
                {results.map((result) => (
                  <tr key={result._id}>
                    <td>
                      <strong>{result.studentName || result.studentId?.name || "Student"}</strong>
                      {result.studentEmail && <small>{result.studentEmail}</small>}
                    </td>
                    <td>{result.assessmentTitle || "Assessment"}</td>
                    <td>{result.course || "—"}</td>
                    <td className="trainer-result-marks">
                      {result.score}/{result.totalQuestions}
                    </td>
                    <td>
                      <span className="trainer-result-score">
                        {Number(result.percentage || 0)}%
                      </span>
                    </td>
                    <td>{formatDate(result.submittedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default TrainerDashboard;
