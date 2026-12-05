import { useEffect, useMemo, useState } from "react";
import "./Dashboard.css";
import API from "../Services/api";
import { COURSES } from "../data/courses";
import { getAllProgress, getProfile, mergeServerProgress } from "../utils/storage";
import {
  FaBookOpen,
  FaTasks,
  FaChartLine,
  FaCheckCircle,
} from "react-icons/fa";

function Dashboard() {
  const [progress, setProgress] = useState(getAllProgress);
  const [results, setResults] = useState([]);
  const [loadError, setLoadError] = useState("");
  const firstName = getProfile().fullName.split(" ")[0];

  useEffect(() => {
    const localRecords = Object.entries(getAllProgress()).filter(
      ([, item]) => item.percent > 0
    );
    const syncLocalProgress = Promise.allSettled(
      localRecords.map(([courseId, item]) => {
        const course = COURSES.find((entry) => String(entry.id) === courseId);
        if (!course) return Promise.resolve();
        return API.put("/progress/me", {
          courseId,
          courseTitle: course.title,
          trainerName: course.trainer,
          percent: item.percent,
          completedAt: item.completedAt,
        });
      })
    );

    syncLocalProgress
      .then((outcomes) => {
        if (outcomes.some((outcome) => outcome.status === "rejected")) {
          setLoadError("Some saved course progress could not be synced.");
        }
        return API.get("/progress/me");
      })
      .then(({ data }) => setProgress(mergeServerProgress(data)))
      .catch(() => setLoadError("Unable to sync course progress with the server."));

    API.get("/results/my")
      .then(({ data }) => setResults(data))
      .catch(() => setLoadError("Unable to load assessment results from the server."));
  }, []);

  const courses = useMemo(
    () =>
      COURSES.map((course) => ({
        ...course,
        percent: progress[course.id]?.percent || 0,
        completedAt: progress[course.id]?.completedAt || null,
      })),
    [progress]
  );
  const completedCourses = courses.filter((course) => course.percent >= 100).length;
  const averageScore = results.length
    ? Math.round(results.reduce((sum, result) => sum + Number(result.percentage || 0), 0) / results.length)
    : 0;

  const activities = [
    ...courses
      .filter((course) => course.percent > 0)
      .map((course) => ({
        label: course.percent >= 100 ? `${course.title} completed` : `${course.title} in progress`,
        detail: `${course.percent}%`,
        date: course.completedAt || null,
      })),
    ...results.map((result) => ({
      label: `${result.assessmentTitle} completed`,
      detail: `${result.score}/${result.totalQuestions} marks`,
      date: result.submittedAt,
    })),
  ]
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))
    .slice(0, 6);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Welcome Back, {firstName} 👋</h1>
          <br />
          <p>Track your learning progress and assessment results.</p>
        </div>
      </div>

      {loadError && <p className="dashboard-data-error">{loadError}</p>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="icon course"><FaBookOpen /></div>
          <div><h2>{courses.length}</h2><p>Available Courses</p></div>
        </div>
        <div className="stat-card">
          <div className="icon assignment"><FaTasks /></div>
          <div><h2>{results.length}</h2><p>Assessments Completed</p></div>
        </div>
        <div className="stat-card">
          <div className="icon jobs"><FaCheckCircle /></div>
          <div><h2>{completedCourses}</h2><p>Courses Completed</p></div>
        </div>
        <div className="stat-card">
          <div className="icon placement"><FaChartLine /></div>
          <div><h2>{averageScore}%</h2><p>Average Assessment Score</p></div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="progress-card">
          <h2>Course Progress</h2>
          {courses.map((course) => (
            <div key={course.id}>
              <div className="progress-item">
                <span>{course.title}</span>
                <span>{course.percent}%</span>
              </div>
              <div className="progress-bar">
                <div style={{ width: `${course.percent}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="placement-card">
          <h2>Latest Assessment</h2>
          {results[0] ? (
            <>
              <div className="circle">
                <h1>{Math.round(Number(results[0].percentage))}%</h1>
              </div>
              <p>{results[0].assessmentTitle}</p>
            </>
          ) : (
            <p className="dashboard-empty">Complete an assessment to see your score.</p>
          )}
        </div>
      </div>

      <div className="bottom-grid">
        <div className="activity-card">
          <h2>Recent Learning Activity</h2>
          {activities.length ? (
            <ul>
              {activities.map((activity, index) => (
                <li key={`${activity.label}-${index}`}>
                  <span>{activity.label}</span>
                  <strong>{activity.detail}</strong>
                </li>
              ))}
            </ul>
          ) : (
            <p className="dashboard-empty">Start a course or assessment to see your activity here.</p>
          )}
        </div>

        <div className="job-card">
          <h2>Assessment Results</h2>
          {results.slice(0, 4).map((result) => (
            <div className="job" key={result._id}>
              <h4>{result.assessmentTitle}</h4>
              <p>{result.score}/{result.totalQuestions} marks · {result.percentage}%</p>
            </div>
          ))}
          {!results.length && <p className="dashboard-empty">No assessment results yet.</p>}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
