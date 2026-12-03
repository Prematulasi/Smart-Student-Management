import LoginForm from "../Components/LoginForm";
import { FaGraduationCap } from "react-icons/fa";

function Login({ onLogin }) {
  return (
    <div className="lms-landing lms-login-only">
      <section className="lms-login-side">
        <div className="lms-login-card">
          <div className="lms-brand lms-brand-dark">
            <FaGraduationCap /> SmartLMS
          </div>
          <h2>Login</h2>
          <LoginForm onLogin={onLogin} />
        </div>
      </section>
    </div>
  );
}

export default Login;
