"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { adminLogin } from "@/lib/adminStore";
import { EyeIcon, EyeOffIcon, LockIcon, UserIcon } from "@/components/Icons";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const res = adminLogin(username, password);
    if (!res.ok) {
      setError(
        res.message ||
          "Username atau password salah! Hanya pemilik/admin yang dapat masuk."
      );
      return;
    }

    router.push("/admin");
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0D1630] px-4 py-10 text-white">
      {/* Subtle diagonal dark geometric ribbons matching the mockup */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-35deg, #162347 0px, #162347 90px, #0B1228 90px, #0B1228 180px)",
        }}
      />

      <div className="relative z-10 w-full max-w-[440px] rounded-2xl border border-white/10 bg-[#182444]/95 p-8 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-10">
        {/* Top Diamond Logo */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center">
            <svg
              viewBox="0 0 64 64"
              fill="none"
              className="h-11 w-11 text-[#4E74D6]"
              aria-hidden="true"
            >
              <path
                d="M32 6 L58 32 L32 58 L6 32 Z"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <path
                d="M22 25 H42 L46 31 L32 45 L18 31 Z"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M18 31 H46 M26 25 L32 45 L38 25"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
          </div>
          <p className="mt-1.5 text-sm font-extrabold tracking-[0.18em] text-[#5C7FD6]">
            INAD RENT CAR
          </p>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white">
            Login Admin
          </h1>
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
            <LockIcon className="h-3.5 w-3.5 text-slate-400" />
            <span>Aman &amp; Terproteksi</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label
              htmlFor="admin-username"
              className="mb-1.5 block text-xs font-bold text-slate-200"
            >
              Username
            </label>
            <div className="relative">
              <UserIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300" />
              <input
                id="admin-username"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                className="w-full rounded-xl border border-slate-500/40 bg-[#121C36] py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 outline-none transition focus:border-[#4E74D6] focus:ring-2 focus:ring-[#4E74D6]/30"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-bold text-slate-200"
            >
              Password
            </label>
            <div className="relative">
              <LockIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300" />
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full rounded-xl border border-slate-500/40 bg-[#121C36] py-3 pl-10 pr-11 text-sm text-white placeholder:text-slate-400 outline-none transition focus:border-[#4E74D6] focus:ring-2 focus:ring-[#4E74D6]/30"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white cursor-pointer"
              >
                {showPassword ? (
                  <EyeOffIcon className="h-4 w-4" />
                ) : (
                  <EyeIcon className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-400/50 bg-red-500/20 px-4 py-3 text-xs font-semibold text-red-100"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#3D66C4] py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#3257AC] cursor-pointer"
          >
            Masuk Dashboard
          </button>
        </form>

        <div className="mt-6 flex flex-col items-center gap-3 text-center">
          <p className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
            <LockIcon className="h-3 w-3" />
            <span>Dilindungi sistem keamanan INAD RENT CAR</span>
          </p>
          <Link
            href="/"
            className="text-xs font-semibold text-sky-300 transition hover:text-white hover:underline"
          >
            &larr; Kembali ke Website Customer
          </Link>
        </div>
      </div>
    </div>
  );
}
