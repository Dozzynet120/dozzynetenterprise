import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("dze_user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const isAuthenticated = !!user;

  const login = async ({ email, password }) => {
    // Fake auth (replace with real API later)
    if (!email || !password) throw new Error("Email and password are required.");
    const fakeUser = { email, name: email.split("@")[0] };
    localStorage.setItem("dze_user", JSON.stringify(fakeUser));
    setUser(fakeUser);
    return true;
  };

  const signup = async ({ name, email, password }) => {
    if (!name || !email || !password) throw new Error("All fields are required.");
    const fakeUser = { email, name };
    localStorage.setItem("dze_user", JSON.stringify(fakeUser));
    setUser(fakeUser);
    return true;
  };

  const logout = () => {
    localStorage.removeItem("dze_user");
    setUser(null);
  };

  const value = useMemo(() => ({ user, isAuthenticated, login, signup, logout }), [user, isAuthenticated]);

  // Keep state in sync across tabs
  useEffect(() => {
    const onStorage = () => {
      const raw = localStorage.getItem("dze_user");
      setUser(raw ? JSON.parse(raw) : null);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
