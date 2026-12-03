// Small helpers that keep the logged-in user, profile edits and course progress in localStorage.
// Everything is stored per user (by email) so two students on the same browser don't mix data.

export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "{}") || {};
  } catch {
    return {};
  }
};

const userKey = () => (getUser().email || "guest").toLowerCase();

/* ---------- Profile ---------- */

export const getProfile = () => {
  const user = getUser();
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(`profile:${userKey()}`) || "{}");
  } catch {
    saved = {};
  }
  return {
    fullName: saved.fullName || user.name || "Student",
    email: user.email || "",
    role: user.role || "Student",
    phone: saved.phone || "",
    college: saved.college || "",
    bio: saved.bio || "",
    avatar: saved.avatar || "",
    joined: user.createdAt || saved.joined || "",
  };
};

export const saveProfile = (data) => {
  localStorage.setItem(`profile:${userKey()}`, JSON.stringify(data));

  // keep the name in the logged-in user in sync (sidebar, dashboard, certificates)
  const user = getUser();
  if (data.fullName) {
    localStorage.setItem("user", JSON.stringify({ ...user, name: data.fullName }));
  }
  window.dispatchEvent(new Event("user-updated"));
};

/* ---------- Course progress ---------- */

const progressKey = () => `progress:${userKey()}`;

export const getAllProgress = () => {
  try {
    return JSON.parse(localStorage.getItem(progressKey()) || "{}");
  } catch {
    return {};
  }
};

export const getProgress = (courseId) =>
  getAllProgress()[courseId] || { percent: 0, position: 0, completedAt: null };

// Progress never goes backwards. Reaching 100% stores the completion date.
export const saveProgress = (courseId, { percent, position }) => {
  const all = getAllProgress();
  const old = all[courseId] || { percent: 0, position: 0, completedAt: null };
  const newPercent = Math.min(100, Math.max(old.percent, Math.round(percent ?? 0)));

  all[courseId] = {
    percent: newPercent,
    position: newPercent >= 100 ? 0 : position ?? old.position,
    completedAt:
      newPercent >= 100 ? old.completedAt || new Date().toISOString() : null,
  };

  localStorage.setItem(progressKey(), JSON.stringify(all));
  return all[courseId];
};
