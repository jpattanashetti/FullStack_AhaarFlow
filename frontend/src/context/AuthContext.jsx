
import { createContext, useContext, useState } from "react";
import { authAPI } from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      if (!localStorage.getItem("ahaarflow_token")) {
        localStorage.removeItem("ahaarflow_user");
        return null;
      }
      return JSON.parse(
        localStorage.getItem("ahaarflow_user") || "null"
      );
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  async function login(email, password) {
    setLoading(true);

    try {
      const response = await authAPI.login({
        email,
        password
      });

      const data = response.data;
      const currentUser = data.user || data;
      const token = data.token || data.accessToken;

      if (token) {
        localStorage.setItem("ahaarflow_token", token);
      }

      localStorage.setItem(
        "ahaarflow_user",
        JSON.stringify(currentUser)
      );

      setUser(currentUser);

      return currentUser;
    } finally {
      setLoading(false);
    }
  }

  async function loginWithGoogle(idToken) {
    setLoading(true);
    try {
      const response = await authAPI.googleLogin(idToken);
      const { user: currentUser, token } = response.data;
      localStorage.setItem("ahaarflow_token", token);
      localStorage.setItem("ahaarflow_user", JSON.stringify(currentUser));
      setUser(currentUser);
      return currentUser;
    } finally {
      setLoading(false);
    }
  }

  async function register(formData) {
    setLoading(true);

    try {
      const response = await authAPI.register(formData);

      const data = response.data;
      const currentUser = data.user || data;
      const token = data.token || data.accessToken;

      if (token) {
        localStorage.setItem("ahaarflow_token", token);
      }

      if (currentUser.email || currentUser._id) {
        localStorage.setItem(
          "ahaarflow_user",
          JSON.stringify(currentUser)
        );

        setUser(currentUser);
      }

      return data;
    } finally {
      setLoading(false);
    }
  }

  async function updateProfile(profileData) {
    const response = await authAPI.updateMe(profileData);
    const currentUser = response.data.user;
    localStorage.setItem("ahaarflow_user", JSON.stringify(currentUser));
    setUser(currentUser);
    return currentUser;
  }

  function logout() {
    localStorage.removeItem("ahaarflow_token");
    localStorage.removeItem("ahaarflow_user");

    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        loginWithGoogle,
        register,
        updateProfile,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
