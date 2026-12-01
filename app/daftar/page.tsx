"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { InadLogo } from "@/components/InadLogo";
import { useAuth } from "@/components/AuthContext";
import {
  CheckCircleIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  MailIcon,
  ShieldCheckIcon,
  UserIcon,
  WhatsAppIcon,
} from "@/components/Icons";

export default function DaftarPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!nama.trim()) {
      setError("Mohon masukkan nama lengkap Anda.");
      return;
    }
    if (!email.includes("@")) {
      setError("Mohon masukkan alamat email yang valid.");
      return;
    }
    if (whatsapp.replace(/[^\d]/g, "").length < 9) {
      setError("Mohon masukkan nomor WhatsApp yang valid.");
      return;
    }
    if (password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Konfirmasi password tidak sama.");
      return;
    }

    const res = register({
      nama: nama.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      password,
    });

    if (!res.ok) {
      setError(res.message || "Gagal mendaftar.");
      return;
    }

    router.push("/pesan");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F4F8FD] to-[#E6EFF9] px-4 py-8 sm:py-10">
      {/* Top Centered Logo matching mockup */}
      <div className="mx-auto mb-6 flex max-w-5xl justify-center">
        <Link href="/" aria-label="Kembali ke Beranda INAD RENT CAR">
          <InadLogo variant="stacked" theme="dark" />
        </Link>
      </div>

      <main className="mx-auto grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left White Card: Daftar Akun */}
        <div className="rounded-3xl bg-white p-7 shadow-[0_20px_50px_rgba(15,38,71,0.09)] sm:p-9 lg:col-span-6">
          <h1 className="text-2xl font-extrabold text-[#0F2647] sm:text-3xl">
            Daftar Akun
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Buat akun baru untuk mulai sewa mobil dengan mudah
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="reg-nama"
                className="mb-1 block text-xs font-bold text-[#0F2647]"
              >
                Nama Lengkap
              </label>
              <div className="relative">
                <UserIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="reg-nama"
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Masukkan nama lengkap"
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm text-[#0F2647] outline-none transition focus:border-[#1456A8] focus:ring-2 focus:ring-[#1456A8]/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="mb-1 block text-xs font-bold text-[#0F2647]"
              >
                Email
              </label>
              <div className="relative">
                <MailIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contoh@email.com"
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm text-[#0F2647] outline-none transition focus:border-[#1456A8] focus:ring-2 focus:ring-[#1456A8]/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-wa"
                className="mb-1 block text-xs font-bold text-[#0F2647]"
              >
                Nomor WhatsApp
              </label>
              <div className="relative">
                <WhatsAppIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#25D366]" />
                <input
                  id="reg-wa"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm text-[#0F2647] outline-none transition focus:border-[#1456A8] focus:ring-2 focus:ring-[#1456A8]/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-pass"
                className="mb-1 block text-xs font-bold text-[#0F2647]"
              >
                Password
              </label>
              <div className="relative">
                <LockIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="reg-pass"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-10 text-sm text-[#0F2647] outline-none transition focus:border-[#1456A8] focus:ring-2 focus:ring-[#1456A8]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label="Toggle password"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOffIcon className="h-4 w-4" />
                  ) : (
                    <EyeIcon className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-confirm"
                className="mb-1 block text-xs font-bold text-[#0F2647]"
              >
                Konfirmasi Password
              </label>
              <div className="relative">
                <LockIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="reg-confirm"
                  type={showConfirm ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi password"
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-10 text-sm text-[#0F2647] outline-none transition focus:border-[#1456A8] focus:ring-2 focus:ring-[#1456A8]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((p) => !p)}
                  aria-label="Toggle konfirmasi password"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {showConfirm ? (
                    <EyeOffIcon className="h-4 w-4" />
                  ) : (
                    <EyeIcon className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="mt-2 w-full rounded-xl bg-[#1456A8] py-3 text-base font-bold text-white shadow-md transition hover:bg-[#0F4488] cursor-pointer"
            >
              Daftar
            </button>
          </form>

          <div className="mt-5 text-center text-sm text-slate-600">
            <p>Sudah punya akun?</p>
            <Link
              href="/login"
              className="mt-0.5 inline-block font-bold text-[#0F2647] underline underline-offset-2 hover:text-[#1456A8]"
            >
              Login
            </Link>
          </div>
        </div>

        {/* Right Dark Navy Showcase Card matching mockup */}
        <div className="flex flex-col justify-between rounded-3xl bg-[#0F294A] p-7 text-white shadow-[0_20px_50px_rgba(15,38,71,0.18)] lg:col-span-6">
          <div className="flex justify-end">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white">
              <span>Armada Terpercaya</span>
              <ShieldCheckIcon className="h-4 w-4 text-sky-200" />
            </span>
          </div>

          <div className="my-5 space-y-5">
            {/* Showcase 1: Toyota Hiace */}
            <Link
              href="/armada/toyota-hiace"
              className="group block rounded-2xl bg-white/10 p-3.5 transition hover:bg-white/15"
            >
              <div className="rounded-xl bg-white p-3">
                <Image
                  src="/images/toyota-hiace.jpeg"
                  alt="Toyota Hiace"
                  width={420}
                  height={220}
                  className="mx-auto h-32 w-full object-contain transition-transform group-hover:scale-105"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs">
                <div>
                  <p className="text-sm font-extrabold text-white">Toyota Hiace</p>
                  <p className="text-sky-200">• Kapasitas 14 Penumpang</p>
                  <p className="text-sky-200">• Cocok untuk Rombongan</p>
                </div>
                <span className="rounded-lg bg-white/15 px-3 py-1.5 font-bold text-white">
                  Lihat Detail &rarr;
                </span>
              </div>
            </Link>

            {/* Showcase 2: Toyota Innova */}
            <Link
              href="/armada/toyota-innova"
              className="group block rounded-2xl bg-white/10 p-3.5 transition hover:bg-white/15"
            >
              <div className="rounded-xl bg-white p-3">
                <Image
                  src="/images/toyota%20inova.jpeg"
                  alt="Toyota Innova"
                  width={420}
                  height={220}
                  className="mx-auto h-32 w-full object-contain transition-transform group-hover:scale-105"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs">
                <div>
                  <p className="text-sm font-extrabold text-white">Toyota Innova</p>
                  <p className="text-sky-200">• Kapasitas 7 Penumpang</p>
                  <p className="text-sky-200">• Nyaman &amp; Keluarga</p>
                </div>
                <span className="rounded-lg bg-white/15 px-3 py-1.5 font-bold text-white">
                  Lihat Detail &rarr;
                </span>
              </div>
            </Link>
          </div>

          {/* Bottom 3 White Pill Badges */}
          <div className="grid grid-cols-3 gap-2.5 text-[11px] font-bold text-[#0F2647]">
            <div className="flex items-center justify-center gap-1 rounded-xl bg-white px-2 py-2.5 shadow-xs">
              <CheckCircleIcon className="h-3.5 w-3.5 shrink-0 text-[#1456A8]" />
              <span className="truncate">Cepat &amp; Mudah</span>
            </div>
            <div className="flex items-center justify-center gap-1 rounded-xl bg-white px-2 py-2.5 shadow-xs">
              <CheckCircleIcon className="h-3.5 w-3.5 shrink-0 text-[#1456A8]" />
              <span className="truncate">Harga Transparan</span>
            </div>
            <div className="flex items-center justify-center gap-1 rounded-xl bg-white px-2 py-2.5 shadow-xs">
              <CheckCircleIcon className="h-3.5 w-3.5 shrink-0 text-[#1456A8]" />
              <span className="truncate">Dukungan 24/7</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
