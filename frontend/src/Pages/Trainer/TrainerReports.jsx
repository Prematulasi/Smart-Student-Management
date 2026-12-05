import { useCallback, useEffect, useMemo, useState } from "react";
import {
  FaUsers,
  FaBookOpen,
  FaCircleCheck,
  FaClipboardList,
  FaChartLine,
  FaRotateRight,
} from "react-icons/fa6";
import API from "../../Services/api";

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

const getReportData = () =>
  Promise.all([
    API.get("/progress/trainer/all"),
    API.get("/results/all"),
  ]);

function TrainerReports() {
  const [progress, setProgress] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReports = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [progressResponse, resultsResponse] = await getReportData();
      setProgress(progressResponse.data);
      setResults(resultsResponse.data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to load trainer reports."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getReportData()
      .then(([progressResponse, resultsResponse]) => {
        if (!active) return;
        setProgress(progressResponse.data);
        setResults(resultsResponse.data);
        setError("");
      })
      .catch((requestError) => {
        if (active) {
          setError(
            requestError.response?.data?.message ||
              "Unable to load trainer reports."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const learnerCount = useMemo(() => {
    const learners = new Set();
    progress.forEach((item) => item.studentId?._id && learners.add(item.studentId._id));
    results.forEach((item) => item.studentId?._id && learners.add(item.studentId._id));
    return learners.size;
  }, [progress, results]);

  const completedCount = progress.filter((item) => item.percent >= 100).length;
  const averageProgress = progress.length
    ? Math.round(
        progress.reduce((sum, item) => sum + Number(item.percent || 0), 0) /
          progress.length
      )
    : 0;
  const averageScore = results.length
    ? Math.round(
        results.reduce((sum, item) => sum + Number(item.percentage || 0), 0) /
          results.length
      )
    : 0;

  const courseStats = useMemo(() => {
    const courses = new Map();
    progress.forEach((item) => {
      const title = item.courseTitle || "Untitled course";
      const course = courses.get(title) || {
        title,
        learners: 0,
        completions: 0,
        progressTotal: 0,
      };
      course.learners += 1;
      course.completions += item.percent >= 100 ? 1 : 0;
      course.progressTotal += Number(item.percent || 0);
      courses.set(title, course);
    });

    return [...courses.values()]
      .map((course) => ({
        ...course,
        average: Math.round(course.progressTotal / course.learners),
      }))
      .sort((a, b) => b.learners - a.learners);
  }, [progress]);

  const trend = useMemo(
    () =>
      [...results]
        .sort(
          (a, b) =>
            new Date(a.submittedAt || 0) - new Date(b.submittedAt || 0)
        )
        .slice(-8),
    [results]
  );

  return (
    <main className="trainer-reports-page">
      <header className="trainer-reports-header">
        <div>
          <span className="trainer-reports-eyebrow">TRAINING ANALYTICS</span>
          <h1>Performance Reports</h1>
          <p>Track learner progress, course completions, and assessment results.</p>
        </div>
        <button
          className="trainer-reports-refresh"
          type="button"
          onClick={fetchReports}
          disabled={loading}
        >
          <FaRotateRight className={loading ? "trainer-reports-spinning" : ""} />
          {loading ? "Updating" : "Refresh"}
        </button>
      </header>

      {error && (
        <div className="trainer-reports-error" role="alert">
          <span>{error}</span>
          <button type="button" onClick={fetchReports}>Try again</button>
        </div>
      )}

      <section className="trainer-reports-metrics" aria-label="Training summary">
        <article className="trainer-reports-metric">
          <span className="trainer-reports-icon trainer-report-blue"><FaUsers /></span>
          <div><p>Active learners</p><strong>{learnerCount}</strong></div>
        </article>
        <article className="trainer-reports-metric">
          <span className="trainer-reports-icon trainer-report-green"><FaCircleCheck /></span>
          <div><p>Course completions</p><strong>{completedCount}</strong></div>
        </article>
        <article className="trainer-reports-metric">
          <span className="trainer-reports-icon trainer-report-violet"><FaChartLine /></span>
          <div><p>Average assessment score</p><strong>{averageScore}%</strong></div>
        </article>
        <article className="trainer-reports-metric">
          <span className="trainer-reports-icon trainer-report-amber"><FaClipboardList /></span>
          <div><p>Assessment submissions</p><strong>{results.length}</strong></div>
        </article>
      </section>

      <section className="trainer-reports-panel">
        <div className="trainer-reports-section-heading">
          <div>
            <h2>Course progress</h2>
            <p>Average learner progress by course</p>
          </div>
          <span className="trainer-reports-pill">{averageProgress}% overall progress</span>
        </div>

        {loading && !progress.length ? (
          <div className="trainer-reports-empty">Loading course data…</div>
        ) : courseStats.length ? (
          <div className="trainer-course-report-grid">
            {courseStats.map((course) => (
              <article className="trainer-course-report-card" key={course.title}>
                <div className="trainer-course-report-icon"><FaBookOpen /></div>
                <h3>{course.title}</h3>
                <div className="trainer-course-report-meta">
                  <span>{course.learners} {course.learners === 1 ? "learner" : "learners"}</span>
                  <strong>{course.average}%</strong>
                </div>
                <div className="trainer-course-report-track">
                  <span style={{ width: `${course.average}%` }} />
                </div>
                <p>{course.completions} completed</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="trainer-reports-empty">
            Course progress will appear here when students start learning.
          </div>
        )}
      </section>

      <section className="trainer-reports-panel">
        <div className="trainer-reports-section-heading">
          <div>
            <h2>Assessment score trend</h2>
            <p>Latest {trend.length} submitted assessments</p>
          </div>
          <span className="trainer-reports-pill">
            <FaClipboardList /> {results.length} total
          </span>
        </div>

        {loading && !results.length ? (
          <div className="trainer-reports-empty">Loading assessment data…</div>
        ) : trend.length ? (
          <div className="trainer-report-chart" role="img" aria-label="Recent assessment scores">
            {trend.map((result) => {
              const score = Math.max(
                0,
                Math.min(Number(result.percentage) || 0, 100)
              );
              return (
                <div
                  className="trainer-report-chart-column"
                  key={result._id}
                  title={`${result.studentName || "Student"} · ${result.assessmentTitle}: ${score}%`}
                >
                  <strong>{score}%</strong>
                  <div className="trainer-report-chart-track">
                    <span style={{ height: `${Math.max(score, 4)}%` }} />
                  </div>
                  <small>{formatDate(result.submittedAt)}</small>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="trainer-reports-empty">
            Assessment scores will appear after students submit their work.
          </div>
        )}
      </section>

      <section className="trainer-reports-panel trainer-reports-history">
        <div className="trainer-reports-section-heading">
          <div>
            <h2>Assessment submissions</h2>
            <p>Student marks and submission dates</p>
          </div>
        </div>
        <div className="trainer-reports-table-wrap">
          <table className="trainer-reports-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Assessment</th>
                <th>Course</th>
                <th>Marks</th>
                <th>Score</th>
                <th>Date</th>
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
                  <td className="trainer-reports-marks">
                    {result.score}/{result.totalQuestions}
                  </td>
                  <td><span className="trainer-reports-score">{Number(result.percentage || 0)}%</span></td>
                  <td>{formatDate(result.submittedAt)}</td>
                </tr>
              ))}
              {!results.length && !loading && (
                <tr>
                  <td className="trainer-reports-no-results" colSpan="6">
                    No assessment submissions yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default TrainerReports;
