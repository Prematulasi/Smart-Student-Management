import { useCallback, useEffect, useMemo, useState } from "react";
import {
  FaArrowTrendUp,
  FaClipboardList,
  FaTrophy,
  FaBullseye,
  FaChartColumn,
  FaRotateRight,
} from "react-icons/fa6";
import API from "../Services/api";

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

const getReports = () => API.get("/results/my");

function Reports() {
  const [reports, setReports] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchReports = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await getReports();
      setReports(data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to load your assessment reports."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    getReports()
      .then(({ data }) => {
        if (active) setReports(data);
      })
      .catch((requestError) => {
        if (active) {
          setError(
            requestError.response?.data?.message ||
              "Unable to load your assessment reports."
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

  const orderedReports = useMemo(
    () =>
      [...reports].sort(
        (a, b) => new Date(b.submittedAt || 0) - new Date(a.submittedAt || 0)
      ),
    [reports]
  );
  const average = reports.length
    ? Math.round(
        reports.reduce((sum, report) => sum + Number(report.percentage || 0), 0) /
          reports.length
      )
    : null;
  const bestScore = reports.length
    ? Math.max(...reports.map((report) => Number(report.percentage || 0)))
    : null;
  const latestScore = orderedReports.length
    ? Number(orderedReports[0].percentage || 0)
    : null;
  const trend = orderedReports.slice(0, 8).reverse();

  return (
    <main className="reports-page">
      <header className="reports-header">
        <div>
          <span className="reports-eyebrow">
            <FaArrowTrendUp /> LEARNING ANALYTICS
          </span>
          <h1>Assessment Reports</h1>
          <p>Review your scores, track improvement, and revisit past assessments.</p>
        </div>
        <button
          className="reports-refresh"
          type="button"
          onClick={fetchReports}
          disabled={loading}
        >
          <FaRotateRight className={loading ? "reports-spinning" : ""} />
          {loading ? "Updating" : "Refresh"}
        </button>
      </header>

      {error && (
        <div className="reports-error" role="alert">
          <span>{error}</span>
          <button type="button" onClick={fetchReports}>Try again</button>
        </div>
      )}

      <section className="reports-metrics" aria-label="Assessment summary">
        <article className="reports-metric">
          <span className="reports-metric-icon reports-icon-blue"><FaClipboardList /></span>
          <div>
            <p>Assessments taken</p>
            <strong>{loading && !reports.length ? "—" : reports.length}</strong>
          </div>
        </article>
        <article className="reports-metric">
          <span className="reports-metric-icon reports-icon-violet"><FaBullseye /></span>
          <div>
            <p>Average score</p>
            <strong>{average == null ? "—" : `${average}%`}</strong>
          </div>
        </article>
        <article className="reports-metric">
          <span className="reports-metric-icon reports-icon-amber"><FaTrophy /></span>
          <div>
            <p>Personal best</p>
            <strong>{bestScore == null ? "—" : `${bestScore}%`}</strong>
          </div>
        </article>
        <article className="reports-metric">
          <span className="reports-metric-icon reports-icon-green"><FaChartColumn /></span>
          <div>
            <p>Latest score</p>
            <strong>{latestScore == null ? "—" : `${latestScore}%`}</strong>
          </div>
        </article>
      </section>

      {loading && !reports.length ? (
        <section className="reports-panel reports-loading">
          <span className="reports-loader" />
          <p>Loading your assessment history…</p>
        </section>
      ) : reports.length === 0 ? (
        <section className="reports-panel reports-empty">
          <span className="reports-empty-icon"><FaClipboardList /></span>
          <h2>Your progress starts here</h2>
          <p>
            Once you complete an assessment, your score and performance history
            will appear on this page.
          </p>
        </section>
      ) : (
        <>
          <section className="reports-panel reports-trend-panel">
            <div className="reports-section-heading">
              <div>
                <h2>Score trend</h2>
                <p>Your most recent {trend.length} assessment results</p>
              </div>
              <span className="reports-trend-average">
                <FaBullseye /> Average {average}%
              </span>
            </div>

            <div className="reports-chart" role="img" aria-label="Assessment score trend">
              {trend.map((report) => {
                const score = Math.max(
                  0,
                  Math.min(100, Number(report.percentage) || 0)
                );
                return (
                  <div
                    className="reports-chart-column"
                    key={report._id}
                    title={`${report.assessmentTitle}: ${score}%`}
                  >
                    <strong>{score}%</strong>
                    <div className="reports-bar-track">
                      <div
                        className="reports-bar"
                        style={{ height: `${Math.max(score, 4)}%` }}
                      />
                    </div>
                    <span>{formatDate(report.submittedAt)}</span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="reports-panel reports-history-panel">
            <div className="reports-section-heading">
              <div>
                <h2>Assessment history</h2>
                <p>{reports.length} submitted {reports.length === 1 ? "assessment" : "assessments"}</p>
              </div>
            </div>
            <div className="reports-table-scroll">
              <table className="reports-table">
                <thead>
                  <tr>
                    <th>Assessment</th>
                    <th>Course</th>
                    <th>Marks</th>
                    <th>Score</th>
                    <th>Submitted</th>
                  </tr>
                </thead>
                <tbody>
                  {orderedReports.map((report) => {
                    const score = Number(report.percentage || 0);
                    return (
                      <tr key={report._id}>
                        <td>
                          <strong className="reports-assessment-title">
                            {report.assessmentTitle || "Assessment"}
                          </strong>
                        </td>
                        <td>{report.course || "—"}</td>
                        <td>{report.score}/{report.totalQuestions}</td>
                        <td>
                          <div className="reports-score-cell">
                            <span className="reports-score-track">
                              <span style={{ width: `${Math.max(0, Math.min(score, 100))}%` }} />
                            </span>
                            <strong>{score}%</strong>
                          </div>
                        </td>
                        <td>{formatDate(report.submittedAt)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </main>
  );
}

export default Reports;
