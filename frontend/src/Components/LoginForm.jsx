import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../Services/api";

// Shared login form (used on the landing page and on /login)
function LoginForm({ onLogin }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/login", { email, password });
      const { user, token } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (onLogin) onLogin(user);

      navigate(user?.role?.toLowerCase() === "trainer" ? "/trainer/dashboard" : "/dashboard");
    } catch (err) {
      let message = "Invalid credentials";
      if (err.response) {
        message = err.response.data?.message || `${err.response.status} ${err.response.statusText || ""}`;
      } else if (err.request) {
        message = "No response from server. The server may be waking up, please try again in a few seconds.";
      } else {
        message = err.message;
      }
      setError(message);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="lms-login-form">
      {error && <div className="lms-form-error">{error}</div>}

      <label>Email</label>
      <input
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        disabled={loading}
      />

      <label>Password</label>
      <input
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        disabled={loading}
      />

      <button type="submit" className="lms-btn lms-btn-primary lms-btn-block" disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>

      <p className="lms-login-foot">
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </form>
  );
}

export default LoginForm;
