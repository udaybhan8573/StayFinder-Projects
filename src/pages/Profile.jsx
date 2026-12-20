import { useState } from "react";
import { Check, LogOut, Mail, Pencil, Phone, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import { updateDemoProfile } from "../services/auth";

export default function Profile({ user, onUpdate, onLogout }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user.name || "",
    email: user.email || "",
    phone: user.phone || "",
  });
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const update = (event) => {
    setError("");
    setForm({ ...form, [event.target.name]: event.target.value });
  };
  const save = (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    try {
      const updated = updateDemoProfile(user, form);
      onUpdate(updated);
      setForm({
        name: updated.name,
        email: updated.email,
        phone: updated.phone,
      });
      setNotice("Your profile changes have been saved.");
      setEditing(false);
    } catch (saveError) {
      setError(
        saveError.message ||
          "Your account data could not be saved. Please try again.",
      );
    }
  };
  return (
    <main className="page-main profile-page">
      <span className="eyebrow">YOUR STAYFINDER ACCOUNT</span>
      <h1 className="page-title">Your profile.</h1>
      <p className="page-subtitle">
        Keep your details up to date for the trips ahead.
      </p>
      <div className="profile-layout">
        <section className="profile-card">
          <div className="profile-card-head">
            <div className="profile-avatar">
              {(user.name || "S").charAt(0).toUpperCase()}
            </div>
            <div>
              <h2>{user.name}</h2>
              <p>StayFinder traveler</p>
            </div>
            {!editing && (
              <button
                className="outline-link profile-edit-button"
                onClick={() => {
                  setNotice("");
                  setEditing(true);
                }}
              >
                <Pencil size={14} /> Edit profile
              </button>
            )}
          </div>
          {notice && (
            <div className="profile-notice" role="status">
              <Check size={16} />
              {notice}
            </div>
          )}
          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}
          <form className="profile-form" onSubmit={save}>
            <label>
              <span>
                <UserRound size={15} />
                Full name
              </span>
              <input
                name="name"
                value={form.name}
                onChange={update}
                disabled={!editing}
                required
                minLength={2}
              />
            </label>
            <label>
              <span>
                <Mail size={15} />
                Email address
              </span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                disabled={!editing}
                required
              />
            </label>
            <label>
              <span>
                <Phone size={15} />
                Phone number
              </span>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={update}
                disabled={!editing}
                required
                pattern="[+0-9() -]{7,20}"
              />
            </label>
            {editing && (
              <div className="profile-actions">
                <button className="primary-button" type="submit">
                  Save changes <Check size={15} />
                </button>
                <button
                  type="button"
                  className="profile-cancel"
                  onClick={() => {
                    setForm({
                      name: user.name || "",
                      email: user.email || "",
                      phone: user.phone || "",
                    });
                    setEditing(false);
                    setError("");
                  }}
                >
                  Cancel
                </button>
              </div>
            )}
          </form>
        </section>
        <aside className="profile-side-card">
          <h3>Your travels</h3>
          <p>See your upcoming stays and the details you’ve saved.</p>
          <Link to="/bookings" className="text-link">
            Go to My Bookings →
          </Link>
          <button className="profile-logout" onClick={onLogout}>
            <LogOut size={15} /> Log out
          </button>
        </aside>
      </div>
    </main>
  );
}
