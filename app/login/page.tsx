"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { InadLogo } from "@/components/InadLogo";
import { useAuth } from "@/components/AuthContext";
import {
  ClockIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  MailIcon,
  MapPinIcon,
  ShieldCheckIcon,
} from "@/components/Icons";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetNotice, setResetNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedId = identifier.trim();

    if (!trimmedId || !password) {
      setError("Mohon isi email/username dan password Anda.");
      return;
    }

    // Cek Login khusus Admin dengan username INAD dan password j4v13r09
    if (trimmedId === "INAD") {
      if (password === "j4v13r09") {
        // Set cookie session agar sesuai dengan sistem otentikasi middleware/cookie admin
        document.cookie = "inad_admin_session=authenticated_inad_2026; path=/; max-age=86400";
        sessionStorage.setItem("inad_admin_auth", "true");
        router.push("/dashboard");
      } else {
        setError("Password Admin salah! Akses ditolak.");
      }
      return;
    }

    // Login untuk Customer biasa
    const res = login(trimmedId, password);
    if (!res.ok) {
      setError(res.message || "Gagal login. Periksa kembali email dan password.");
      return;
    }

    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#DCE8F6] via-[#E9F1FA] to-[#CFDFF2]">
      {/* Top White Header dengan Tombol Kembali ke Beranda */}
      <header className="border-b border-slate-200/70 bg-white py-3 shadow-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0F2647] transition hover:border-[#1456A8] hover:bg-[#EAF3FB] hover:text-[#1456A8] sm:text-sm"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            <span>Kembali ke Beranda</span>
          </Link>

          <Link href="/" aria-label="Kembali ke Beranda INAD RENT CAR">
            <InadLogo variant="stacked" theme="dark" />
          </Link>

          {/* Spacer penyeimbang agar logo tetap di tengah */}
          <div className="hidden w-36 sm:block" />
        </div>
      </header>

      <main className="mx-auto flex max-w-5xl items-center justify-center px-4 py-10 sm:py-14">
        <div className="grid w-full grid-cols-1 overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_rgba(15,38,71,0.14)] lg:grid-cols-12">
          {/* Left Form Card */}
          <div className="p-7 sm:p-10 lg:col-span-6">
            <h1 className="text-2xl font-extrabold text-[#0F2647] sm:text-3xl">
              Selamat Datang Kembali
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Masuk ke akun INAD RENT CAR Anda untuk melanjutkan
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="login-identifier"
                  className="mb-1.5 block text-sm font-bold text-[#0F2647]"
                >
                  Email / Username Admin
                </label>
                <div className="relative">
                  <MailIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="login-identifier"
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="masukkan email atau username"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-10 pr-4 text-sm text-[#0F2647] outline-none transition focus:border-[#1456A8] focus:bg-white focus:ring-2 focus:ring-[#1456A8]/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="mb-1.5 block text-sm font-bold text-[#0F2647]"
                >
                  Password
                </label>
                <div className="relative">
                  <LockIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="masukkan password Anda"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-10 pr-11 text-sm text-[#0F2647] outline-none transition focus:border-[#1456A8] focus:bg-white focus:ring-2 focus:ring-[#1456A8]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOffIcon className="h-4 w-4" />
                    ) : (
                      <EyeIcon className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-[#1456A8] focus:ring-[#1456A8]"
                  />
                  <span>Ingat saya</span>
                </label>

                <button
                  type="button"
                  onClick={() => setResetNotice(true)}
                  className="font-semibold text-[#1456A8] underline underline-offset-2 hover:text-[#0F4488] cursor-pointer"
                >
                  Lupa Password?
                </button>
              </div>

              {resetNotice && (
                <div className="rounded-xl border border-sky-200 bg-[#EAF3FB] px-4 py-2.5 text-xs text-[#0F2647]">
                  Silakan hubungi CS WhatsApp kami atau daftar ulang dengan
                  email baru untuk pemulihan akses akun.
                </div>
              )}

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-[#1456A8] py-3 text-base font-bold text-white shadow-md transition hover:bg-[#0F4488] cursor-pointer"
              >
                Login
              </button>
            </form>

            <div className="mt-7 text-center text-sm text-slate-600">
              <p>Belum punya akun?</p>
              <Link
                href="/daftar"
                className="mt-1 inline-block font-bold text-[#1456A8] underline underline-offset-2 hover:text-[#0F4488]"
              >
                Daftar Sekarang
              </Link>
            </div>
          </div>

          {/* Right Dark Navy Showcase Panel matching mockup */}
          <div className="flex flex-col justify-between bg-[#0F294A] p-7 text-white sm:p-9 lg:col-span-6">
            <div className="text-center">
              <h2 className="text-xl font-extrabold sm:text-2xl">
                Solusi Sewa Mobil Terpercaya
              </h2>
              <p className="mt-1 text-xs text-sky-200 sm:text-sm">
                Armada nyaman, aman, dan siap menemani perjalanan Anda
              </p>
            </div>

            <div className="my-5 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 p-4">
              <div className="grid grid-cols-2 items-end gap-2">
                <Link
                  href="/armada/toyota-hiace"
                  className="group block rounded-xl bg-white p-2 transition hover:scale-[1.03]"
                >
                  <Image
                    src="/images/toyota-hiace.jpeg"
                    alt="Toyota Hiace"
                    width={240}
                    height={140}
                    className="h-24 w-full object-contain"
                  />
                </Link>
                <Link
                  href="/armada/toyota-innova"
                  className="group block rounded-xl bg-white p-2 transition hover:scale-[1.03]"
                >
                  <Image
                    src="/images/toyota%20inova.jpeg"
                    alt="Toyota Innova"
                    width={240}
                    height={140}
                    className="h-24 w-full object-contain"
                  />
                </Link>
              </div>
            </div>

            <div className="space-y-2.5">
              <Link
                href="/armada/toyota-hiace"
                className="flex items-center justify-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <span>Toyota Hiace &bull; 14 Penumpang</span>
              </Link>
              <Link
                href="/armada/toyota-innova"
                className="flex items-center justify-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <span>Toyota Innova &bull; 7 Penumpang</span>
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 text-[11px] font-semibold">
              <div className="flex items-center justify-center gap-1.5 rounded-lg bg-white/10 px-2 py-2">
                <ShieldCheckIcon className="h-3.5 w-3.5 shrink-0 text-sky-200" />
                <span className="truncate">Aman &amp; Terpercaya</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 rounded-lg bg-white/10 px-2 py-2">
                <ClockIcon className="h-3.5 w-3.5 shrink-0 text-sky-200" />
                <span className="truncate">24/7 Layanan</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 rounded-lg bg-white/10 px-2 py-2">
                <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-sky-200" />
                <span className="truncate">Jangkauan Luas</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}