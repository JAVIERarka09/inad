"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AdminCustomer,
  AdminFleetItem,
  AdminOrder,
  INITIAL_CUSTOMERS,
  INITIAL_ORDERS,
  OrderStatus,
  getAdminCustomers,
  getAdminFleet,
  getOrders,
  toggleFleetStatus,
  updateOrderStatus,
} from "@/lib/adminStore";
import { AdminShell } from "@/components/admin/AdminShell";
import { WeeklyRevenueChart } from "@/components/admin/WeeklyRevenueChart";
import { CarIcon, UserIcon, UsersIcon } from "@/components/Icons";

function statusBadgeClass(status: OrderStatus): string {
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

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [fleet, setFleet] = useState<AdminFleetItem[]>([]);
  const [customers, setCustomers] = useState<AdminCustomer[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setOrders(getOrders());
    setFleet(getAdminFleet());
    setCustomers(getAdminCustomers());
  }, []);

  const totalOrdersCount = useMemo(() => {
    const extraOrders = Math.max(0, orders.length - INITIAL_ORDERS.length);
    return 248 + extraOrders;
  }, [orders.length]);

  const fleetStats = useMemo(() => {
    const totalUnits = fleet.reduce((sum, f) => sum + f.totalUnits, 0) || 18;
    const availUnits = fleet.reduce((sum, f) => sum + f.availableUnits, 0);
    return {
      totalUnits,
      availUnits: fleet.length > 0 ? availUnits : 12,
    };
  }, [fleet]);

  const activeCustomersCount = useMemo(() => {
    const extraCustomers = Math.max(0, customers.length - INITIAL_CUSTOMERS.length);
    return 89 + extraCustomers;
  }, [customers.length]);

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = q
      ? orders.filter(
          (o) =>
            o.customerName.toLowerCase().includes(q) ||
            o.carName.toLowerCase().includes(q) ||
            o.id.toLowerCase().includes(q)
        )
      : orders;
    return list.slice(0, 5);
  }, [orders, search]);

  const handleCycleStatus = (order: AdminOrder) => {
    const cycle: OrderStatus[] = ["Menunggu", "Berlangsung", "Selesai"];
    const nextIdx = (cycle.indexOf(order.status) + 1) % cycle.length;
    setOrders(updateOrderStatus(order.id, cycle[nextIdx]));
    setFleet(getAdminFleet());
  };

  const handleToggleCar = (slug: string) => {
    setFleet(toggleFleetStatus(slug));
  };

  return (
    <AdminShell
      title="Dashboard"
      searchQuery={search}
      onSearchChange={setSearch}
    >
      {/* 4 Stat Cards matching Image 1 */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {/* Total Pesanan */}
        <Link
          href="/admin/pesanan"
          className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-[0_6px_24px_rgba(15,38,71,0.05)] transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#2F75DF] text-white shadow-sm">
            <svg
              className="h-6 w-6"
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
          </div>
          <p className="mt-3.5 text-sm font-medium text-slate-600">
            Total Pesanan
          </p>
          <p className="mt-1 text-3xl font-extrabold text-[#0F2647]">
            {totalOrdersCount}
          </p>
          <p className="mt-2 text-xs font-semibold text-emerald-600">
            &#8599; +12% dari bulan lalu
          </p>
        </Link>

        {/* Pendapatan Hari Ini */}
        <Link
          href="/admin/laporan"
          className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-[0_6px_24px_rgba(15,38,71,0.05)] transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#27A664] text-white shadow-sm">
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect width="20" height="12" x="2" y="6" rx="2" />
              <circle cx="12" cy="12" r="2.5" />
            </svg>
          </div>
          <p className="mt-3.5 text-sm font-medium text-slate-600">
            Pendapatan Hari Ini
          </p>
          <p className="mt-1 text-3xl font-extrabold text-[#0F2647]">
            Rp 4.5jt
          </p>
          <p className="mt-2 text-xs font-semibold text-emerald-600">
            &#8599; +8.2% dari kemarin
          </p>
        </Link>

        {/* Mobil Tersedia */}
        <Link
          href="/admin/armada"
          className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-[0_6px_24px_rgba(15,38,71,0.05)] transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#F59E2D] text-white shadow-sm">
            <CarIcon className="h-6 w-6" />
          </div>
          <p className="mt-3.5 text-sm font-medium text-slate-600">
            Mobil Tersedia
          </p>
          <p className="mt-1 text-3xl font-extrabold text-[#0F2647]">
            {fleetStats.availUnits}
          </p>
          <p className="mt-2 text-xs font-medium text-slate-500">
            Dari {fleetStats.totalUnits} Unit Mobil
          </p>
        </Link>

        {/* Pelanggan Aktif */}
        <Link
          href="/admin/pelanggan"
          className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-[0_6px_24px_rgba(15,38,71,0.05)] transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#765CE6] text-white shadow-sm">
            <UsersIcon className="h-6 w-6" />
          </div>
          <p className="mt-3.5 text-sm font-medium text-slate-600">
            Pelanggan Aktif
          </p>
          <p className="mt-1 text-3xl font-extrabold text-[#0F2647]">
            {activeCustomersCount}
          </p>
          <p className="mt-2 text-xs font-semibold text-emerald-600">
            &#8599; +5 pelanggan baru
          </p>
        </Link>
      </div>

      {/* Bottom 2-Column Section: Pesanan Terbaru + Grafik Pendapatan Mingguan */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Pesanan Terbaru */}
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_6px_24px_rgba(15,38,71,0.05)] sm:p-6 xl:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#0F2647]">
              Pesanan Terbaru
            </h2>
            <Link
              href="/admin/pesanan"
              className="text-xs font-bold text-[#1456A8] hover:underline"
            >
              Lihat Semua
            </Link>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="rounded-lg bg-slate-100/80 text-xs font-bold text-slate-600">
                  <th className="rounded-l-lg px-3 py-2.5">Nama</th>
                  <th className="px-3 py-2.5">Mobil</th>
                  <th className="px-3 py-2.5">Tanggal</th>
                  <th className="rounded-r-lg px-3 py-2.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="transition hover:bg-slate-50/90"
                  >
                    <td className="px-3 py-3">
                      <Link
                        href={`/admin/pesanan/${order.id}`}
                        className="flex items-center gap-2.5 font-semibold text-[#0F2647] hover:text-[#1456A8]"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF3FB] text-[#1456A8]">
                          <UserIcon className="h-4 w-4" />
                        </span>
                        <span className="truncate">{order.customerName}</span>
                      </Link>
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
                        onClick={() => handleCycleStatus(order)}
                        title="Klik untuk ubah status"
                        className={`inline-block rounded-md px-2.5 py-1 text-xs font-bold transition hover:opacity-90 cursor-pointer ${statusBadgeClass(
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
          <p className="mt-3 text-[11px] text-slate-400">
            Tip: Klik nama pelanggan untuk melihat Detail Pesanan, atau klik badge
            status untuk ubah status cepat.
          </p>
        </section>

        {/* Grafik Pendapatan Mingguan */}
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_6px_24px_rgba(15,38,71,0.05)] sm:p-6 xl:col-span-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#0F2647]">
              Pendapatan Mingguan
            </h2>
            <Link
              href="/admin/laporan"
              className="text-xs font-bold text-[#1456A8] hover:underline"
            >
              Detail Laporan
            </Link>
          </div>
          <WeeklyRevenueChart />
        </section>
      </div>

      {/* Quick Fleet Status Monitor (Ready / Disewa) */}
      <section className="mt-6 rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_6px_24px_rgba(15,38,71,0.05)] sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-[#0F2647]">
              Status Ketersediaan Armada
            </h2>
            <p className="text-xs text-slate-500">
              Pantau dan ubah status unit Ready atau sedang Disewa secara instan
            </p>
          </div>
          <Link
            href="/admin/armada"
            className="rounded-lg bg-[#1456A8] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0F4488]"
          >
            Kelola Armada &amp; Harga
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {fleet.slice(0, 4).map((car) => (
            <div
              key={car.slug}
              className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#0F2647]">
                  {car.name}
                </p>
                <p className="text-xs text-slate-500">
                  {car.plateNumber} &bull; {car.availableUnits}/{car.totalUnits}{" "}
                  unit
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleToggleCar(car.slug)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                  car.status === "Ready"
                    ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                    : "bg-amber-100 text-amber-800 hover:bg-amber-200"
                }`}
              >
                {car.status}
              </button>
            </div>
          ))}
        </div>
      </section>
    </AdminShell>
  );
}
