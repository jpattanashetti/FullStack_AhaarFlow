
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ArrowUpRightIcon, BrandWheatLogo } from "./FarmIcons";

function Navbar() {
  const { user, logout } = useAuth();
  const role = String(user?.role || "").toLowerCase();
  const dashboardPath = role.includes("ngo") ? "/ngo" : role.includes("donor") ? "/donor" : "/";

  function handleLogout() {
    logout();
    // Force a fresh app mount so no protected dashboard remains on screen.
    window.location.replace("/login");
  }

  return (
    <nav className="navbar">
      <Link className="logo" to="/" aria-label="AhaarFlow home">
        <span className="logo-crest" aria-hidden="true">
          <BrandWheatLogo size={22} />
        </span>
        AhaarFlow
      </Link>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        {user ? <>
          <NavLink to={dashboardPath}>Dashboard</NavLink>
          <NavLink to="/profile" className="nav-user-profile" title="View and edit your profile"><span className="nav-user-avatar" aria-hidden="true">{String(user.name || "A").trim().split(/\s+/).slice(0,2).map(part=>part[0]).join("").toUpperCase()}</span><span className="nav-user-name">{user.name || "My profile"}</span></NavLink>
          {role.includes("donor") && <NavLink to="/donor/my-donations">My Donations</NavLink>}
          {role.includes("ngo") && <NavLink to="/my-requests">My Requests</NavLink>}
          <button type="button" className="nav-logout" onClick={handleLogout}>Sign out</button>
        </> : <>
          <NavLink to="/login">Sign in</NavLink>
          <NavLink to="/register" className="nav-register">Join AhaarFlow <ArrowUpRightIcon size={14} /></NavLink>
        </>}
      </div>
    </nav>
  );
}

export default Navbar;
