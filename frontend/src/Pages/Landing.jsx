import { FaGraduationCap, FaChartLine, FaCertificate, FaBriefcase } from "react-icons/fa";
import LoginForm from "../Components/LoginForm";

// First (title) page: product intro on the left, login on the side
function Landing({ onLogin }) {
  return (
    <div className="lms-landing">
      <section className="lms-hero">
        <div className="lms-brand">
          <FaGraduationCap /> SmartLMS
        </div>

        <h1>
          Smart Student <span>Management</span>
        </h1>
        <p className="lms-hero-sub">
          Learn at your own pace, track every course, earn certificates and get ready for your next
          job — all in one place.
        </p>

        <ul className="lms-features">
          <li>
            <FaChartLine />
            <div>
              <strong>Track your progress</strong>
              <span>Your course progress is saved automatically as you learn.</span>
            </div>
          </li>
          <li>
            <FaCertificate />
            <div>
              <strong>Earn certificates</strong>
              <span>Complete a course and download your certificate as a PDF.</span>
            </div>
          </li>
          <li>
            <FaBriefcase />
            <div>
              <strong>Job opportunities</strong>
              <span>Assessments and openings to kick-start your career.</span>
            </div>
          </li>
        </ul>
      </section>

      <section className="lms-login-side">
        <div className="lms-login-card">
          <h2>Welcome back 👋</h2>
          <p className="lms-muted">Login to continue learning</p>
          <LoginForm onLogin={onLogin} />
        </div>
      </section>
    </div>
  );
}

export default Landing;
