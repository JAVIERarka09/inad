"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AdminOrder,
  adminLogout,
  getOrders,
  isAdminLoggedIn,
} from "@/lib/adminStore";
import {
  CarIcon,
  CloseIcon,
  CogIcon,
  MenuIcon,
  UserIcon,
  UsersIcon,
} from "@/components/Icons";

interface AdminShellProps {
  title: string;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  children: React.ReactNode;
}

const SIDEBAR_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: "dashboard" },
  { href: "/admin/armada", label: "Armada", icon: "armada" },
  { href: "/admin/pesanan", label: "Pesanan", icon: "pesanan" },
  { href: "/admin/pelanggan", label: "Pelanggan", icon: "pelanggan" },
  { href: "/admin/laporan", label: "Laporan", icon: "laporan" },
  { href: "/admin/pengaturan", label: "Pengaturan", icon: "pengaturan" },
];

function SidebarIcon({ type }: { type: string }) {
  switch (type) {
    case "dashboard":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
      );
    case "armada":
      return <CarIcon className="h-5 w-5" />;
    case "pesanan":
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="14" height="18" x="5" y="3" rx="2" />
          <line x1="9" x2="15" y1="8" y2="8" />
          <line x1="9" x2="15" y1="12" y2="12" />
          <line x1="9" x2="13" y1="16" y2="16" />
        </svg>
      );
    case "pelanggan":
      return <UsersIcon className="h-5 w-5" />;
    case "laporan":
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" x2="18" y1="20" y2="10" />
          <line x1="12" x2="12" y1="20" y2="4" />
          <line x1="6" x2="6" y1="20" y2="14" />
        </svg>
      );
    default:
      return <CogIcon className="h-5 w-5" />;
  }
}

export function AdminShell({
  title,
  searchQuery = "",
  onSearchChange,
  children,
}: AdminShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [pendingOrders, setPendingOrders] = useState<AdminOrder[]>([]);
  const [showNotif, setShowNotif] = useState(false);

  useEffect(() => {
    if (!isAdminLoggedIn()) {
      router.replace("/admin/login");
      return;
    }
    setAuthorized(true);
    const orders = getOrders();
    setPendingOrders(orders.filter((o) => o.status === "Menunggu"));
  }, [router, pathname]);

  const handleLogout = () => {
    adminLogout();
    router.push("/admin/login");
  };

  const isNavActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  if (!authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F7FB] text-sm font-semibold text-slate-500">
        Memeriksa akses Admin INAD RENT CAR...
      </div>
    );
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#132242] text-white">
      <div>
        {/* Brand Header */}
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4E74D6]/20 text-[#5B8AF0]">
            <svg viewBox="0 0 64 64" fill="none" className="h-7 w-7">
              <path
                d="M32 6 L58 32 L32 58 L6 32 Z"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <path
                d="M22 25 H42 L46 31 L32 45 L18 31 Z"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="leading-tight">
            <p className="text-sm font-extrabold tracking-wide text-white">
              INAD RENT CAR
            </p>
            <p className="text-[10px] font-semibold tracking-wider text-sky-300/80">
              RENT CAR MANAGEMENT
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="mt-4 space-y-1.5 px-3" aria-label="Menu Admin">
          {SIDEBAR_ITEMS.map((item) => {
            const active = isNavActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileSidebar(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-[#4A7CE0] text-white shadow-md"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <SidebarIcon type={item.icon} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mx-4 mt-6 rounded-xl border border-white/10 bg-white/5 p-3">
          <Link
            href="/"
            className="block text-center text-xs font-semibold text-sky-200 transition hover:text-white"
          >
            &larr; Lihat Website Customer
          </Link>
        </div>
      </div>

      {/* Bottom Admin Profile + Logout */}
      <div className="border-t border-white/10 p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-sky-200">
              <UserIcon className="h-5 w-5" />
            </div>
            <div className="truncate leading-tight">
              <p className="text-xs font-bold text-white">Admin (INAD)</p>
              <p className="truncate text-[10px] text-slate-300">
                admin@inadrentcar.com
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-200 transition hover:bg-white/10 hover:text-white cursor-pointer"
          >
            Keluar
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F4F7FB]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{sidebarContent}</aside>

      {/* Mobile Sidebar Drawer */}
      {mobileSidebar && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileSidebar(false)}
          />
          <aside className="relative z-10 w-64">{sidebarContent}</aside>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-4 border-b border-slate-200/80 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebar((p) => !p)}
              className="rounded-lg p-2 text-[#0F2647] hover:bg-slate-100 lg:hidden cursor-pointer"
              aria-label="Toggle Menu Admin"
            >
              {mobileSidebar ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>
            <h1 className="text-xl font-extrabold text-[#0F2647] sm:text-2xl">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            {onSearchChange && (
              <div className="relative hidden sm:block">
                <svg
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Cari pesanan, pelanggan..."
                  className="w-60 rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-[#0F2647] outline-none transition focus:border-[#1456A8] focus:bg-white md:w-72"
                />
              </div>
            )}

            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowNotif((prev) => !prev)}
                aria-label="Notifikasi pesanan masuk"
                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 cursor-pointer"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                </svg>
                {pendingOrders.length > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                    {pendingOrders.length}
                  </span>
                )}
              </button>

              {showNotif && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <p className="text-xs font-extrabold text-[#0F2647]">
                      Pesanan Menunggu Konfirmasi
                    </p>
                    <Link
                      href="/admin/pesanan"
                      onClick={() => setShowNotif(false)}
                      className="text-[11px] font-bold text-[#1456A8] hover:underline"
                    >
                      Lihat Semua
                    </Link>
                  </div>
                  <div className="mt-2 max-h-60 space-y-2 overflow-y-auto">
                    {pendingOrders.length === 0 ? (
                      <p className="py-3 text-center text-xs text-slate-500">
                        Semua pesanan sudah diproses.
                      </p>
                    ) : (
                      pendingOrders.map((order) => (
                        <Link
                          key={order.id}
                          href={`/admin/pesanan/${order.id}`}
                          onClick={() => setShowNotif(false)}
                          className="block rounded-xl bg-slate-50 p-2.5 text-xs transition hover:bg-[#EAF3FB]"
                        >
                          <p className="font-bold text-[#0F2647]">
                            {order.customerName}
                          </p>
                          <p className="text-slate-600">
                            {order.carName} &bull; {order.displayDate}
                          </p>
                        </Link>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Admin Pill */}
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#132242] text-white">
                <UserIcon className="h-4 w-4" />
              </div>
              <span className="hidden text-xs font-bold text-[#0F2647] sm:inline">
                Admin
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
