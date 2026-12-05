import { useEffect, useState } from "react";
import {
  FaBriefcase,
  FaGraduationCap,
  FaEnvelope,
  FaLightbulb,
  FaCircleCheck,
} from "react-icons/fa6";
import API from "../../Services/api";
import { getUser } from "../../utils/storage";

const emptyProfile = {
  name: "",
  email: "",
  phone: "",
  specialization: "",
  experience: "",
  qualification: "",
  bio: "",
};

function TrainerProfile() {
  const [trainer, setTrainer] = useState(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/auth/profile")
      .then(({ data }) => setTrainer({ ...emptyProfile, ...data }))
      .catch((requestError) => {
        setError(
          requestError.response?.data?.message ||
            "Unable to load your trainer profile."
        );
      })
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (event) => {
    setTrainer((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
    setSaved(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const { data } = await API.put("/auth/profile", trainer);
      setTrainer({ ...emptyProfile, ...data });

      const currentUser = getUser();
      localStorage.setItem("user", JSON.stringify({ ...currentUser, ...data }));
      window.dispatchEvent(new Event("user-updated"));
      setSaved(true);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to save your profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const initials = trainer.name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <main className="trainer-profile-page">
      <header className="trainer-profile-page-heading">
        <div>
          <span>ACCOUNT SETTINGS</span>
          <h1>Trainer profile</h1>
          <p>Keep your professional information up to date.</p>
        </div>
        {saved && (
          <span className="trainer-profile-saved">
            <FaCircleCheck /> Changes saved
          </span>
        )}
      </header>

      {error && <p className="trainer-profile-error" role="alert">{error}</p>}

      <section className="trainer-profile-hero">
        <div className="trainer-profile-hero-avatar">{initials || "T"}</div>
        <div className="trainer-profile-hero-copy">
          <span>TRAINER ACCOUNT</span>
          <h2>{trainer.name || "Trainer"}</h2>
          <p>{trainer.specialization || "Add your specialization"}</p>
        </div>
        <button
          className="trainer-profile-save"
          type="submit"
          form="trainer-profile-form"
          disabled={loading || saving}
        >
          {saving ? "Saving..." : "Save changes"}
        </button>
      </section>

      {loading ? (
        <section className="trainer-profile-card trainer-profile-loading">
          <span className="trainer-profile-spinner" />
          <p>Loading your profile...</p>
        </section>
      ) : (
        <div className="trainer-profile-grid">
          <section className="trainer-profile-card">
            <div className="trainer-profile-card-heading">
              <div>
                <h2>Professional information</h2>
                <p>These details are shown on your trainer account.</p>
              </div>
            </div>

            <form
              id="trainer-profile-form"
              className="trainer-profile-form"
              onSubmit={handleSubmit}
            >
              <div className="trainer-profile-fields">
                <div className="trainer-profile-field">
                  <label htmlFor="trainer-name">Full name</label>
                  <input
                    id="trainer-name"
                    name="name"
                    value={trainer.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="trainer-profile-field">
                  <label htmlFor="trainer-email">Email address</label>
                  <input
                    id="trainer-email"
                    name="email"
                    type="email"
                    value={trainer.email}
                    readOnly
                  />
                </div>
                <div className="trainer-profile-field">
                  <label htmlFor="trainer-phone">Phone number</label>
                  <input
                    id="trainer-phone"
                    name="phone"
                    type="tel"
                    value={trainer.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    placeholder="Add your phone number"
                  />
                </div>
                <div className="trainer-profile-field">
                  <label htmlFor="trainer-specialization">Specialization</label>
                  <input
                    id="trainer-specialization"
                    name="specialization"
                    value={trainer.specialization}
                    onChange={handleChange}
                    placeholder="e.g. Full-stack development"
                  />
                </div>
                <div className="trainer-profile-field">
                  <label htmlFor="trainer-experience">Experience</label>
                  <input
                    id="trainer-experience"
                    name="experience"
                    value={trainer.experience}
                    onChange={handleChange}
                    placeholder="e.g. 5 years"
                  />
                </div>
                <div className="trainer-profile-field">
                  <label htmlFor="trainer-qualification">Qualification</label>
                  <input
                    id="trainer-qualification"
                    name="qualification"
                    value={trainer.qualification}
                    onChange={handleChange}
                    placeholder="e.g. M.Tech"
                  />
                </div>
                <div className="trainer-profile-field trainer-profile-field-wide">
                  <label htmlFor="trainer-bio">About me</label>
                  <textarea
                    id="trainer-bio"
                    name="bio"
                    rows={5}
                    value={trainer.bio}
                    onChange={handleChange}
                    placeholder="Share a short introduction and your teaching experience"
                  />
                </div>
              </div>
            </form>
          </section>

          <aside className="trainer-profile-aside">
            <section className="trainer-profile-card trainer-profile-summary">
              <div className="trainer-profile-card-heading">
                <div>
                  <h2>Profile summary</h2>
                  <p>Your professional snapshot</p>
                </div>
              </div>
              <div className="trainer-profile-summary-item">
                <span><FaLightbulb /></span>
                <div><small>Specialization</small><strong>{trainer.specialization || "Not added yet"}</strong></div>
              </div>
              <div className="trainer-profile-summary-item">
                <span><FaBriefcase /></span>
                <div><small>Experience</small><strong>{trainer.experience || "Not added yet"}</strong></div>
              </div>
              <div className="trainer-profile-summary-item">
                <span><FaGraduationCap /></span>
                <div><small>Qualification</small><strong>{trainer.qualification || "Not added yet"}</strong></div>
              </div>
            </section>

            <section className="trainer-profile-contact">
              <span><FaEnvelope /></span>
              <div>
                <strong>Account email</strong>
                <p>{trainer.email || "No email available"}</p>
                <small>Email address is managed by your account.</small>
              </div>
            </section>
          </aside>
        </div>
      )}
    </main>
  );
}

export default TrainerProfile;
