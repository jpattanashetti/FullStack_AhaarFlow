import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const user = await login(email, password);

      if (String(user.role).toLowerCase().includes("ngo")) {
        navigate("/ngo");
      } else {
        navigate("/donor");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Invalid email or password"
      );
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-container">
      <div className="auth-mark" aria-hidden="true">🍲</div>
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

      <p className="auth-register-link">
        Don't have an account?{" "}
        <Link to="/register">Register</Link>
      </p>
      </section>
    </div>
  );
}

export default Login;
