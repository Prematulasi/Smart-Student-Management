import { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlayCircle, FaBook, FaClock, FaCertificate, FaCheckCircle } from "react-icons/fa";
import { COURSES } from "../data/courses";
import { getAllProgress, getProfile } from "../utils/storage";
import { downloadCertificate } from "../utils/certificate";

function Courses() {
  const navigate = useNavigate();
  const gridRef = useRef(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All Categories");

  // progress is read fresh every time the page opens
  const progress = useMemo(() => getAllProgress(), []);

  const courses = COURSES.map((c) => ({
    ...c,
    progress: progress[c.id]?.percent || 0,
    completedAt: progress[c.id]?.completedAt || null,
  }));

  const filtered = courses.filter((c) => {
    const q = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !q || c.title.toLowerCase().includes(q) || c.trainer.toLowerCase().includes(q);
    const matchesCategory = category === "All Categories" || c.category === category;
    return matchesSearch && matchesCategory;
  });

  const resumeCourse = courses.find((c) => c.progress > 0 && c.progress < 100);
  const completedCount = courses.filter((c) => c.progress === 100).length;

  const getCertificate = (course) =>
    downloadCertificate({
      studentName: getProfile().fullName,
      courseName: course.title,
      trainer: course.trainer,
      completedAt: course.completedAt,
      courseId: course.id,
    });

  return (
    <div className="lms-page">
      <div className="lms-head">
        <div>
          <h1>My Courses</h1>
          <p>
            Continue learning and track your progress. {completedCount} of {courses.length} courses
            completed.
          </p>
        </div>
        <button
          className="lms-btn lms-btn-primary"
          onClick={() => gridRef.current?.scrollIntoView({ behavior: "smooth" })}
        >
          Browse Courses
        </button>
      </div>

      {resumeCourse && (
        <div className="lms-resume">
          <div>
            <span className="lms-resume-label">Resume learning</span>
            <h3>{resumeCourse.title}</h3>
            <p>Progress: {resumeCourse.progress}%</p>
          </div>
          <button
            className="lms-btn lms-btn-light"
            onClick={() => navigate(`/course/${resumeCourse.id}`)}
          >
            <FaPlayCircle /> Resume Course
          </button>
        </div>
      )}

      <div className="lms-search">
        <input
          type="text"
          placeholder="Search courses or trainers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All Categories</option>
          <option>Web Development</option>
          <option>Programming</option>
          <option>Cloud Computing</option>
        </select>
      </div>

      <div className="lms-grid" ref={gridRef}>
        {filtered.map((course) => (
          <div className="lms-card" key={course.id}>
            <div className="lms-card-img">
              <img
                src={course.image}
                alt={course.title}
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
              {course.progress === 100 && (
                <span className="lms-badge">
                  <FaCheckCircle /> Completed
                </span>
              )}
            </div>

            <div className="lms-card-body">
              <h3>{course.title}</h3>
              <p className="lms-muted">Trainer: {course.trainer}</p>

              <div className="lms-meta">
                <span>
                  <FaBook /> {course.lessons} Lessons
                </span>
                <span>
                  <FaClock /> {course.duration}
                </span>
              </div>

              <div className="lms-progress-top">
                <span>Progress</span>
                <strong>{course.progress}%</strong>
              </div>
              <div className="lms-progress">
                <div style={{ width: `${course.progress}%` }} />
              </div>

              <div className="lms-actions">
                <button
                  className="lms-btn lms-btn-primary"
                  onClick={() => navigate(`/course/${course.id}`)}
                >
                  <FaPlayCircle />
                  {course.progress === 0 ? "Start" : course.progress === 100 ? "Review" : "Continue"}
                </button>

                {course.progress === 100 && (
                  <button className="lms-btn lms-btn-gold" onClick={() => getCertificate(course)}>
                    <FaCertificate /> Certificate
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && <p className="lms-empty">No courses match your search.</p>}
      </div>
    </div>
  );
}

export default Courses;
