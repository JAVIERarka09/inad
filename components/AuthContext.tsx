"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { syncCustomer } from "@/lib/adminStore";

export interface UserProfile {
  nama: string;
  email: string;
  whatsapp: string;
}

interface AuthContextValue {
  user: UserProfile | null;
  hydrated: boolean;
  login: (email: string, password: string) => { ok: boolean; message?: string };
  register: (
    profile: UserProfile & { password: string }
  ) => { ok: boolean; message?: string };
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const SESSION_KEY = "inad_active_user";
const USERS_KEY = "inad_registered_users";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      if (saved) {
        setUser(JSON.parse(saved));
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  const register = (profile: UserProfile & { password: string }) => {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      const users: Array<UserProfile & { password: string }> = raw
        ? JSON.parse(raw)
        : [];

      const exists = users.some(
        (u) => u.email.toLowerCase() === profile.email.toLowerCase()
      );
      if (exists) {
        return {
          ok: false,
          message: "Email sudah terdaftar. Silakan langsung Login.",
        };
      }

      const nextUsers = [...users, profile];
      localStorage.setItem(USERS_KEY, JSON.stringify(nextUsers));

      const sessionUser: UserProfile = {
        nama: profile.nama,
        email: profile.email,
        whatsapp: profile.whatsapp,
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
      setUser(sessionUser);
      syncCustomer({
        nama: profile.nama,
        email: profile.email,
        whatsapp: profile.whatsapp,
      });
      return { ok: true };
    } catch {
      return { ok: false, message: "Gagal menyimpan akun di browser." };
    }
  };

  const login = (email: string, password: string) => {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      const users: Array<UserProfile & { password: string }> = raw
        ? JSON.parse(raw)
        : [];

      const matched = users.find(
        (u) =>
          u.email.toLowerCase() === email.toLowerCase() &&
          u.password === password
      );

      if (matched) {
        const sessionUser: UserProfile = {
          nama: matched.nama,
          email: matched.email,
          whatsapp: matched.whatsapp,
        };
        localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
        setUser(sessionUser);
        return { ok: true };
      }

      // Allow demo login if no user was registered yet or credentials match demo format
      if (users.length === 0 && email.includes("@") && password.length >= 6) {
        const derivedName = email.split("@")[0].replace(/[._-]/g, " ");
        const sessionUser: UserProfile = {
          nama: derivedName.charAt(0).toUpperCase() + derivedName.slice(1),
          email,
          whatsapp: "081234567890",
        };
        localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
        setUser(sessionUser);
        return { ok: true };
      }

      return {
        ok: false,
        message: "Email atau password tidak sesuai. Belum punya akun? Daftar dulu.",
      };
    } catch {
      return { ok: false, message: "Terjadi kendala saat login." };
    }
  };

  const logout = () => {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, hydrated, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
