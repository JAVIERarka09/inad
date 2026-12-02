"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AdminOrder,
  OrderStatus,
  getOrderById,
  updateOrderStatus,
} from "@/lib/adminStore";
import { formatRupiah } from "@/lib/cars";
import { AdminShell } from "./AdminShell";
import {
  ArrowLeftIcon,
  CalendarIcon,
  MapPinIcon,
  UserIcon,
  WhatsAppIcon,
} from "@/components/Icons";

export function OrderDetailClient({ id }: { id: string }) {
  const [order, setOrder] = useState<AdminOrder | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const found = getOrderById(id);
    setOrder(found ?? null);
    setLoaded(true);
  }, [id]);

  const handleSetStatus = (nextStatus: OrderStatus) => {
    if (!order) return;
    const updated = updateOrderStatus(order.id, nextStatus);
    const refreshed = updated.find((o) => o.id === order.id);
    if (refreshed) setOrder(refreshed);
  };

  if (!loaded) {
    return (
      <AdminShell title="Detail Pesanan">
        <div className="rounded-2xl bg-white p-8 text-center text-sm text-slate-500">
          Memuat detail pesanan...
        </div>
      </AdminShell>
    );
  }

  if (!order) {
    return (
      <AdminShell title="Detail Pesanan">
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-lg font-extrabold text-[#0F2647]">
            Pesanan tidak ditemukan
          </p>
          <p className="mt-1 text-sm text-slate-500">
            ID pesanan <code>{id}</code> belum tersedia atau sudah dihapus.
          </p>
          <Link
            href="/admin/pesanan"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1456A8] px-5 py-2.5 text-sm font-bold text-white"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>Kembali ke Daftar Pesanan</span>
          </Link>
        </div>
      </AdminShell>
    );
  }

  const waDigits = order.customerWhatsapp.replace(/[^\d]/g, "");
  const waNumber = waDigits.startsWith("0")
    ? `62${waDigits.slice(1)}`
    : waDigits;
  const waCustomerUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    `Halo Kak ${order.customerName}, terima kasih telah memesan ${order.carName} di INAD RENT CAR (Kode: ${order.id}). Status pesanan saat ini: *${order.status}*.`
  )}`;

  return (
    <AdminShell title={`Detail Pesanan #${order.id}`}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/pesanan"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#1456A8] hover:underline"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span>Kembali ke Daftar Pesanan</span>
        </Link>

        <div className="flex flex-wrap gap-2">
          <a
            href={waCustomerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#1EBE5A]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Hubungi Customer via WA</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">
                  Kode Booking
                </p>
                <h2 className="text-xl font-extrabold text-[#0F2647]">
                  {order.id}
                </h2>
              </div>
              <span
                className={`rounded-full px-3.5 py-1 text-xs font-extrabold ${
                  order.status === "Selesai"
                    ? "bg-emerald-100 text-emerald-700"
                    : order.status === "Berlangsung"
                    ? "bg-blue-100 text-blue-700"
                    : order.status === "Menunggu"
                    ? "bg-amber-100 text-amber-800"
                    : "bg-rose-100 text-rose-700"
                }`}
              >
                Status: {order.status}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-500">
                  <UserIcon className="h-4 w-4 text-[#1456A8]" />
                  <span>Data Pemesan</span>
                </div>
                <p className="mt-2 text-base font-extrabold text-[#0F2647]">
                  {order.customerName}
                </p>
                <p className="text-sm text-slate-600">{order.customerWhatsapp}</p>
                {order.customerEmail && (
                  <p className="text-xs text-slate-500">{order.customerEmail}</p>
                )}
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-500">
                  <CalendarIcon className="h-4 w-4 text-[#1456A8]" />
                  <span>Jadwal &amp; Layanan</span>
                </div>
                <p className="mt-2 text-base font-extrabold text-[#0F2647]">
                  {order.carName}
                </p>
                <p className="text-sm capitalize text-slate-600">
                  Paket {order.paket} ({order.duration}) &bull;{" "}
                  {order.serviceMode === "dengan-driver"
                    ? "Dengan Driver"
                    : "Lepas Kunci"}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Mulai: {order.displayDate} pukul {order.pickupTime} WIB
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl bg-[#F5F9FE] p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#1456A8]">
                <MapPinIcon className="h-4 w-4" />
                <span>Lokasi Jemput / Antar &amp; Catatan</span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-[#0F2647]">
                {order.pickupLocation}
              </p>
              {order.notes && (
                <p className="mt-1 text-xs text-slate-600">
                  Catatan: {order.notes}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right: Payment Summary & Quick Status Actions */}
        <div className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
            <h3 className="text-base font-extrabold text-[#0F2647]">
              Ringkasan Tagihan
            </h3>
            <div className="mt-4 flex items-baseline justify-between border-b border-slate-100 pb-4">
              <span className="text-sm text-slate-600">Total Estimasi</span>
              <span className="text-2xl font-extrabold text-[#1456A8]">
                {formatRupiah(order.totalPrice)}
              </span>
            </div>

            <h4 className="mt-5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Ubah Status Pesanan
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => handleSetStatus("Berlangsung")}
                className="rounded-xl bg-[#3B82F6] py-2.5 text-xs font-extrabold text-white transition hover:bg-blue-700 cursor-pointer"
              >
                Set Berlangsung (Unit Keluar)
              </button>
              <button
                type="button"
                onClick={() => handleSetStatus("Selesai")}
                className="rounded-xl bg-emerald-600 py-2.5 text-xs font-extrabold text-white transition hover:bg-emerald-700 cursor-pointer"
              >
                Tandai Selesai (Unit Kembali)
              </button>
              <button
                type="button"
                onClick={() => handleSetStatus("Menunggu")}
                className="rounded-xl bg-amber-400 py-2.5 text-xs font-extrabold text-amber-950 transition hover:bg-amber-500 cursor-pointer"
              >
                Set Menunggu Konfirmasi
              </button>
              <button
                type="button"
                onClick={() => handleSetStatus("Dibatalkan")}
                className="rounded-xl border border-rose-200 bg-rose-50 py-2.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100 cursor-pointer"
              >
                Batalkan Pesanan
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
