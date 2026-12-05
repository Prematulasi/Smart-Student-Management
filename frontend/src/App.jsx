
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import Sidebar from "./Components/Sidebar";
import TrainerSidebar from "./Components/TrainerSidebar";
import ProtectedRoute from "./Components/ProtectedRoute";

import Dashboard from "./Components/Dashboard";

import Courses from "./Pages/Courses";
import Assessments from "./Pages/Assessments";
import Certificates from "./Pages/Certificates";
import Reports from "./Pages/Reports";
import Jobs from "./Pages/Jobs";
import Settings from "./Pages/Settings";
import Profile from "./Pages/Profile";
import Login from "./Pages/Login";
import Landing from "./Pages/Landing";
import Register from "./Pages/Register";
import CoursePlayer from "./Pages/CoursePlayer";

// Trainer Pages
import TrainerDashboard from "./Pages/Trainer/TrainerDashboard";
import TrainerStudents from "./Pages/Trainer/TrainerStudents";
import TrainerAssessments from "./Pages/Trainer/TrainerAssessments";
import TrainerReports from "./Pages/Trainer/TrainerReports";
import TrainerCourses from "./Pages/Trainer/TrainerCourses";
import TrainerProfile from "./Pages/Trainer/TrainerProfile";

import "./App.css";
import "./Trainer.css";
import "./Learning.css";


function AppContent() {
  const navigate = useNavigate();

  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "{}")
  );

  useEffect(() => {
    const storedUser = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    setUser(storedUser);
    setIsAuthenticated(
      !!localStorage.getItem("token")
    );
  }, []);

  useEffect(() => {
    const sync = () =>
      setUser(JSON.parse(localStorage.getItem("user") || "{}"));
    window.addEventListener("user-updated", sync);
    return () => window.removeEventListener("user-updated", sync);
  }, []);

  const handleLogin = (loggedInUser) => {
    setIsAuthenticated(true);
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setIsAuthenticated(false);
    setUser({});

    navigate("/");
  };

  return (
    <div className="app-container">

      {/* Role Based Sidebar */}

      {isAuthenticated &&
        (user?.role?.toLowerCase() === "trainer" ? (
          <TrainerSidebar
            onLogout={handleLogout}
          />
        ) : (
          <Sidebar
            onLogout={handleLogout}
            user={user}
          />
        ))}

      <div
        className={
          isAuthenticated
            ? "main-content"
            : "login-content"
        }
      >
    
        <Routes>

          {/* Title / landing page (login on the side) */}

          <Route
            path="/"
            element={
              isAuthenticated ? (
                user?.role?.toLowerCase() === "trainer" ? (
                  <Navigate to="/trainer/dashboard" replace />
                ) : (
                  <Navigate to="/dashboard" replace />
                )
              ) : (
                <Landing onLogin={handleLogin} />
              )
            }
          />

          {/* Login */}

          <Route
            path="/login"
            element={
              isAuthenticated ? (
                user?.role?.toLowerCase() ===
                "trainer" ? (
                  <Navigate to="/trainer/dashboard" />
                ) : (
                  <Navigate to="/dashboard" />
                )
              ) : (
                <Login
                  onLogin={handleLogin}
                />
              )
            }
          />

          {/* Register */}

          <Route
            path="/register"
            element={
              isAuthenticated ? (
                user?.role?.toLowerCase() ===
                "trainer" ? (
                  <Navigate to="/trainer/dashboard" />
                ) : (
                  <Navigate to="/dashboard" />
                )
              ) : (
                <Register />
              )
            }
          />

          {/* Student Routes */}

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/courses"
            element={
              <ProtectedRoute>
                <Courses />
              </ProtectedRoute>
            }
          />

          <Route
            path="/course/:id"
            element={
              <ProtectedRoute>
                <CoursePlayer />
              </ProtectedRoute>
            }
          />

          <Route
            path="/assignments"
            element={
              <ProtectedRoute>
                <Assessments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reports"
            element={
              <ProtectedRoute>
                <Reports />
              </ProtectedRoute>
            }
          />

          <Route
            path="/certificates"
            element={
              <ProtectedRoute>
                <Certificates />
              </ProtectedRoute>
            }
          />

          <Route
            path="/jobs"
            element={
              <ProtectedRoute>
                <Jobs />
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Trainer Routes */}

          <Route
            path="/trainer/dashboard"
            element={
              <ProtectedRoute>
                <TrainerDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/trainer/students"
            element={
              <ProtectedRoute>
                <TrainerStudents />
              </ProtectedRoute>
            }
          />

          <Route
            path="/trainer/assessments"
            element={
              <ProtectedRoute>
                <TrainerAssessments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/trainer/courses"
            element={
              <ProtectedRoute>
                <TrainerCourses />
              </ProtectedRoute>
            }
          />

          <Route
            path="/trainer/reports"
            element={
              <ProtectedRoute>
                <TrainerReports />
              </ProtectedRoute>
            }
          />
          <Route
            path="/trainer/profile"
            element={
              <ProtectedRoute>
                <TrainerProfile />
              </ProtectedRoute>
            }
          />
          {/* Invalid Route */}

          <Route
            path="*"
            element={
              !isAuthenticated ? (
                <Navigate to="/" />
              ) : user?.role?.toLowerCase() ===
                "trainer" ? (
                <Navigate to="/trainer/dashboard" />
              ) : (
                <Navigate to="/dashboard" />
              )
            }
          />

        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;

