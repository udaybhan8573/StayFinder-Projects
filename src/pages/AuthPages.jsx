import { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  MapPin,
  UserRound,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  authenticateDemoUser,
  readDemoUsers,
  registerDemoUser,
} from "../services/auth";
const getDestination = (location) => location.state?.from || "/";

function AuthShell({ children, register = false }) {
  return (
    <main className="auth-page auth-page-modern">
      <section
        className="auth-photo"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1400&q=85)",
        }}
      >
        <div className="auth-photo-brand">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <MapPin size={18} fill="currentColor" />
            </span>
            stayfinder<span className="brand-dot">.</span>
          </Link>
          <span className="eyebrow">
            {register ? "MAKE ROOM FOR WONDER" : "WELCOME BACK"}
          </span>
          <h2>
            {register ? "Your next chapter." : "Your next stay."}
            <br />
            <em>Starts here.</em>
          </h2>
          <p>Thoughtful places, memorable moments, wherever you’re headed.</p>
        </div>
      </section>
      <section className="auth-card-wrap">{children}</section>
    </main>
  );
}

function PasswordInput({
  label,
  name,
  value,
  onChange,
  autoComplete = "current-password",
  error,
}) {
  const [visible, setVisible] = useState(false);
  return (
    <label className="auth-field">
      <span>{label}</span>
      <div className="auth-input-wrap">
        <LockKeyhole size={16} />
        <input
          name={name}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          required
          minLength={8}
          placeholder="At least 8 characters"
        />
        <button
          type="button"
          className="password-toggle"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible(!visible)}
        >
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
      {error && <small className="auth-field-error">{error}</small>}
    </label>
  );
}

export function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "", remember: true });
  const [error, setError] = useState("");
  const update = (event) => {
    setError("");
    const { name, value, type, checked } = event.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };
  const submit = (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const user = authenticateDemoUser(form.email, form.password);
    if (!user) {
      setError(
        "We couldn’t find an account with that email and password. Check your details and try again.",
      );
      return;
    }
    onLogin({ ...user, rememberMe: form.remember });
    navigate(getDestination(location), { replace: true });
  };
  return (
    <AuthShell>
      <form className="auth-form auth-form-modern" onSubmit={submit} noValidate>
        <span className="eyebrow">A GOOD PLACE TO START</span>
        <h1>Welcome back.</h1>
        <p>Log in to pick up where your next trip begins.</p>
        {location.state?.authMessage && (
          <div className="auth-notice">{location.state.authMessage}</div>
        )}
        <label className="auth-field">
          <span>Email address</span>
          <div className="auth-input-wrap">
            <Mail size={16} />
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={update}
              autoComplete="email"
              required
              placeholder="you@example.com"
            />
          </div>
        </label>
        <PasswordInput
          label="Password"
          name="password"
          value={form.password}
          onChange={update}
        />
        <div className="auth-form-options">
          <label className="remember-check">
            <input
              name="remember"
              type="checkbox"
              checked={form.remember}
              onChange={update}
            />{" "}
            Remember me
          </label>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}
        <button className="primary-button auth-submit" type="submit">
          Log in <ArrowRight size={16} />
        </button>
        <div className="auth-switch">
          New around here?{" "}
          <Link to="/register" state={location.state}>
            Create an account
          </Link>
        </div>
        <small className="auth-demo">
          Demo account details stay in this browser only.
        </small>
      </form>
    </AuthShell>
  );
}

export function SignupPage({ onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");
  const update = (event) => {
    setError("");
    setForm({ ...form, [event.target.name]: event.target.value });
  };
  const submit = (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    try {
      const user = registerDemoUser({ ...form, confirmPassword: form.confirm });
      onLogin(user);
      navigate(getDestination(location), { replace: true });
    } catch (registrationError) {
      setError(registrationError.message);
    }
  };
  return (
    <AuthShell register>
      <form
        className="auth-form auth-form-modern auth-signup-form"
        onSubmit={submit}
        noValidate
      >
        <span className="eyebrow">YOUR NEXT CHAPTER</span>
        <h1>Join StayFinder.</h1>
        <p>Create an account to save the trips you’re dreaming about.</p>
        <label className="auth-field">
          <span>Full name</span>
          <div className="auth-input-wrap">
            <UserRound size={16} />
            <input
              name="name"
              value={form.name}
              onChange={update}
              autoComplete="name"
              required
              minLength={2}
              placeholder="Your full name"
            />
          </div>
        </label>
        <label className="auth-field">
          <span>Email address</span>
          <div className="auth-input-wrap">
            <Mail size={16} />
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={update}
              autoComplete="email"
              required
              placeholder="you@example.com"
            />
          </div>
        </label>
        <label className="auth-field">
          <span>Phone number</span>
          <div className="auth-input-wrap">
            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={update}
              autoComplete="tel"
              required
              pattern="[+0-9() -]{7,20}"
              placeholder="+1 555 123 4567"
            />
          </div>
        </label>
        <PasswordInput
          label="Password"
          name="password"
          value={form.password}
          onChange={update}
          autoComplete="new-password"
        />
        <PasswordInput
          label="Confirm password"
          name="confirm"
          value={form.confirm}
          onChange={update}
          autoComplete="new-password"
          error={
            form.confirm && form.password !== form.confirm
              ? "Passwords do not match"
              : ""
          }
        />
        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}
        <button className="primary-button auth-submit" type="submit">
          Create account <ArrowRight size={16} />
        </button>
        <div className="auth-switch">
          Already have an account?{" "}
          <Link to="/login" state={location.state}>
            Log in
          </Link>
        </div>
        <small className="auth-demo">
          Demo only. No information is sent to a server.
        </small>
      </form>
    </AuthShell>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const submit = (event) => {
    event.preventDefault();
    const account = readDemoUsers().find(
      (user) => user.email.toLowerCase() === email.trim().toLowerCase(),
    );
    if (!account) {
      setError("No demo account was found for that email.");
      setMessage("");
      return;
    }
    setError("");
    setMessage(
      "This is a frontend demo. Contact your StayFinder administrator to reset the demo password.",
    );
  };
  return (
    <AuthShell>
      <form className="auth-form auth-form-modern" onSubmit={submit}>
        <span className="eyebrow">ACCOUNT HELP</span>
        <h1>Forgot password?</h1>
        <p>Enter your account email to see the demo reset instructions.</p>
        <label className="auth-field">
          <span>Email address</span>
          <div className="auth-input-wrap">
            <Mail size={16} />
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </div>
        </label>
        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}
        {message && (
          <div className="auth-notice" role="status">
            {message}
          </div>
        )}
        <button className="primary-button auth-submit">
          Continue <ArrowRight size={16} />
        </button>
        <div className="auth-switch">
          <Link to="/login">Back to log in</Link>
        </div>
      </form>
    </AuthShell>
  );
}
