"use client";

import * as React from "react";

interface User {
  email: string;
  name: string;
}

interface AuthContextValue {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  isLoginOpen: boolean;
  setLoginOpen: (open: boolean) => void;
}

const AuthContext = React.createContext<AuthContextValue | null>(null);

const DEMO_USER = { email: "demo@slaiacademy.com", password: "learnai" };

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [isLoginOpen, setLoginOpen] = React.useState(false);

  React.useEffect(() => {
    const stored = localStorage.getItem("sl-ai-academy-user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = (email: string, password: string) => {
    if (
      email === DEMO_USER.email &&
      password === DEMO_USER.password
    ) {
      const u = { email, name: "Demo Learner" };
      setUser(u);
      localStorage.setItem("sl-ai-academy-user", JSON.stringify(u));
      setLoginOpen(false);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("sl-ai-academy-user");
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isLoginOpen, setLoginOpen }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}