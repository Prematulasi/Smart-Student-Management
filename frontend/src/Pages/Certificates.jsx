import { Link } from "react-router-dom";
import { FaCertificate, FaDownload } from "react-icons/fa";
import { COURSES } from "../data/courses";
import { getAllProgress, getProfile } from "../utils/storage";
import { downloadCertificate } from "../utils/certificate";

function Certificates() {
  const progress = getAllProgress();
  const studentName = getProfile().fullName;

  const courses = COURSES.map((c) => ({
    ...c,
    percent: progress[c.id]?.percent || 0,
    completedAt: progress[c.id]?.completedAt || null,
  }));

  const completed = courses.filter((c) => c.percent === 100);
  const pending = courses.filter((c) => c.percent < 100);

  return (
    <div className="lms-page">
      <div className="lms-head">
        <div>
          <h1>Certificates</h1>
          <p>Download certificates for the courses you have completed.</p>
        </div>
      </div>

      <div className="lms-stats">
        <div className="lms-stat">
          <h2>{courses.length}</h2>
          <p>Total Courses</p>
        </div>
        <div className="lms-stat">
          <h2>{completed.length}</h2>
          <p>Completed</p>
        </div>
        <div className="lms-stat">
          <h2>{pending.length}</h2>
          <p>In Progress</p>
        </div>
      </div>

      <h3 className="lms-section">Earned certificates</h3>
      <div className="lms-grid">
        {completed.length > 0 ? (
          completed.map((c) => (
            <div className="lms-cert" key={c.id}>
              <FaCertificate className="lms-cert-icon" />
              <h3>{c.title}</h3>
              <p className="lms-muted">
                Completed on{" "}
                {new Date(c.completedAt || Date.now()).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </p>
              <button
                className="lms-btn lms-btn-gold lms-btn-block"
                onClick={() =>
                  downloadCertificate({
                    studentName,
                    courseName: c.title,
                    trainer: c.trainer,
                    completedAt: c.completedAt,
                    courseId: c.id,
                  })
                }
              >
                <FaDownload /> Download PDF
              </button>
            </div>
          ))
        ) : (
          <div className="lms-empty">
            <h3>No certificates yet</h3>
            <p>
              Complete a course to unlock your certificate. <Link to="/courses">Go to My Courses</Link>
            </p>
          </div>
        )}
      </div>

      {pending.length > 0 && (
        <>
          <h3 className="lms-section">Locked until you finish</h3>
          <div className="lms-locked-list">
            {pending.map((c) => (
              <div className="lms-locked" key={c.id}>
                <span>{c.title}</span>
                <div className="lms-progress">
                  <div style={{ width: `${c.percent}%` }} />
                </div>
                <strong>{c.percent}%</strong>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Certificates;
