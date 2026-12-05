import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaCertificate, FaCheckCircle, FaArrowLeft } from "react-icons/fa";
import { getCourse } from "../data/courses";
import { getProfile, getProgress, saveProgress } from "../utils/storage";
import { downloadCertificate } from "../utils/certificate";
import API from "../Services/api";

let ytPromise;
function loadYouTubeApi() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (!ytPromise) {
    ytPromise = new Promise((resolve) => {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (previous) previous();
        resolve(window.YT);
      };
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(script);
    });
  }
  return ytPromise;
}

function CoursePlayer() {
  const { id } = useParams();
  const course = getCourse(id);

  const holderRef = useRef(null);
  const [progress, setProgress] = useState(() => (course ? getProgress(course.id) : {}));
  const lastSyncedPercent = useRef(-1);
  const [syncError, setSyncError] = useState("");
  const [syncAttempt, setSyncAttempt] = useState(0);

  useEffect(() => {
    if (!course || progress.percent == null) return;

    const percent = Math.round(progress.percent);
    if (percent <= lastSyncedPercent.current) return;

    lastSyncedPercent.current = percent;
    API.put("/progress/me", {
      courseId: course.id,
      courseTitle: course.title,
      trainerName: course.trainer,
      percent,
      completedAt: progress.completedAt,
    })
      .then(() => setSyncError(""))
      .catch(() => {
        if (lastSyncedPercent.current === percent) {
          lastSyncedPercent.current = percent - 1;
        }
        setSyncError("Progress could not be synced. Check your connection and retry.");
      });
  }, [course, progress.percent, progress.completedAt, syncAttempt]);

  // Track how much of the video the student has watched
  useEffect(() => {
    if (!course) return;

    let player;
    let timer;
    let cancelled = false;

    const record = () => {
      if (!player || typeof player.getDuration !== "function") return;
      const duration = player.getDuration();
      if (!duration) return;
      const current = player.getCurrentTime();
      const percent = (current / duration) * 100;
      // watching 95%+ of the video counts as completed
      setProgress(saveProgress(course.id, { percent: percent >= 95 ? 100 : percent, position: current }));
    };

    loadYouTubeApi().then((YT) => {
      if (cancelled || !holderRef.current) return;

      const target = document.createElement("div");
      holderRef.current.innerHTML = "";
      holderRef.current.appendChild(target);

      player = new YT.Player(target, {
        width: "100%",
        height: "100%",
        videoId: course.videoId,
        playerVars: { rel: 0, modestbranding: 1 },
        events: {
          onReady: () => {
            const saved = getProgress(course.id);
            if (saved.position > 5 && saved.percent < 100) player.seekTo(saved.position, true);
          },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.PLAYING) {
              clearInterval(timer);
              timer = setInterval(record, 3000);
            } else {
              clearInterval(timer);
              if (e.data === YT.PlayerState.PAUSED) record();
              if (e.data === YT.PlayerState.ENDED) {
                setProgress(saveProgress(course.id, { percent: 100, position: 0 }));
              }
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      clearInterval(timer);
      try {
        record();
        player?.destroy();
      } catch {
        /* player already gone */
      }
    };
  }, [course]);

  if (!course) {
    return (
      <div className="lms-page">
        <h2>Course not found</h2>
        <Link to="/courses">Back to courses</Link>
      </div>
    );
  }

  const percent = progress.percent || 0;
  const completed = percent >= 100;

  const markComplete = () => setProgress(saveProgress(course.id, { percent: 100, position: 0 }));

  const getCertificate = () =>
    downloadCertificate({
      studentName: getProfile().fullName,
      courseName: course.title,
      trainer: course.trainer,
      completedAt: progress.completedAt,
      courseId: course.id,
    });

  return (
    <div className="lms-page">
      <Link to="/courses" className="lms-back">
        <FaArrowLeft /> Back to My Courses
      </Link>

      <div className="lms-head">
        <div>
          <h1>{course.title}</h1>
          <p>Trainer: {course.trainer}</p>
        </div>
      </div>

      <div className="lms-player-layout">
        <div className="lms-video" ref={holderRef} />

        <aside className="lms-side-card">
          {syncError && (
            <p className="lms-error">
              {syncError}{" "}
              <button
                type="button"
                onClick={() => {
                  lastSyncedPercent.current = Math.round(progress.percent || 0) - 1;
                  setSyncAttempt((attempt) => attempt + 1);
                }}
              >
                Retry
              </button>
            </p>
          )}
          <h3>Your progress</h3>
          <div className="lms-progress-top">
            <span>{completed ? "Course completed" : "Keep watching"}</span>
            <strong>{percent}%</strong>
          </div>
          <div className="lms-progress lms-progress-lg">
            <div style={{ width: `${percent}%` }} />
          </div>

          {completed ? (
            <>
              <p className="lms-success">
                <FaCheckCircle /> Congratulations! You completed this course.
              </p>
              <button className="lms-btn lms-btn-gold lms-btn-block" onClick={getCertificate}>
                <FaCertificate /> Download Certificate (PDF)
              </button>
            </>
          ) : (
            <>
              <p className="lms-muted">
                Your progress is saved automatically while the video plays. Watch at least 95% of
                the video to complete the course and unlock your certificate.
              </p>
              {percent >= 80 && (
                <button className="lms-btn lms-btn-primary lms-btn-block" onClick={markComplete}>
                  <FaCheckCircle /> Mark as completed
                </button>
              )}
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

export default CoursePlayer;
