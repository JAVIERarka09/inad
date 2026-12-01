"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { InadLogo } from "./InadLogo";
import { useAuth } from "./AuthContext";
import { CloseIcon, MenuIcon, UserIcon } from "./Icons";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/armada", label: "Armada" },
  { href: "/harga", label: "Harga" },
  { href: "/tentang", label: "Tentang Kami" },
  { href: "/kontak", label: "Kontak" },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, hydrated, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md shadow-[0_2px_12px_rgba(15,38,71,0.04)]">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center" aria-label="INAD RENT CAR Beranda">
          <InadLogo variant="horizontal" theme="dark" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Navigasi Utama">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 text-[15px] font-medium transition-colors ${
                  active
                    ? "font-semibold text-[#1456A8]"
                    : "text-[#1E3554] hover:text-[#1456A8]"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#1456A8]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Auth / CTA */}
        <div className="hidden items-center gap-3 md:flex">
          {hydrated && user ? (
            <>
              <div className="flex items-center gap-2 rounded-lg bg-[#EAF3FB] px-3 py-1.5 text-sm font-medium text-[#0F2647]">
                <UserIcon className="h-4 w-4 text-[#1456A8]" />
                <span className="max-w-[130px] truncate">{user.nama}</span>
              </div>
              <Link
                href="/pesan"
                className="rounded-lg bg-[#1456A8] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F4488]"
              >
                Pesan Mobil
              </Link>
              <button
                type="button"
                onClick={logout}
                className="rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
              >
                Keluar
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-[#0F2647] transition hover:border-[#1456A8] hover:text-[#1456A8]"
              >
                Login
              </Link>
              <Link
                href="/daftar"
                className="rounded-lg bg-[#1456A8] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F4488]"
              >
                Daftar
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-[#0F2647] hover:bg-slate-100 md:hidden cursor-pointer"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-[#EAF3FB] font-semibold text-[#1456A8]"
                      : "text-[#1E3554] hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/pesan"
              onClick={() => setMobileOpen(false)}
              className="mt-1 rounded-lg bg-[#EAF3FB] px-3 py-2.5 text-sm font-semibold text-[#1456A8]"
            >
              Form Pemesanan Cepat
            </Link>
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
            {hydrated && user ? (
              <>
                <div className="flex items-center justify-between px-2 text-sm font-medium text-[#0F2647]">
                  <span className="flex items-center gap-2">
                    <UserIcon className="h-4 w-4 text-[#1456A8]" />
                    {user.nama}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                    className="text-xs font-semibold text-red-600 cursor-pointer"
                  >
                    Keluar
                  </button>
                </div>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-slate-300 py-2.5 text-center text-sm font-semibold text-[#0F2647]"
                >
                  Login
                </Link>
                <Link
                  href="/daftar"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-[#1456A8] py-2.5 text-center text-sm font-semibold text-white"
                >
                  Daftar
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
