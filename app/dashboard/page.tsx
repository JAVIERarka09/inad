"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AdminCustomer,
  AdminFleetItem,
  AdminOrder,
  FleetStatus,
  INITIAL_CUSTOMERS,
  INITIAL_ORDERS,
  OrderStatus,
  adminLogout,
  deleteFleetItem,
  getAdminCustomers,
  getAdminFleet,
  getOrders,
  isAdminLoggedIn,
  toggleFleetStatus,
  updateOrderStatus,
  upsertFleetItem,
} from "@/lib/adminStore";
import { formatRupiah } from "@/lib/cars";
import { readAndCompressImage } from "@/lib/imageUpload";
import { WeeklyRevenueChart } from "@/components/admin/WeeklyRevenueChart";
import {
  CarIcon,
  CheckCircleIcon,
  ClockIcon,
  CloseIcon,
  CogIcon,
  UserIcon,
  UsersIcon,
  WhatsAppIcon,
} from "@/components/Icons";

type MenuTab =
  | "Dashboard"
  | "Armada"
  | "Pesanan"
  | "Pelanggan"
  | "Laporan"
  | "Pengaturan";

const PRESET_IMAGES = [
  { label: "Toyota Hiace", value: "/images/toyota-hiace.jpeg" },
  { label: "Toyota Innova", value: "/images/toyota%20inova.jpeg" },
  { label: "Toyota Avanza", value: "/images/avanza.jpeg" },
  { label: "Toyota Alphard", value: "/images/Toyota%20Alphard%20Hybrid.jpeg" },
  { label: "Toyota Fortuner", value: "/images/Toyota%20Fortuner%20Legender%20Exterior.jpeg" },
  { label: "Honda Brio", value: "/images/honda%20brio.jpeg" },
  { label: "Suzuki Ertiga", value: "/images/ertiga.jpeg" },
];

const EMPTY_CAR_FORM = {
  slug: "",
  name: "",
  category: "MPV Keluarga",
  plateNumber: "",
  seats: "7",
  transmission: "Automatic" as "Manual" | "Automatic",
  priceDaily: "",
  priceWeekly: "",
  priceMonthly: "",
  totalUnits: "2",
  availableUnits: "2",
  status: "Ready" as FleetStatus,
  image: "/images/avanza.jpeg",
};

function statusBadgeDesktop(status: OrderStatus) {
  switch (status) {
    case "Selesai":
      return "bg-emerald-500 text-white";
    case "Berlangsung":
      return "bg-[#3B82F6] text-white";
    case "Menunggu":
      return "bg-amber-400 text-amber-950";
    default:
      return "bg-rose-500 text-white";
  }
}

function statusPillMobile(status: OrderStatus) {
  switch (status) {
    case "Selesai":
      return "bg-emerald-500/90 text-white";
    case "Berlangsung":
      return "bg-[#4A80E8] text-white";
    case "Menunggu":
      return "bg-amber-400 text-amber-950";
    default:
      return "bg-rose-500 text-white";
  }
}

export default function DashboardPage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuTab>("Dashboard");
  const [search, setSearch] = useState("");
  const [showNotif, setShowNotif] = useState(false);

  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [fleet, setFleet] = useState<AdminFleetItem[]>([]);
  const [customers, setCustomers] = useState<AdminCustomer[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const [orderStatusFilter, setOrderStatusFilter] = useState<"Semua" | OrderStatus>("Semua");

  // Armada form state
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [carForm, setCarForm] = useState(EMPTY_CAR_FORM);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [armadaNotice, setArmadaNotice] = useState<string | null>(null);
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState<string | null>(null);

  useEffect(() => {
    if (!isAdminLoggedIn()) {
      router.replace("/admin/login");
      return;
    }
    setAuthorized(true);
    setOrders(getOrders());
    setFleet(getAdminFleet());
    setCustomers(getAdminCustomers());
  }, [router]);

  const handleLogout = () => {
    adminLogout();
    router.push("/admin/login");
  };

  const totalOrdersCount = useMemo(() => {
    const extra = Math.max(0, orders.length - INITIAL_ORDERS.length);
    return 248 + extra;
  }, [orders.length]);

  const fleetStats = useMemo(() => {
    const totalUnits = fleet.reduce((acc, item) => acc + item.totalUnits, 0);
    const availableUnits = fleet.reduce(
      (acc, item) => acc + item.availableUnits,
      0
    );
    return {
      totalUnits: totalUnits || fleet.length,
      availableUnits,
    };
  }, [fleet]);

  const activeCustomersCount = useMemo(() => {
    const extra = Math.max(0, customers.length - INITIAL_CUSTOMERS.length);
    return 89 + extra;
  }, [customers.length]);

  const pendingOrders = useMemo(
    () => orders.filter((o) => o.status === "Menunggu"),
    [orders]
  );

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      const matchStatus =
        orderStatusFilter === "Semua" || o.status === orderStatusFilter;
      const matchSearch =
        !q ||
        o.customerName.toLowerCase().includes(q) ||
        o.carName.toLowerCase().includes(q) ||
        o.id.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [orders, search, orderStatusFilter]);

  const filteredFleet = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return fleet;
    return fleet.filter(
      (car) =>
        car.name.toLowerCase().includes(q) ||
        car.plateNumber.toLowerCase().includes(q) ||
        car.category.toLowerCase().includes(q)
    );
  }, [fleet, search]);

  const handleCycleOrderStatus = (order: AdminOrder) => {
    const seq: OrderStatus[] = ["Menunggu", "Berlangsung", "Selesai"];
    const next = seq[(seq.indexOf(order.status) + 1) % seq.length];
    setOrders(updateOrderStatus(order.id, next));
    setFleet(getAdminFleet());
  };

  const handleSetOrderStatus = (id: string, status: OrderStatus) => {
    const updated = updateOrderStatus(id, status);
    setOrders(updated);
    setFleet(getAdminFleet());
    if (selectedOrder?.id === id) {
      const refreshed = updated.find((o) => o.id === id) ?? null;
      setSelectedOrder(refreshed);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const compressed = await readAndCompressImage(file);
      setCarForm((prev) => ({ ...prev, image: compressed }));
    } catch {
      setArmadaNotice("Gagal memproses foto yang diupload.");
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSaveCar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!carForm.name.trim() || !carForm.priceDaily) return;

    const daily = Math.max(50000, Number(carForm.priceDaily) || 350000);
    const weekly = Number(carForm.priceWeekly) || daily * 6;
    const monthly = Number(carForm.priceMonthly) || daily * 22;
    const total = Math.max(1, Number(carForm.totalUnits) || 1);
    const avail = Math.min(
      total,
      Math.max(0, Number(carForm.availableUnits) || 0)
    );

    const slug =
      editingSlug ||
      `${carForm.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")}-${Date.now().toString().slice(-4)}`;

    const existingItem = editingSlug
      ? fleet.find((f) => f.slug === editingSlug)
      : undefined;

    const newItem: AdminFleetItem = {
      slug,
      name: carForm.name.trim(),
      category: carForm.category,
      plateNumber: carForm.plateNumber.trim() || "B 1024 IN",
      seats: Math.max(2, Number(carForm.seats) || 7),
      transmission: carForm.transmission,
      priceDaily: daily,
      priceWeekly: weekly,
      priceMonthly: monthly,
      totalUnits: total,
      availableUnits: avail,
      status: carForm.status,
      image: carForm.image || "/images/avanza.jpeg",
      featured: existingItem ? existingItem.featured : true,
    };

    setFleet(upsertFleetItem(newItem));
    setArmadaNotice(
      editingSlug
        ? `Unit "${newItem.name}" berhasil diperbarui.`
        : `Unit "${newItem.name}" berhasil ditambahkan ke armada.`
    );
    setEditingSlug(null);
    setCarForm(EMPTY_CAR_FORM);
    setTimeout(() => setArmadaNotice(null), 3500);
  };

  const handleStartEditCar = (car: AdminFleetItem) => {
    setEditingSlug(car.slug);
    setCarForm({
      slug: car.slug,
      name: car.name,
      category: car.category,
      plateNumber: car.plateNumber,
      seats: String(car.seats),
      transmission: car.transmission,
      priceDaily: String(car.priceDaily),
      priceWeekly: String(car.priceWeekly),
      priceMonthly: String(car.priceMonthly),
      totalUnits: String(car.totalUnits),
      availableUnits: String(car.availableUnits),
      status: car.status,
      image: car.image,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteCar = (slug: string) => {
    const target = fleet.find((f) => f.slug === slug);
    setFleet(deleteFleetItem(slug));
    setConfirmDeleteSlug(null);
    if (editingSlug === slug) {
      setEditingSlug(null);
      setCarForm(EMPTY_CAR_FORM);
    }
    if (target) {
      setArmadaNotice(`Unit "${target.name}" berhasil dihapus dari armada.`);
      setTimeout(() => setArmadaNotice(null), 3000);
    }
  };

  if (!authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F7FB] text-sm font-semibold text-slate-500">
        Memuat Dashboard Admin INAD RENT CAR...
      </div>
    );
  }

  const sidebarMenus: MenuTab[] = [
    "Dashboard",
    "Armada",
    "Pesanan",
    "Pelanggan",
    "Laporan",
    "Pengaturan",
  ];

  const renderIcon = (menu: MenuTab, cls = "w-5 h-5") => {
    switch (menu) {
      case "Dashboard":
        return (
          <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
          </svg>
        );
      case "Armada":
        return <CarIcon className={cls} />;
      case "Pesanan":
        return (
          <svg
            className={cls}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect width="14" height="18" x="5" y="3" rx="2" />
            <line x1="9" x2="15" y1="8" y2="8" />
            <line x1="9" x2="15" y1="12" y2="12" />
            <line x1="9" x2="13" y1="16" y2="16" />
          </svg>
        );
      case "Pelanggan":
        return <UsersIcon className={cls} />;
      case "Laporan":
        return (
          <svg
            className={cls}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="18" x2="18" y1="20" y2="10" />
            <line x1="12" x2="12" y1="20" y2="4" />
            <line x1="6" x2="6" y1="20" y2="14" />
          </svg>
        );
      default:
        return <CogIcon className={cls} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F3F6FB] text-[#0F2647] pb-20 lg:pb-0">
      {/* ================= DESKTOP SIDEBAR ================= */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between bg-[#132242] text-white sticky top-0 h-screen">
        <div>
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
              <p className="text-sm font-extrabold tracking-wide">
                INAD RENT CAR
              </p>
              <p className="text-[10px] font-semibold tracking-wider text-sky-300/80">
                RENT CAR MANAGEMENT
              </p>
            </div>
          </div>

          <nav className="mt-4 space-y-1.5 px-3" aria-label="Menu Sidebar">
            {sidebarMenus.map((menu) => (
              <button
                key={menu}
                type="button"
                onClick={() => setActiveMenu(menu)}
                className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition cursor-pointer ${
                  activeMenu === menu
                    ? "bg-[#4A7CE0] text-white shadow-md"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {renderIcon(menu)}
                <span>{menu}</span>
              </button>
            ))}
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

        <div className="border-t border-white/10 p-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-sky-200">
              <UserIcon className="h-5 w-5" />
            </div>
            <div className="truncate leading-tight">
              <p className="text-xs font-bold text-white">Admin</p>
              <p className="truncate text-[10px] text-slate-300">
                admin@inadrentcar.com
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="text-xs font-bold text-slate-200 hover:text-rose-300 cursor-pointer"
          >
            Keluar
          </button>
        </div>
      </aside>

      {/* ================= MOBILE TOP HEADER (Matches Mobile Mockup) ================= */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-40 flex items-center justify-between bg-[#132242] px-4 py-3 text-white shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-sky-200">
            <CarIcon className="h-5 w-5" />
          </div>
          <div className="leading-none">
            <p className="text-sm font-extrabold tracking-wide">INAD</p>
            <p className="text-[9px] font-semibold tracking-[0.2em] text-sky-200">
              RENT CAR
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowNotif((prev) => !prev)}
            className="relative rounded-full p-2 hover:bg-white/10 cursor-pointer"
            aria-label="Notifikasi"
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
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveMenu("Pengaturan")}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 cursor-pointer"
            aria-label="Profil Admin"
          >
            <UserIcon className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* ================= MAIN CONTENT ================= */}
      <div className="flex min-w-0 flex-1 flex-col pt-16 lg:pt-0">
        {/* Desktop Top Bar */}
        <header className="hidden lg:flex h-[74px] items-center justify-between border-b border-slate-200/80 bg-white px-8 sticky top-0 z-30">
          <h1 className="text-2xl font-extrabold text-[#0F2647]">
            {activeMenu}
          </h1>

          <div className="flex items-center gap-4">
            <div className="relative">
              <svg
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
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
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari pesanan, pelanggan..."
                className="w-64 rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-[#1456A8] focus:bg-white"
              />
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowNotif((prev) => !prev)}
                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer"
                aria-label="Notifikasi"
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
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                    {pendingOrders.length}
                  </span>
                )}
              </button>

              {showNotif && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl z-50">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-xs font-extrabold text-[#0F2647]">
                      Menunggu Konfirmasi ({pendingOrders.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveMenu("Pesanan");
                        setShowNotif(false);
                      }}
                      className="text-[11px] font-bold text-[#1456A8] cursor-pointer"
                    >
                      Lihat Semua
                    </button>
                  </div>
                  <div className="mt-2 max-h-56 space-y-2 overflow-y-auto">
                    {pendingOrders.length === 0 ? (
                      <p className="py-3 text-center text-xs text-slate-400">
                        Tidak ada pesanan menunggu.
                      </p>
                    ) : (
                      pendingOrders.map((o) => (
                        <button
                          key={o.id}
                          type="button"
                          onClick={() => {
                            setSelectedOrder(o);
                            setActiveMenu("Pesanan");
                            setShowNotif(false);
                          }}
                          className="w-full rounded-xl bg-slate-50 p-2.5 text-left text-xs hover:bg-[#EAF3FB] cursor-pointer"
                        >
                          <p className="font-bold text-[#0F2647]">
                            {o.customerName}
                          </p>
                          <p className="text-slate-600">
                            {o.carName} &bull; {o.displayDate}
                          </p>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0F2647]">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#132242] text-white">
                <UserIcon className="h-4 w-4" />
              </span>
              <span>Admin</span>
            </div>
          </div>
        </header>

        {/* Mobile Greeting & Quick Menu Chips */}
        <div className="px-4 pt-5 lg:hidden">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-extrabold text-[#0F2647]">
                Halo, Admin
              </h1>
              <p className="text-xs text-slate-500">
                Selamat datang, berikut ringkasan hari ini
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveMenu("Laporan")}
              className="rounded-lg bg-[#EAF3FB] px-3 py-1.5 text-xs font-bold text-[#1456A8] cursor-pointer"
            >
              Laporan
            </button>
          </div>

          <div className="relative mt-3">
            <svg
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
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
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari pesanan, pelanggan, mobil..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#1456A8]"
            />
          </div>
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {/* ================= TAB: DASHBOARD ================= */}
          {activeMenu === "Dashboard" && (
            <div className="space-y-6">
              {/* 4 Stat Cards (2x2 on mobile, 4 cols on desktop) */}
              <div className="grid grid-cols-2 gap-3.5 sm:gap-5 xl:grid-cols-4">
                <button
                  type="button"
                  onClick={() => setActiveMenu("Pesanan")}
                  className="rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-[0_6px_24px_rgba(15,38,71,0.05)] transition hover:-translate-y-0.5 hover:shadow-md lg:p-6 lg:text-center cursor-pointer"
                >
                  <div className="flex items-center justify-between lg:justify-center">
                    <span className="text-xs font-semibold text-slate-500 lg:hidden">
                      Total Pesanan
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2F75DF] text-white lg:h-12 lg:w-12">
                      {renderIcon("Pesanan", "h-5 w-5 lg:h-6 lg:w-6")}
                    </div>
                  </div>
                  <p className="mt-3 hidden text-sm font-medium text-slate-600 lg:block">
                    Total Pesanan
                  </p>
                  <p className="mt-1.5 text-2xl font-extrabold text-[#0F2647] lg:text-3xl">
                    {totalOrdersCount}
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold text-emerald-600 lg:text-xs">
                    &#8599; +12% dari bulan lalu
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveMenu("Laporan")}
                  className="rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-[0_6px_24px_rgba(15,38,71,0.05)] transition hover:-translate-y-0.5 hover:shadow-md lg:p-6 lg:text-center cursor-pointer"
                >
                  <div className="flex items-center justify-between lg:justify-center">
                    <span className="text-xs font-semibold text-slate-500 lg:hidden">
                      Pendapatan
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#27A664] text-white lg:h-12 lg:w-12">
                      <svg
                        className="h-5 w-5 lg:h-6 lg:w-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <rect width="20" height="12" x="2" y="6" rx="2" />
                        <circle cx="12" cy="12" r="2.5" />
                      </svg>
                    </div>
                  </div>
                  <p className="mt-3 hidden text-sm font-medium text-slate-600 lg:block">
                    Pendapatan Hari Ini
                  </p>
                  <p className="mt-1.5 text-2xl font-extrabold text-[#0F2647] lg:text-3xl">
                    Rp 4.5jt
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold text-emerald-600 lg:text-xs">
                    &#8599; +8.2% dari kemarin
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveMenu("Armada")}
                  className="rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-[0_6px_24px_rgba(15,38,71,0.05)] transition hover:-translate-y-0.5 hover:shadow-md lg:p-6 lg:text-center cursor-pointer"
                >
                  <div className="flex items-center justify-between lg:justify-center">
                    <span className="text-xs font-semibold text-slate-500 lg:hidden">
                      Mobil Tersedia
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F59E2D] text-white lg:h-12 lg:w-12">
                      <CarIcon className="h-5 w-5 lg:h-6 lg:w-6" />
                    </div>
                  </div>
                  <p className="mt-3 hidden text-sm font-medium text-slate-600 lg:block">
                    Mobil Tersedia
                  </p>
                  <p className="mt-1.5 text-2xl font-extrabold text-[#0F2647] lg:text-3xl">
                    {fleetStats.availableUnits}{" "}
                    <span className="text-sm font-bold lg:hidden">Unit</span>
                  </p>
                  <p className="mt-1.5 text-[11px] font-medium text-slate-500 lg:text-xs">
                    Dari {fleetStats.totalUnits} Unit Mobil
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveMenu("Pelanggan")}
                  className="rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-[0_6px_24px_rgba(15,38,71,0.05)] transition hover:-translate-y-0.5 hover:shadow-md lg:p-6 lg:text-center cursor-pointer"
                >
                  <div className="flex items-center justify-between lg:justify-center">
                    <span className="text-xs font-semibold text-slate-500 lg:hidden">
                      Pelanggan
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#765CE6] text-white lg:h-12 lg:w-12">
                      <UsersIcon className="h-5 w-5 lg:h-6 lg:w-6" />
                    </div>
                  </div>
                  <p className="mt-3 hidden text-sm font-medium text-slate-600 lg:block">
                    Pelanggan Aktif
                  </p>
                  <p className="mt-1.5 text-2xl font-extrabold text-[#0F2647] lg:text-3xl">
                    {activeCustomersCount}
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold text-emerald-600 lg:text-xs">
                    &#8599; +5 pelanggan baru
                  </p>
                </button>
              </div>

              {/* Pesanan Terbaru + Grafik Pendapatan Mingguan */}
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
                {/* Pesanan Terbaru */}
                <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_6px_24px_rgba(15,38,71,0.05)] sm:p-6 xl:col-span-7">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-extrabold text-[#0F2647] sm:text-lg">
                      <span className="lg:hidden">Daftar Pesanan Terbaru</span>
                      <span className="hidden lg:inline">Pesanan Terbaru</span>
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveMenu("Pesanan")}
                      className="text-xs font-bold text-[#1456A8] hover:underline cursor-pointer"
                    >
                      Lihat Semua &rsaquo;
                    </button>
                  </div>

                  {/* Desktop Table */}
                  <div className="mt-4 hidden overflow-x-auto lg:block">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="bg-slate-100/80 text-xs font-bold text-slate-600">
                          <th className="rounded-l-lg px-3 py-2.5">Nama</th>
                          <th className="px-3 py-2.5">Mobil</th>
                          <th className="px-3 py-2.5">Tanggal</th>
                          <th className="rounded-r-lg px-3 py-2.5 text-right">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredOrders.slice(0, 5).map((order) => (
                          <tr key={order.id} className="hover:bg-slate-50/80">
                            <td className="px-3 py-3">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedOrder(order);
                                  setActiveMenu("Pesanan");
                                }}
                                className="flex items-center gap-2.5 font-semibold text-[#0F2647] hover:text-[#1456A8] cursor-pointer"
                              >
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF3FB] text-[#1456A8]">
                                  <UserIcon className="h-4 w-4" />
                                </span>
                                <span>{order.customerName}</span>
                              </button>
                            </td>
                            <td className="px-3 py-3 font-medium text-slate-700">
                              {order.carName}
                            </td>
                            <td className="px-3 py-3 text-xs text-slate-500">
                              {order.displayDate}
                            </td>
                            <td className="px-3 py-3 text-right">
                              <button
                                type="button"
                                onClick={() => handleCycleOrderStatus(order)}
                                className={`rounded-md px-2.5 py-1 text-xs font-bold cursor-pointer ${statusBadgeDesktop(
                                  order.status
                                )}`}
                              >
                                {order.status}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Cards matching Image 2 */}
                  <div className="mt-4 space-y-3 lg:hidden">
                    {filteredOrders.slice(0, 4).map((order) => (
                      <div
                        key={order.id}
                        className="rounded-2xl border border-slate-100 bg-[#FAFBFD] p-3.5 shadow-2xs"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 min-w-0">
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF3FB] text-[#132242]">
                              <CarIcon className="h-5 w-5" />
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-extrabold text-[#0F2647]">
                                {order.carName}
                              </p>
                              <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                                #{order.id} &bull; {order.displayDate}
                              </p>
                              <p className="mt-1 text-xs text-slate-600">
                                Customer:{" "}
                                <span className="font-semibold">
                                  {order.customerName}
                                </span>{" "}
                                &bull; {order.duration} {order.paket}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCycleOrderStatus(order)}
                            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold cursor-pointer ${statusPillMobile(
                              order.status
                            )}`}
                          >
                            {order.status === "Selesai" && (
                              <CheckCircleIcon className="h-3 w-3" />
                            )}
                            {order.status === "Berlangsung" && (
                              <ClockIcon className="h-3 w-3" />
                            )}
                            <span>{order.status}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Grafik Pendapatan Mingguan */}
                <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_6px_24px_rgba(15,38,71,0.05)] sm:p-6 xl:col-span-5">
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="text-base font-extrabold text-[#0F2647] sm:text-lg">
                      Pendapatan Mingguan
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveMenu("Laporan")}
                      className="text-xs font-bold text-[#1456A8] hover:underline cursor-pointer"
                    >
                      Laporan
                    </button>
                  </div>
                  <WeeklyRevenueChart />
                </section>
              </div>

              {/* Quick Armada Status */}
              <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_6px_24px_rgba(15,38,71,0.05)] sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-extrabold text-[#0F2647] sm:text-lg">
                      Status Armada ({fleet.length} Model)
                    </h2>
                    <p className="text-xs text-slate-500">
                      Klik status untuk ubah cepat Ready / Disewa
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveMenu("Armada")}
                    className="rounded-lg bg-[#1456A8] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0F4488] cursor-pointer"
                  >
                    Kelola &amp; Tambah Armada
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {fleet.slice(0, 4).map((car) => (
                    <div
                      key={car.slug}
                      className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 p-3"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={car.image}
                          alt={car.name}
                          className="h-10 w-14 shrink-0 rounded-lg bg-white object-contain p-1"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-extrabold text-[#0F2647]">
                            {car.name}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {formatRupiah(car.priceDaily)}/hr
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setFleet(toggleFleetStatus(car.slug))}
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                          car.status === "Ready"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {car.status}
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* ================= TAB: ARMADA (TAMBAH, EDIT, HAPUS, HARGA, UPLOAD FOTO) ================= */}
          {activeMenu === "Armada" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Form: Tambah / Edit Armada + Upload Foto */}
              <div className="lg:col-span-4">
                <form
                  onSubmit={handleSaveCar}
                  className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm lg:sticky lg:top-24"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h2 className="text-lg font-extrabold text-[#0F2647]">
                      {editingSlug ? "Edit Armada" : "Tambah Armada Baru"}
                    </h2>
                    {editingSlug && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingSlug(null);
                          setCarForm(EMPTY_CAR_FORM);
                        }}
                        className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
                      >
                        Batal
                      </button>
                    )}
                  </div>

                  <div className="mt-4 space-y-3.5">
                    {/* Foto Upload & Preview */}
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#0F2647]">
                        Foto Mobil (Upload atau Pilih Preset)
                      </label>
                      <div className="rounded-xl border border-dashed border-slate-300 bg-[#F8FBFF] p-3 text-center">
                        <img
                          src={carForm.image}
                          alt="Preview mobil"
                          className="mx-auto h-28 w-full object-contain rounded-lg bg-white p-1"
                        />
                        <div className="mt-2.5 flex flex-col gap-2">
                          <label className="inline-flex w-full items-center justify-center rounded-lg bg-[#1456A8] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#0F4488] cursor-pointer">
                            <span>
                              {uploadingPhoto
                                ? "Memproses foto..."
                                : "Upload Foto dari Perangkat"}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handlePhotoUpload}
                              className="hidden"
                            />
                          </label>
                          <select
                            value={
                              PRESET_IMAGES.some(
                                (p) => p.value === carForm.image
                              )
                                ? carForm.image
                                : ""
                            }
                            onChange={(e) => {
                              if (e.target.value) {
                                setCarForm((prev) => ({
                                  ...prev,
                                  image: e.target.value,
                                }));
                              }
                            }}
                            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-600 outline-none"
                          >
                            <option value="">
                              -- Atau pilih foto bawaan --
                            </option>
                            {PRESET_IMAGES.map((p) => (
                              <option key={p.value} value={p.value}>
                                {p.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                        Nama Mobil *
                      </label>
                      <input
                        type="text"
                        required
                        value={carForm.name}
                        onChange={(e) =>
                          setCarForm({ ...carForm, name: e.target.value })
                        }
                        placeholder="Contoh: Toyota Innova Zenix"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1456A8]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                          Kategori
                        </label>
                        <select
                          value={carForm.category}
                          onChange={(e) =>
                            setCarForm({ ...carForm, category: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold outline-none focus:border-[#1456A8]"
                        >
                          <option value="MPV Keluarga">MPV Keluarga</option>
                          <option value="Rombongan">Rombongan</option>
                          <option value="Luxury">Luxury</option>
                          <option value="SUV">SUV</option>
                          <option value="City Car">City Car</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                          Transmisi
                        </label>
                        <select
                          value={carForm.transmission}
                          onChange={(e) =>
                            setCarForm({
                              ...carForm,
                              transmission: e.target.value as
                                | "Manual"
                                | "Automatic",
                            })
                          }
                          className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold outline-none focus:border-[#1456A8]"
                        >
                          <option value="Automatic">Automatic</option>
                          <option value="Manual">Manual</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                          Plat Nomor
                        </label>
                        <input
                          type="text"
                          value={carForm.plateNumber}
                          onChange={(e) =>
                            setCarForm({
                              ...carForm,
                              plateNumber: e.target.value,
                            })
                          }
                          placeholder="B 1234 IN"
                          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1456A8]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                          Kapasitas Kursi
                        </label>
                        <input
                          type="number"
                          min={2}
                          max={20}
                          value={carForm.seats}
                          onChange={(e) =>
                            setCarForm({ ...carForm, seats: e.target.value })
                          }
                          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1456A8]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                          Harga / Hari (Rp) *
                        </label>
                        <input
                          type="number"
                          required
                          value={carForm.priceDaily}
                          onChange={(e) =>
                            setCarForm({
                              ...carForm,
                              priceDaily: e.target.value,
                            })
                          }
                          placeholder="450000"
                          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1456A8]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                          Harga Mingguan (Rp)
                        </label>
                        <input
                          type="number"
                          value={carForm.priceWeekly}
                          onChange={(e) =>
                            setCarForm({
                              ...carForm,
                              priceWeekly: e.target.value,
                            })
                          }
                          placeholder="Otomatis"
                          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1456A8]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="mb-1 block text-[11px] font-bold text-[#0F2647]">
                          Total Unit
                        </label>
                        <input
                          type="number"
                          min={1}
                          value={carForm.totalUnits}
                          onChange={(e) =>
                            setCarForm({
                              ...carForm,
                              totalUnits: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-slate-200 px-2.5 py-2 text-sm outline-none focus:border-[#1456A8]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] font-bold text-[#0F2647]">
                          Unit Ready
                        </label>
                        <input
                          type="number"
                          min={0}
                          value={carForm.availableUnits}
                          onChange={(e) =>
                            setCarForm({
                              ...carForm,
                              availableUnits: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-slate-200 px-2.5 py-2 text-sm outline-none focus:border-[#1456A8]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] font-bold text-[#0F2647]">
                          Status
                        </label>
                        <select
                          value={carForm.status}
                          onChange={(e) =>
                            setCarForm({
                              ...carForm,
                              status: e.target.value as FleetStatus,
                            })
                          }
                          className="w-full rounded-xl border border-slate-200 px-2 py-2 text-xs font-semibold outline-none focus:border-[#1456A8]"
                        >
                          <option value="Ready">Ready</option>
                          <option value="Disewa">Disewa</option>
                          <option value="Perawatan">Perawatan</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-[#1456A8] py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#0F4488] cursor-pointer"
                    >
                      {editingSlug ? "Simpan Perubahan Mobil" : "+ Tambah Armada"}
                    </button>
                  </div>
                </form>
              </div>

              {/* Right List: Daftar Armada + Edit + Hapus + Toggle Status */}
              <div className="space-y-4 lg:col-span-8">
                {armadaNotice && (
                  <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
                    <span>{armadaNotice}</span>
                    <button
                      type="button"
                      onClick={() => setArmadaNotice(null)}
                      className="cursor-pointer"
                    >
                      <CloseIcon className="h-4 w-4" />
                    </button>
                  </div>
                )}

                <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <div>
                      <h2 className="text-lg font-extrabold text-[#0F2647]">
                        Daftar Armada ({filteredFleet.length} Unit)
                      </h2>
                      <p className="text-xs text-slate-500">
                        Kelola foto, harga sewa, status Ready/Disewa, atau hapus
                        armada
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {filteredFleet.map((car) => (
                      <div
                        key={car.slug}
                        className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#FAFBFD] p-4 transition hover:border-sky-200"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-[10px] font-bold uppercase text-[#1456A8]">
                                {car.category} &bull; {car.plateNumber}
                              </span>
                              <h3 className="text-base font-extrabold text-[#0F2647]">
                                {car.name}
                              </h3>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setFleet(toggleFleetStatus(car.slug))
                              }
                              title="Klik untuk ubah status"
                              className={`rounded-full px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                                car.status === "Ready"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : car.status === "Disewa"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-slate-200 text-slate-700"
                              }`}
                            >
                              {car.status}
                            </button>
                          </div>

                          <div className="my-3 rounded-xl bg-white p-2.5 border border-slate-100">
                            <img
                              src={car.image}
                              alt={car.name}
                              className="mx-auto h-28 w-full object-contain"
                            />
                          </div>

                          <div className="space-y-1 text-xs text-slate-600">
                            <div className="flex justify-between">
                              <span>Harga / Hari</span>
                              <strong className="text-[#0F2647]">
                                {formatRupiah(car.priceDaily)}
                              </strong>
                            </div>
                            <div className="flex justify-between">
                              <span>Kapasitas &amp; Transmisi</span>
                              <strong className="text-[#0F2647]">
                                {car.seats} Kursi &bull; {car.transmission}
                              </strong>
                            </div>
                            <div className="flex justify-between">
                              <span>Unit Tersedia</span>
                              <strong className="text-[#0F2647]">
                                {car.availableUnits} / {car.totalUnits} unit
                              </strong>
                            </div>
                          </div>
                        </div>

                        {/* Actions: Edit & Hapus */}
                        <div className="mt-4 border-t border-slate-200/70 pt-3">
                          {confirmDeleteSlug === car.slug ? (
                            <div className="flex items-center justify-between gap-2 rounded-lg bg-rose-50 px-3 py-2 text-xs">
                              <span className="font-bold text-rose-800">
                                Hapus unit ini?
                              </span>
                              <div className="flex gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteCar(car.slug)}
                                  className="rounded-md bg-rose-600 px-2.5 py-1 font-bold text-white cursor-pointer"
                                >
                                  Ya, Hapus
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteSlug(null)}
                                  className="rounded-md bg-white px-2.5 py-1 font-bold text-slate-600 cursor-pointer"
                                >
                                  Batal
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                type="button"
                                onClick={() => handleStartEditCar(car)}
                                className="rounded-lg bg-[#1456A8] py-2 text-xs font-bold text-white transition hover:bg-[#0F4488] cursor-pointer"
                              >
                                Edit / Harga / Foto
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteSlug(car.slug)}
                                className="rounded-lg border border-rose-200 bg-rose-50 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-100 cursor-pointer"
                              >
                                Hapus Armada
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB: PESANAN ================= */}
          {activeMenu === "Pesanan" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      "Semua",
                      "Menunggu",
                      "Berlangsung",
                      "Selesai",
                      "Dibatalkan",
                    ] as const
                  ).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setOrderStatusFilter(st)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                        orderStatusFilter === st
                          ? "bg-[#1456A8] text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  {filteredOrders.length} pesanan ditemukan
                </span>
              </div>

              {selectedOrder && (
                <div className="rounded-2xl border border-sky-200 bg-white p-5 shadow-md">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-xs font-bold text-[#1456A8]">
                        Detail Pesanan #{selectedOrder.id}
                      </span>
                      <h3 className="text-lg font-extrabold text-[#0F2647]">
                        {selectedOrder.customerName} &mdash;{" "}
                        {selectedOrder.carName}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(null)}
                      className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 cursor-pointer"
                    >
                      Tutup &times;
                    </button>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-4 text-xs sm:grid-cols-3">
                    <div>
                      <p className="text-slate-400">WhatsApp Customer</p>
                      <p className="mt-0.5 font-bold text-[#0F2647]">
                        {selectedOrder.customerWhatsapp}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-400">Jadwal &amp; Lokasi</p>
                      <p className="mt-0.5 font-bold text-[#0F2647]">
                        {selectedOrder.displayDate} ({selectedOrder.pickupTime})
                        &bull; {selectedOrder.pickupLocation}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-400">Total Estimasi</p>
                      <p className="mt-0.5 text-base font-extrabold text-[#1456A8]">
                        {formatRupiah(selectedOrder.totalPrice)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(["Menunggu", "Berlangsung", "Selesai"] as OrderStatus[]).map(
                      (st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() =>
                            handleSetOrderStatus(selectedOrder.id, st)
                          }
                          className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                            selectedOrder.status === st
                              ? "bg-[#1456A8] text-white"
                              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                          }`}
                        >
                          Set {st}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}

              <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs sm:p-6">
                {/* Desktop Table */}
                <div className="hidden overflow-x-auto lg:block">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="bg-slate-50 text-xs font-bold text-slate-600">
                        <th className="px-4 py-3">Kode</th>
                        <th className="px-4 py-3">Pelanggan</th>
                        <th className="px-4 py-3">Mobil</th>
                        <th className="px-4 py-3">Tanggal</th>
                        <th className="px-4 py-3">Total</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredOrders.map((o) => {
                        const waDigits = o.customerWhatsapp.replace(/[^\d]/g, "");
                        const waNum = waDigits.startsWith("0")
                          ? `62${waDigits.slice(1)}`
                          : waDigits;
                        return (
                          <tr key={o.id} className="hover:bg-slate-50/70">
                            <td className="px-4 py-3.5 text-xs font-bold text-[#1456A8]">
                              {o.id}
                            </td>
                            <td className="px-4 py-3.5">
                              <p className="font-bold text-[#0F2647]">
                                {o.customerName}
                              </p>
                              <p className="text-xs text-slate-500">
                                {o.customerWhatsapp}
                              </p>
                            </td>
                            <td className="px-4 py-3.5 font-medium">
                              {o.carName}
                            </td>
                            <td className="px-4 py-3.5 text-xs text-slate-500">
                              {o.displayDate}
                            </td>
                            <td className="px-4 py-3.5 font-extrabold">
                              {formatRupiah(o.totalPrice)}
                            </td>
                            <td className="px-4 py-3.5">
                              <button
                                type="button"
                                onClick={() => handleCycleOrderStatus(o)}
                                className={`rounded-md px-2.5 py-1 text-xs font-bold cursor-pointer ${statusBadgeDesktop(
                                  o.status
                                )}`}
                              >
                                {o.status}
                              </button>
                            </td>
                            <td className="px-4 py-3.5 text-right space-x-2">
                              <a
                                href={`https://wa.me/${waNum}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg bg-[#25D366] px-2.5 py-1.5 text-xs font-bold text-white"
                              >
                                <WhatsAppIcon className="h-3.5 w-3.5" />
                                <span>WA</span>
                              </a>
                              <button
                                type="button"
                                onClick={() => setSelectedOrder(o)}
                                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-[#0F2647] cursor-pointer"
                              >
                                Detail
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="space-y-3 lg:hidden">
                  {filteredOrders.map((o) => (
                    <div
                      key={o.id}
                      className="rounded-2xl border border-slate-100 bg-[#FAFBFD] p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-extrabold text-[#0F2647]">
                            {o.carName}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            #{o.id} &bull; {o.displayDate}
                          </p>
                          <p className="mt-1 text-xs text-slate-600">
                            Customer: <strong>{o.customerName}</strong>
                          </p>
                          <p className="mt-1 text-xs font-extrabold text-[#1456A8]">
                            {formatRupiah(o.totalPrice)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCycleOrderStatus(o)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-bold cursor-pointer ${statusPillMobile(
                            o.status
                          )}`}
                        >
                          {o.status}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(o)}
                        className="mt-2.5 text-xs font-bold text-[#1456A8] cursor-pointer"
                      >
                        Lihat Detail &rarr;
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB: PELANGGAN ================= */}
          {activeMenu === "Pelanggan" && (
            <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs sm:p-6">
              <h2 className="mb-4 text-lg font-extrabold text-[#0F2647]">
                Pelanggan Aktif ({activeCustomersCount})
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {customers.map((c) => {
                  const waDigits = c.whatsapp.replace(/[^\d]/g, "");
                  const waNum = waDigits.startsWith("0")
                    ? `62${waDigits.slice(1)}`
                    : waDigits;
                  return (
                    <div
                      key={c.id}
                      className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-[#FAFBFD] p-4"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-extrabold text-[#0F2647]">
                          {c.nama}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {c.email}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[#1456A8]">
                          {c.whatsapp} &bull; {c.totalOrders}x sewa
                        </p>
                      </div>
                      <a
                        href={`https://wa.me/${waNum}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 rounded-lg bg-[#25D366] px-3 py-2 text-xs font-bold text-white"
                      >
                        WA
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= TAB: LAPORAN ================= */}
          {activeMenu === "Laporan" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-xs">
                  <p className="text-xs font-bold text-[#1456A8]">
                    Pendapatan Mingguan
                  </p>
                  <p className="mt-1.5 text-2xl font-extrabold text-[#0F2647]">
                    Rp 28.600.000
                  </p>
                  <p className="mt-1 text-xs font-semibold text-emerald-600">
                    +15.3% dari minggu lalu
                  </p>
                </div>
                <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-xs">
                  <p className="text-xs font-bold text-emerald-700">
                    Estimasi Pendapatan Bulan Ini
                  </p>
                  <p className="mt-1.5 text-2xl font-extrabold text-[#0F2647]">
                    Rp 94.500.000
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {totalOrdersCount} total pesanan tercatat
                  </p>
                </div>
                <div className="rounded-2xl bg-[#132242] p-5 text-white shadow-xs flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold text-sky-200">
                      Portal Laporan Lengkap
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      Export CSV &amp; rincian per mobil
                    </p>
                  </div>
                  <Link
                    href="/admin/laporan"
                    className="mt-3 inline-block rounded-lg bg-[#4A7CE0] px-4 py-2 text-center text-xs font-bold text-white"
                  >
                    Buka Laporan Lengkap &rarr;
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs">
                <h2 className="mb-3 text-base font-extrabold text-[#0F2647]">
                  Grafik Pendapatan Mingguan
                </h2>
                <WeeklyRevenueChart />
              </div>
            </div>
          )}

          {/* ================= TAB: PENGATURAN / PROFIL ================= */}
          {activeMenu === "Pengaturan" && (
            <div className="max-w-xl rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-3.5 border-b border-slate-100 pb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#132242] text-white">
                  <UserIcon className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-[#0F2647]">
                    Admin INAD RENT CAR
                  </h2>
                  <p className="text-xs text-slate-500">
                    admin@inadrentcar.com &bull; Username: INAD
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                <Link
                  href="/admin/armada"
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-bold text-[#0F2647] hover:border-[#1456A8]"
                >
                  Halaman Armada Penuh &rarr;
                </Link>
                <Link
                  href="/admin/laporan"
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-bold text-[#0F2647] hover:border-[#1456A8]"
                >
                  Laporan Keuangan &amp; CSV &rarr;
                </Link>
                <Link
                  href="/admin/pengaturan"
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-bold text-[#0F2647] hover:border-[#1456A8]"
                >
                  Pengaturan Kontak WA &rarr;
                </Link>
                <Link
                  href="/"
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-bold text-[#0F2647] hover:border-[#1456A8]"
                >
                  Lihat Website Customer &rarr;
                </Link>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="mt-6 w-full rounded-xl bg-rose-600 py-3 text-sm font-extrabold text-white transition hover:bg-rose-700 cursor-pointer"
              >
                Keluar dari Akun Admin
              </button>
            </div>
          )}
        </main>
      </div>

      {/* ================= MOBILE BOTTOM TAB BAR (Matches Mobile Mockup) ================= */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-4 border-t border-slate-200 bg-white px-2 py-2 shadow-[0_-6px_24px_rgba(15,38,71,0.08)]"
        aria-label="Navigasi Bawah Admin"
      >
        {(
          [
            { tab: "Dashboard" as MenuTab, label: "Dashboard" },
            { tab: "Pesanan" as MenuTab, label: "Pesanan" },
            { tab: "Armada" as MenuTab, label: "Armada" },
            { tab: "Pengaturan" as MenuTab, label: "Profil" },
          ]
        ).map((item) => {
          const active = activeMenu === item.tab;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setActiveMenu(item.tab)}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-bold transition cursor-pointer ${
                active ? "text-[#132242]" : "text-slate-400"
              }`}
            >
              <span
                className={`rounded-lg px-3 py-0.5 ${
                  active ? "bg-[#EAF3FB] text-[#1456A8]" : ""
                }`}
              >
                {renderIcon(item.tab, "h-5 w-5")}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
