import { useState } from "react";
import { Link } from "react-router-dom";
import { authAPI } from "../services/api";
import { HarvestBasketIcon } from "../components/FarmIcons";

const passwordPattern = "(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9]).{8,}";

function ForgotPassword() {
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function requestCode(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await authAPI.forgotPassword(email.trim().toLowerCase());
      setMessage(response.data.message || "If an account exists, a code will be sent to your email.");
      setStep("code");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "We couldn't send a code right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function resetPassword(event) {
    event.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("The passwords don't match yet.");
      return;
    }

    setLoading(true);
    try {
      const response = await authAPI.resetPassword({
        email: email.trim().toLowerCase(),
        otp,
        password
      });
      setMessage(response.data.message || "Your password has been updated.");
      setStep("complete");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "We couldn't reset your password. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function resendCode() {
    setError("");
    setLoading(true);
    try {
      const response = await authAPI.forgotPassword(email.trim().toLowerCase());
      setMessage(response.data.message || "If an account exists, a new code will be sent.");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "We couldn't send another code right now.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-container forgot-card">
        <div className="farm-icon-badge auth-mark" aria-hidden="true">
          <HarvestBasketIcon size={30} />
        </div>
        <p className="auth-eyebrow">ACCOUNT RECOVERY</p>
        {step === "email" && (
          <>
            <h1>Forgot password?</h1>
            <p>Enter the email linked to your AhaarFlow account and we’ll send you a one-time code.</p>
            <form onSubmit={requestCode}>
              <label className="auth-label" htmlFor="recovery-email">Email address</label>
              <input id="recovery-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={event => setEmail(event.target.value)} required />
              {error && <p className="error-message" role="alert">{error}</p>}
              <button type="submit" disabled={loading}>{loading ? "Sending code…" : "Send verification code"}</button>
            </form>
          </>
        )}

        {step === "code" && (
          <>
            <h1>Check your email</h1>
            <p className="forgot-description">Enter the 6-digit code sent to <strong>{email}</strong>, then choose a new password.</p>
            <p className="forgot-status" role="status">{message} Codes expire after 10 minutes.</p>
            <form onSubmit={resetPassword}>
              <label className="auth-label" htmlFor="recovery-code">Email verification code</label>
              <input id="recovery-code" className="otp-input" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} placeholder="000000" value={otp} onChange={event => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))} required />
              <label className="auth-label" htmlFor="new-password">New password</label>
              <input id="new-password" type="password" autoComplete="new-password" minLength={8} pattern={passwordPattern} title="Use 8+ characters with uppercase and lowercase letters, a number, and a symbol." placeholder="Create a strong password" value={password} onChange={event => setPassword(event.target.value)} required />
              <label className="auth-label" htmlFor="confirm-password">Confirm new password</label>
              <input id="confirm-password" type="password" autoComplete="new-password" minLength={8} placeholder="Enter the password again" value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} required />
              {error && <p className="error-message" role="alert">{error}</p>}
              <button type="submit" disabled={loading}>{loading ? "Updating password…" : "Update password"}</button>
            </form>
            <div className="forgot-actions">
              <button type="button" className="forgot-text-button" onClick={resendCode} disabled={loading}>Resend code</button>
              <button type="button" className="forgot-text-button" onClick={() => { setStep("email"); setError(""); setMessage(""); setOtp(""); }} disabled={loading}>Change email</button>
            </div>
          </>
        )}

        {step === "complete" && (
          <div className="forgot-complete" role="status">
            <span className="forgot-complete-icon" aria-hidden="true">✓</span>
            <h1>Password updated</h1>
            <p>{message}</p>
            <Link className="forgot-primary-link" to="/login">Back to sign in</Link>
          </div>
        )}

        {step !== "complete" && <p className="auth-register-link"><Link to="/login">← Back to sign in</Link></p>}
      </section>
    </div>
  );
}

export default ForgotPassword;
