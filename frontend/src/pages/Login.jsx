import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { GoogleMarkIcon, HarvestBasketIcon } from "../components/FarmIcons";

function Login() {
  const { login, loginWithGoogle, loading } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);

  function continueToDashboard(user) {
    navigate(String(user.role || "").toLowerCase().includes("ngo") ? "/ngo" : "/donor", { replace: true });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const user = await login(email, password);

      continueToDashboard(user);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Invalid email or password"
      );
    }
  }

  async function handleGoogleLogin() {
    setError("");
    setGoogleLoading(true);
    try {
      const { signInWithGoogle } = await import("../services/firebase");
      const idToken = await signInWithGoogle();
      const user = await loginWithGoogle(idToken);
      continueToDashboard(user);
    } catch (err) {
      const code = err.code || err.response?.data?.code;
      if (code === "auth/unauthorized-domain") {
        setError(
          `Google sign-in is not enabled for ${window.location.hostname}. Add this domain in Firebase Console → Authentication → Settings → Authorized domains, then try again.`
        );
      } else {
        setError(err.response?.data?.message || err.message || "Google sign-in failed. Please try again.");
      }
    } finally {
      setGoogleLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-container">
      <div className="farm-icon-badge auth-mark" aria-hidden="true">
        <HarvestBasketIcon size={30} />
      </div>
      <p className="auth-eyebrow">AHAARFLOW COMMUNITY</p>
      <h1>Welcome Back</h1>

      <p>Login to your AhaarFlow account.</p>

      <form onSubmit={handleSubmit}>
        <label className="auth-label" htmlFor="login-email">Email address</label>
        <input
          id="login-email"
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="password-field">
          <label className="auth-label" htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="button"
            className="show-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <div className="auth-divider"><span>or</span></div>
      <button
        type="button"
        className="google-signin-button"
        onClick={handleGoogleLogin}
        disabled={loading || googleLoading}
      >
        <GoogleMarkIcon size={18} />
        {googleLoading ? "Connecting to Google…" : "Continue with Google"}
      </button>

      <p className="auth-register-link">
        Don't have an account?{" "}
        <Link to="/register">Register</Link>
      </p>
      </section>
    </div>
  );
}

export default Login;
