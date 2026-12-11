
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  CheckLeafIcon,
  HarvestBasketIcon,
  NgoCommunityIcon,
  SproutLeafIcon
} from "../components/FarmIcons";

function Register() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    role: "donor"
  });

  const [countryCode, setCountryCode] = useState("+91");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    const value = e.target.name === "phone"
      ? e.target.value.replace(/\D/g, "")
      : e.target.value;

    setFormData({
      ...formData,
      [e.target.name]: value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const registrationData = {
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: `${countryCode}${formData.phone}`,
        address: formData.address.trim()
      };

      const response = await register(registrationData);
      const user = response.user || response;

      setSuccess("Your account has been created successfully!");

      navigate(
        String(user.role || "donor").toLowerCase().includes("ngo")
          ? "/ngo"
          : "/donor",
        { replace: true }
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        (err.response
          ? "We couldn't create your account right now. Please try again in a moment."
          : "AhaarFlow can't reach its server. Start the backend and make sure its MongoDB Atlas connection is available.")
      );
    }
  }

  return (
    <div className="register-page">
      <div className="register-card">
        <div className="register-heading">
          <div className="farm-icon-badge farm-icon-sage register-logo" aria-hidden="true">
            <SproutLeafIcon size={32} />
          </div>
          <h1>Join AhaarFlow</h1>
          <p>Share food, spread hope, and make a difference.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="register-form-grid">
            <div className="register-field">
              <label htmlFor="register-name">Full Name</label>
              <input
                id="register-name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>

            <div className="register-field">
              <label htmlFor="register-email">Email Address</label>
              <input
                id="register-email"
                type="email"
                name="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="register-field full-width">
              <label htmlFor="register-phone">Phone Number</label>
              <div className="phone-input-group">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  aria-label="Country calling code"
                >
                  <option value="+91">India +91</option>
                  <option value="+1">United States +1</option>
                  <option value="+44">United Kingdom +44</option>
                  <option value="+61">Australia +61</option>
                  <option value="+971">UAE +971</option>
                  <option value="+65">Singapore +65</option>
                  <option value="+60">Malaysia +60</option>
                  <option value="+94">Sri Lanka +94</option>
                  <option value="+977">Nepal +977</option>
                  <option value="+880">Bangladesh +880</option>
                  <option value="+49">Germany +49</option>
                  <option value="+33">France +33</option>
                  <option value="+81">Japan +81</option>
                  <option value="+86">China +86</option>
                  <option value="+27">South Africa +27</option>
                  <option value="+64">New Zealand +64</option>
                </select>

                <input
                  id="register-phone"
                  type="tel"
                  name="phone"
                  placeholder="e.g. 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel-national"
                  inputMode="tel"
                  minLength="8"
                  maxLength="15"
                  pattern="[0-9]{8,15}"
                  title="Enter 8 to 15 digits, without spaces."
                  required
                />
              </div>
            </div>

            <div className="register-field full-width">
              <label htmlFor="register-address">Address</label>
              <textarea
                id="register-address"
                name="address"
                placeholder="Enter your address"
                value={formData.address}
                onChange={handleChange}
                rows="3"
                required
              />
            </div>

            <div className="register-field full-width">
              <label htmlFor="register-password">Password</label>
              <div className="register-password">
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a strong password (8+ characters)"
                  value={formData.password}
                  onChange={handleChange}
                  minLength="8"
                  pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}"
                  title="Use at least 8 characters, including uppercase and lowercase letters, a number, and a symbol."
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <small className="password-hint">At least 8 characters, with uppercase and lowercase letters, a number, and a symbol.</small>
            </div>
          </div>

          <div className="account-type-section">
            <label className="account-type-title">Choose Your Account Type</label>
            <div className="account-type-options">
              <button
                type="button"
                className={`account-type-card ${formData.role === "donor" ? "selected" : ""}`}
                onClick={() => setFormData({ ...formData, role: "donor" })}
                aria-pressed={formData.role === "donor"}
              >
                <span className="farm-icon-badge account-type-icon" aria-hidden="true">
                  <HarvestBasketIcon size={26} />
                </span>
                <strong>Food Donor</strong>
                <small>Donate surplus food</small>
                <span className="account-check">
                  {formData.role === "donor" ? <><CheckLeafIcon size={14} /> Selected</> : "Choose"}
                </span>
              </button>

              <button
                type="button"
                className={`account-type-card ${formData.role === "ngo" ? "selected" : ""}`}
                onClick={() => setFormData({ ...formData, role: "ngo" })}
                aria-pressed={formData.role === "ngo"}
              >
                <span className="farm-icon-badge farm-icon-sage account-type-icon" aria-hidden="true">
                  <NgoCommunityIcon size={26} />
                </span>
                <strong>NGO</strong>
                <small>Request food donations</small>
                <span className="account-check">
                  {formData.role === "ngo" ? <><CheckLeafIcon size={14} /> Selected</> : "Choose"}
                </span>
              </button>
            </div>
          </div>

          {error && <p className="register-error" role="alert">{error}</p>}
          {success && <p className="register-success" role="status">{success}</p>}

          <button
            type="submit"
            className="register-submit-button"
            disabled={loading}
          >
            {loading ? "Creating your account..." : "Create my account"}
          </button>
        </form>

        <p className="register-login-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>

        <div className="register-bottom-text">
          Together, let's reduce food waste.
        </div>
      </div>
    </div>
  );
}

export default Register;
