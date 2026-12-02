"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AdminOrder,
  OrderStatus,
  getOrders,
  updateOrderStatus,
} from "@/lib/adminStore";
import { formatRupiah } from "@/lib/cars";
import { AdminShell } from "@/components/admin/AdminShell";
import { WhatsAppIcon } from "@/components/Icons";

export default function AdminPesananPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"Semua" | OrderStatus>("Semua");

  useEffect(() => {
    setOrders(getOrders());
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      const matchStatus =
        statusFilter === "Semua" || o.status === statusFilter;
      const matchQuery =
        !q ||
        o.customerName.toLowerCase().includes(q) ||
        o.carName.toLowerCase().includes(q) ||
        o.id.toLowerCase().includes(q) ||
        o.customerWhatsapp.includes(q);
      return matchStatus && matchQuery;
    });
  }, [orders, search, statusFilter]);

  const handleStatusChange = (id: string, nextStatus: OrderStatus) => {
    setOrders(updateOrderStatus(id, nextStatus));
  };

  return (
    <AdminShell
      title="Daftar Pesanan"
      searchQuery={search}
      onSearchChange={setSearch}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap gap-2">
          {(
            ["Semua", "Menunggu", "Berlangsung", "Selesai", "Dibatalkan"] as const
          ).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                statusFilter === tab
                  ? "bg-[#1456A8] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <p className="text-xs font-semibold text-slate-500">
          Menampilkan <strong>{filtered.length}</strong> pesanan
        </p>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-xs font-bold text-slate-600">
                <th className="px-4 py-3.5">ID Pesanan</th>
                <th className="px-4 py-3.5">Pelanggan</th>
                <th className="px-4 py-3.5">Mobil &amp; Paket</th>
                <th className="px-4 py-3.5">Jadwal &amp; Lokasi</th>
                <th className="px-4 py-3.5">Total Biaya</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((order) => {
                const waDigits = order.customerWhatsapp.replace(/[^\d]/g, "");
                const waFormatted = waDigits.startsWith("0")
                  ? `62${waDigits.slice(1)}`
                  : waDigits;
                const waReplyUrl = `https://wa.me/${waFormatted}?text=${encodeURIComponent(
                  `Halo Kak ${order.customerName}, kami dari INAD RENT CAR mengonfirmasi pesanan ${order.carName} untuk tanggal ${order.displayDate}.`
                )}`;

                return (
                  <tr key={order.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3.5 text-xs font-bold text-[#1456A8]">
                      <Link
                        href={`/admin/pesanan/${order.id}`}
                        className="hover:underline"
                      >
                        {order.id}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-bold text-[#0F2647]">
                        {order.customerName}
                      </p>
                      <p className="text-xs text-slate-500">
                        {order.customerWhatsapp}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-[#0F2647]">
                        {order.carName}
                      </p>
                      <p className="text-xs capitalize text-slate-500">
                        {order.paket} ({order.duration}) &bull;{" "}
                        {order.serviceMode === "dengan-driver"
                          ? "Dengan Driver"
                          : "Lepas Kunci"}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">
                      <p className="font-semibold">{order.displayDate}</p>
                      <p className="max-w-[180px] truncate text-slate-500">
                        {order.pickupLocation}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 font-extrabold text-[#0F2647]">
                      {formatRupiah(order.totalPrice)}
                    </td>
                    <td className="px-4 py-3.5">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(
                            order.id,
                            e.target.value as OrderStatus
                          )
                        }
                        aria-label={`Ubah status ${order.id}`}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-[#0F2647] outline-none focus:border-[#1456A8]"
                      >
                        <option value="Menunggu">Menunggu</option>
                        <option value="Berlangsung">Berlangsung</option>
                        <option value="Selesai">Selesai</option>
                        <option value="Dibatalkan">Dibatalkan</option>
                      </select>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <a
                          href={waReplyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Chat Customer via WhatsApp"
                          className="inline-flex items-center gap-1 rounded-lg bg-[#25D366] px-2.5 py-1.5 text-xs font-bold text-white hover:bg-[#1EBE5A]"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5" />
                          <span>WA</span>
                        </a>
                        <Link
                          href={`/admin/pesanan/${order.id}`}
                          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-[#0F2647] hover:border-[#1456A8] hover:text-[#1456A8]"
                        >
                          Detail
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
