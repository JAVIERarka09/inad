"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AdminOrder, getOrders } from "@/lib/adminStore";
import { formatRupiah } from "@/lib/cars";
import { AdminShell } from "@/components/admin/AdminShell";
import { WeeklyRevenueChart } from "@/components/admin/WeeklyRevenueChart";

export default function AdminLaporanPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);

  useEffect(() => {
    setOrders(getOrders());
  }, []);

  const stats = useMemo(() => {
    const paidOrders = orders.filter(
      (o) => o.status === "Selesai" || o.status === "Berlangsung"
    );
    const totalIncome = paidOrders.reduce((sum, o) => sum + o.totalPrice, 0);
    const pendingIncome = orders
      .filter((o) => o.status === "Menunggu")
      .reduce((sum, o) => sum + o.totalPrice, 0);
    return {
      totalIncome,
      pendingIncome,
      paidCount: paidOrders.length,
      avgOrder: paidOrders.length ? Math.round(totalIncome / paidOrders.length) : 0,
    };
  }, [orders]);

  const revenueByCar = useMemo(() => {
    const map = new Map<string, { car: string; count: number; total: number }>();
    for (const o of orders) {
      if (o.status === "Dibatalkan") continue;
      const cur = map.get(o.carName) ?? { car: o.carName, count: 0, total: 0 };
      cur.count += 1;
      cur.total += o.totalPrice;
      map.set(o.carName, cur);
    }
    return Array.from(map.values()).sort((a, b) => b.total - a.total);
  }, [orders]);

  const handleExportCsv = () => {
    const headers = [
      "ID Pesanan",
      "Pelanggan",
      "WhatsApp",
      "Mobil",
      "Paket",
      "Tanggal",
      "Total (IDR)",
      "Status",
    ];
    const rows = orders.map((o) => [
      o.id,
      o.customerName,
      o.customerWhatsapp,
      o.carName,
      o.paket,
      o.displayDate,
      String(o.totalPrice),
      o.status,
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "laporan-keuangan-inad-rent-car.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminShell title="Laporan Keuangan">
      {/* Top Financial Summary */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs">
          <p className="text-xs font-bold uppercase text-slate-500">
            Pendapatan Tercatat
          </p>
          <p className="mt-2 text-2xl font-extrabold text-[#1456A8]">
            {formatRupiah(stats.totalIncome)}
          </p>
          <p className="mt-1 text-xs text-emerald-600 font-semibold">
            Dari {stats.paidCount} transaksi aktif/selesai
          </p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs">
          <p className="text-xs font-bold uppercase text-slate-500">
            Potensi (Menunggu)
          </p>
          <p className="mt-2 text-2xl font-extrabold text-amber-600">
            {formatRupiah(stats.pendingIncome)}
          </p>
          <p className="mt-1 text-xs text-slate-500">Menunggu konfirmasi</p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs">
          <p className="text-xs font-bold uppercase text-slate-500">
            Rata-Rata Order
          </p>
          <p className="mt-2 text-2xl font-extrabold text-[#0F2647]">
            {formatRupiah(stats.avgOrder)}
          </p>
          <p className="mt-1 text-xs text-slate-500">Per transaksi sewa</p>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-[#132242] p-5 text-white shadow-xs">
          <div>
            <p className="text-xs font-bold uppercase text-sky-200">
              Ekspor Data
            </p>
            <p className="mt-1 text-sm font-semibold">
              Unduh rekap transaksi ke format CSV / Excel
            </p>
          </div>
          <button
            type="button"
            onClick={handleExportCsv}
            className="mt-4 rounded-xl bg-[#4A7CE0] py-2 text-xs font-extrabold text-white transition hover:bg-[#3A6AD0] cursor-pointer"
          >
            Download Laporan (.CSV)
          </button>
        </div>
      </div>

      {/* Chart + Revenue Per Car */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs lg:col-span-7">
          <h2 className="mb-3 text-lg font-extrabold text-[#0F2647]">
            Tren Pendapatan Mingguan
          </h2>
          <WeeklyRevenueChart />
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs lg:col-span-5">
          <h2 className="text-lg font-extrabold text-[#0F2647]">
            Pendapatan per Unit Mobil
          </h2>
          <div className="mt-4 space-y-3.5">
            {revenueByCar.map((row) => (
              <div
                key={row.car}
                className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-bold text-[#0F2647]">{row.car}</p>
                  <p className="text-xs text-slate-500">{row.count} pesanan</p>
                </div>
                <p className="text-sm font-extrabold text-[#1456A8]">
                  {formatRupiah(row.total)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xs">
        <div className="border-b border-slate-100 px-6 py-4">
          <h2 className="text-base font-extrabold text-[#0F2647]">
            Rincian Transaksi Keuangan
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-slate-50 text-xs font-bold text-slate-600">
                <th className="px-5 py-3">Kode</th>
                <th className="px-5 py-3">Pelanggan</th>
                <th className="px-5 py-3">Unit Mobil</th>
                <th className="px-5 py-3">Tanggal</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Nominal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3 text-xs font-bold text-[#1456A8]">
                    <Link
                      href={`/admin/pesanan/${o.id}`}
                      className="hover:underline"
                    >
                      {o.id}
                    </Link>
                  </td>
                  <td className="px-5 py-3 font-semibold text-[#0F2647]">
                    {o.customerName}
                  </td>
                  <td className="px-5 py-3 text-slate-600">{o.carName}</td>
                  <td className="px-5 py-3 text-xs text-slate-500">
                    {o.displayDate}
                  </td>
                  <td className="px-5 py-3 text-xs font-bold">{o.status}</td>
                  <td className="px-5 py-3 text-right font-extrabold text-[#0F2647]">
                    {formatRupiah(o.totalPrice)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
