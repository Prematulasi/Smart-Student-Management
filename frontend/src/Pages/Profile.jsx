import { useRef, useState } from "react";
import { FaCamera, FaCertificate, FaDownload } from "react-icons/fa";
import { COURSES } from "../data/courses";
import { getAllProgress, getProfile, saveProfile } from "../utils/storage";
import { downloadCertificate } from "../utils/certificate";

function Profile() {
  const fileRef = useRef(null);
  const [profile, setProfile] = useState(getProfile);
  const [form, setForm] = useState(profile);
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const progress = getAllProgress();
  const courses = COURSES.map((c) => ({
    ...c,
    percent: progress[c.id]?.percent || 0,
    completedAt: progress[c.id]?.completedAt || null,
  }));
  const completed = courses.filter((c) => c.percent === 100);

  const initials = profile.fullName
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const joined = profile.joined
    ? new Date(profile.joined).toLocaleDateString("en-IN", { month: "short", year: "numeric" })
    : "";

  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const pickPhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      alert("Please choose an image smaller than 1 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const next = { ...profile, avatar: reader.result };
      saveProfile(next);
      setProfile(next);
      setForm(next);
    };
    reader.readAsDataURL(file);
  };

  const save = () => {
    const next = { ...form, fullName: form.fullName.trim() || profile.fullName };
    saveProfile(next);
    setProfile(next);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const field = (label, key, { full, area, readOnly } = {}) => (
    <div className={`lms-field ${full ? "lms-full" : ""}`}>
      <label>{label}</label>
      {editing && !readOnly ? (
        area ? (
          <textarea rows={3} value={form[key]} onChange={change(key)} />
        ) : (
          <input value={form[key]} onChange={change(key)} />
        )
      ) : (
        <div className="lms-value">{profile[key] || "—"}</div>
      )}
    </div>
  );

  return (
    <div className="lms-page">
      <div className="lms-head">
        <div>
          <h1>Profile</h1>
          <p>Manage your personal information and view your achievements.</p>
        </div>
      </div>

      {saved && <div className="lms-toast">Profile updated successfully</div>}

      <div className="lms-profile-top">
        <div className="lms-avatar-wrap">
          <div className="lms-avatar">
            {profile.avatar ? <img src={profile.avatar} alt="avatar" /> : initials}
          </div>
          <button className="lms-avatar-btn" onClick={() => fileRef.current.click()} title="Change photo">
            <FaCamera />
          </button>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={pickPhoto} />
        </div>

        <div className="lms-profile-meta">
          <h2>{profile.fullName}</h2>
          <p>
            {profile.role}
            {joined && ` • Joined ${joined}`}
          </p>
          <p className="lms-muted">{profile.email}</p>
        </div>

        <div className="lms-profile-actions">
          {!editing ? (
            <button
              className="lms-btn lms-btn-primary"
              onClick={() => {
                setForm(profile);
                setEditing(true);
              }}
            >
              Edit Profile
            </button>
          ) : (
            <>
              <button className="lms-btn lms-btn-primary" onClick={save}>
                Save
              </button>
              <button className="lms-btn lms-btn-outline" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </>
          )}
        </div>
      </div>

      <div className="lms-stats">
        <div className="lms-stat">
          <h2>{courses.length}</h2>
          <p>Courses Enrolled</p>
        </div>
        <div className="lms-stat">
          <h2>{completed.length}</h2>
          <p>Completed</p>
        </div>
        <div className="lms-stat">
          <h2>{completed.length}</h2>
          <p>Certificates</p>
        </div>
      </div>

      <div className="lms-panel">
        <h3>Personal details</h3>
        <div className="lms-form-grid">
          {field("Full Name", "fullName")}
          {field("Role", "role", { readOnly: true })}
          {field("Email", "email", { readOnly: true })}
          {field("Phone", "phone")}
          {field("College / Institute", "college", { full: true })}
          {field("Bio", "bio", { full: true, area: true })}
        </div>
      </div>

      <div className="lms-panel">
        <h3>Course progress</h3>
        <div className="lms-locked-list">
          {courses.map((c) => (
            <div className="lms-locked" key={c.id}>
              <span>{c.title}</span>
              <div className="lms-progress">
                <div style={{ width: `${c.percent}%` }} />
              </div>
              <strong>{c.percent}%</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="lms-panel">
        <h3>Certificates</h3>
        {completed.length === 0 ? (
          <p className="lms-muted">Complete a course to earn your first certificate.</p>
        ) : (
          <div className="lms-cert-list">
            {completed.map((c) => (
              <div className="lms-cert-row" key={c.id}>
                <span>
                  <FaCertificate /> {c.title}
                </span>
                <button
                  className="lms-btn lms-btn-gold"
                  onClick={() =>
                    downloadCertificate({
                      studentName: profile.fullName,
                      courseName: c.title,
                      trainer: c.trainer,
                      completedAt: c.completedAt,
                      courseId: c.id,
                    })
                  }
                >
                  <FaDownload /> PDF
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;
