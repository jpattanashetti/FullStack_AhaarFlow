
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Profile from "./pages/Profile";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import DonorDashboard from "./donor/DonorDashboard";
import AddFood from "./donor/AddFood";
import MyDonations from "./donor/MyDonations";

import NGODashboard from "./ngo/NGODashboard";
import MyRequests from "./ngo/MyRequests";

function RoleRoute({ role, children }) {
  const { user } = useAuth();
  const actualRole = String(user?.role || "").toLowerCase();
  if (!user || !localStorage.getItem("ahaarflow_token")) return <Navigate to="/login" replace />;
  if (!actualRole.includes(role)) return <Navigate to={actualRole.includes("ngo") ? "/ngo" : actualRole.includes("donor") ? "/donor" : "/"} replace />;
  return children;
}

function SignedInRoute({ children }) {
  const { user } = useAuth();
  return user && localStorage.getItem("ahaarflow_token")
    ? children
    : <Navigate to="/login" replace />;
}

function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <main>
        <Routes>
          {/* Main Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/profile" element={<SignedInRoute><Profile /></SignedInRoute>} />

          {/* Donor Pages */}
          <Route path="/donor" element={<RoleRoute role="donor"><DonorDashboard /></RoleRoute>} />
          <Route
            path="/donor/add-food"
            element={<RoleRoute role="donor"><AddFood /></RoleRoute>}
          />
          <Route
            path="/donor/my-donations"
            element={<RoleRoute role="donor"><MyDonations /></RoleRoute>}
          />

          {/* NGO Pages */}
          <Route path="/ngo" element={<RoleRoute role="ngo"><NGODashboard /></RoleRoute>} />
          <Route path="/my-requests" element={<RoleRoute role="ngo"><MyRequests /></RoleRoute>} />

          {/* Page Not Found */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
