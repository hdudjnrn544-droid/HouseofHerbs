import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import useAuth from "./useAuth.js";
import BrutalistButton from "./BrutalistButton.jsx";

function AuthError({ children }) {
  return children ? <p className="auth-error" role="alert">{children}</p> : null;
}

function AuthServiceNotice({ error }) {
  return error ? <p className="auth-service-notice" role="status">{error}</p> : null;
}

export function LoginPage() {
  const { user, status, serviceError, signIn } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);
    try {
      await signIn({
        email: formData.get("email"),
        password: formData.get("password")
      });
      navigate("/", { replace: true });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="login-title">
        <p className="eyebrow">YOUR BOTANICAL ACCOUNT</p>
        <h1 id="login-title">Welcome back.</h1>
        <p className="auth-intro">Sign in to continue your House of Herbs journey.</p>
        <AuthServiceNotice error={status === "unavailable" ? serviceError : ""} />
        <AuthError>{error}</AuthError>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email address</label>
          <input id="login-email" name="email" type="email" autoComplete="email" required maxLength={254} />
          <label htmlFor="login-password">Password</label>
          <input id="login-password" name="password" type="password" autoComplete="current-password" required maxLength={128} />
          <BrutalistButton
            className="auth-submit"
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            secondLine={isSubmitting ? "SIGNING IN" : "LOG IN"}
          >
            MEMBER ACCESS
          </BrutalistButton>
        </form>
        <p className="auth-switch">New here? <Link to="/signup">Create an account</Link></p>
      </section>
    </main>
  );
}

export function SignupPage() {
  const { user, status, serviceError, signUp } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);
    try {
      await signUp({
        name: formData.get("name"),
        email: formData.get("email"),
        password: formData.get("password")
      });
      navigate("/", { replace: true });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="signup-title">
        <p className="eyebrow">JOIN HOUSE OF HERBS</p>
        <h1 id="signup-title">Create your account.</h1>
        <p className="auth-intro">Save your favorites and make yourself at home.</p>
        <AuthServiceNotice error={status === "unavailable" ? serviceError : ""} />
        <AuthError>{error}</AuthError>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="signup-name">Your name</label>
          <input id="signup-name" name="name" type="text" autoComplete="name" required maxLength={80} />
          <label htmlFor="signup-email">Email address</label>
          <input id="signup-email" name="email" type="email" autoComplete="email" required maxLength={254} />
          <label htmlFor="signup-password">Password</label>
          <input id="signup-password" name="password" type="password" autoComplete="new-password" required minLength={10} maxLength={128} aria-describedby="password-guidance" />
          <span id="password-guidance" className="auth-hint">Use at least 10 characters.</span>
          <BrutalistButton
            className="auth-submit"
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            secondLine={isSubmitting ? "CREATING ACCOUNT" : "SIGN UP"}
          >
            LOGIN /
          </BrutalistButton>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
      </section>
    </main>
  );
}
