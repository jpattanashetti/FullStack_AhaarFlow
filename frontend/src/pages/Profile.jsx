import { useEffect, useState } from "react";
import { authAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { EditQuillIcon } from "../components/FarmIcons";

function Profile() {
  const { user, updateProfile } = useAuth();
  const [profile, setProfile] = useState(user || {});
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
    organizationName: user?.organizationName || ""
  });
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const isNgo = String(user?.role || "").toLowerCase() === "ngo";

  useEffect(() => {
    let active = true;
    authAPI.me().then(response => {
      if (!active) return;
      const details = response.data.user;
      setProfile(details);
      setForm({
        name: details.name || "",
        email: details.email || "",
        phone: details.phone || "",
        address: details.address || "",
        organizationName: details.organizationName || ""
      });
    }).catch(() => {
      if (active) setError("Your profile details could not be refreshed. You can still edit the information shown here.");
    });
    return () => { active = false; };
  }, []);

  function handleChange(event) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  }

  function startEditing() {
    setForm({
      name: profile.name || "",
      email: profile.email || "",
      phone: profile.phone || "",
      address: profile.address || "",
      organizationName: profile.organizationName || ""
    });
    setMessage("");
    setError("");
    setEditing(true);
  }

  async function saveProfile(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const updated = await updateProfile(form);
      setProfile(updated);
      setMessage("Your profile has been updated.");
      setEditing(false);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to update your profile. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const initials = (profile.name || user?.name || "A").trim().split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();

  return <main className="profile-page">
    <header className="profile-hero"><span className="profile-avatar">{initials}</span><div><span className="ngo-section-kicker">YOUR AHAARFLOW ACCOUNT</span><h1>{profile.name || user?.name || "Your profile"}</h1><p>{isNgo ? "NGO account" : "Food donor account"} · Keep your contact details up to date.</p></div>{!editing && <button className="profile-edit-button" type="button" onClick={startEditing}>Edit profile <EditQuillIcon size={15} /></button>}</header>

    {message && <p className="profile-message profile-success" role="status">{message}</p>}
    {error && <p className="profile-message profile-error" role="alert">{error}</p>}

    {!editing ? <section className="profile-details-card">
      <div className="profile-card-heading"><div><span className="ngo-section-kicker">ACCOUNT DETAILS</span><h2>Personal information</h2></div><span className="profile-role-pill">{profile.role || user?.role}</span></div>
      {isNgo && <div className="profile-detail profile-organization"><span>Organization</span><strong>{profile.organizationName || "Add your organization name"}</strong></div>}
      <div className="profile-detail-grid"><div className="profile-detail"><span>Full name</span><strong>{profile.name || "Not provided"}</strong></div><div className="profile-detail"><span>Email address</span><strong>{profile.email || "Not provided"}</strong></div><div className="profile-detail"><span>Phone number</span><strong>{profile.phone || "Not provided"}</strong></div><div className="profile-detail"><span>Address</span><strong>{profile.address || "Not provided"}</strong></div></div>
      <p className="profile-privacy-note">Your contact details help donors and NGOs coordinate food pickup and delivery.</p>
    </section> : <section className="profile-details-card profile-edit-card">
      <div className="profile-card-heading"><div><span className="ngo-section-kicker">EDIT YOUR DETAILS</span><h2>Update personal information</h2></div></div>
      <form className="profile-form" onSubmit={saveProfile}>
        {isNgo && <div className="profile-field"><label htmlFor="profile-organization">Organization name</label><input id="profile-organization" name="organizationName" value={form.organizationName} onChange={handleChange} maxLength="100" /></div>}
        <div className="profile-field"><label htmlFor="profile-name">Full name</label><input id="profile-name" name="name" value={form.name} onChange={handleChange} autoComplete="name" required /></div>
        <div className="profile-field"><label htmlFor="profile-email">Email address</label><input id="profile-email" name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" required /></div>
        <div className="profile-field"><label htmlFor="profile-phone">Phone number</label><input id="profile-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} autoComplete="tel" placeholder="Include country code, e.g. +919876543210" required /></div>
        <div className="profile-field profile-field-wide"><label htmlFor="profile-address">Address</label><textarea id="profile-address" name="address" value={form.address} onChange={handleChange} autoComplete="street-address" rows="3" required /></div>
        <div className="profile-form-actions"><button className="profile-cancel-button" type="button" onClick={() => { setEditing(false); setError(""); }}>Cancel</button><button className="profile-save-button" type="submit" disabled={saving}>{saving ? "Saving…" : "Save changes"}</button></div>
      </form>
    </section>}
  </main>;
}

export default Profile;
