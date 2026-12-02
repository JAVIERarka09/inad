"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AdminCustomer, getAdminCustomers } from "@/lib/adminStore";
import { AdminShell } from "@/components/admin/AdminShell";
import { UserIcon, WhatsAppIcon } from "@/components/Icons";

export default function AdminPelangganPage() {
  const [customers, setCustomers] = useState<AdminCustomer[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setCustomers(getAdminCustomers());
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter(
      (c) =>
        c.nama.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.whatsapp.includes(q)
    );
  }, [customers, search]);

  return (
    <AdminShell
      title="Data Pelanggan"
      searchQuery={search}
      onSearchChange={setSearch}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
        <div>
          <h2 className="text-base font-extrabold text-[#0F2647]">
            Daftar Pelanggan Terdaftar &amp; Pemesan
          </h2>
          <p className="text-xs text-slate-500">
            Pelanggan yang mendaftar atau melakukan booking otomatis tercatat di
            sini
          </p>
        </div>
        <span className="rounded-lg bg-[#EAF3FB] px-3.5 py-1.5 text-xs font-extrabold text-[#1456A8]">
          Total: {filtered.length} Pelanggan
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-xs font-bold text-slate-600">
                <th className="px-4 py-3.5">Pelanggan</th>
                <th className="px-4 py-3.5">Email</th>
                <th className="px-4 py-3.5">No. WhatsApp</th>
                <th className="px-4 py-3.5">Total Sewa</th>
                <th className="px-4 py-3.5">Terakhir Order</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Kontak</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((cust) => {
                const waDigits = cust.whatsapp.replace(/[^\d]/g, "");
                const waNum = waDigits.startsWith("0")
                  ? `62${waDigits.slice(1)}`
                  : waDigits;
                return (
                  <tr key={cust.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF3FB] text-[#1456A8]">
                          <UserIcon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="font-bold text-[#0F2647]">{cust.nama}</p>
                          <p className="text-[11px] text-slate-400">{cust.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">
                      {cust.email}
                    </td>
                    <td className="px-4 py-3.5 text-xs font-semibold text-[#0F2647]">
                      {cust.whatsapp}
                    </td>
                    <td className="px-4 py-3.5 font-extrabold text-[#1456A8]">
                      {cust.totalOrders}x
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-500">
                      {cust.lastOrderDate}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                          cust.status === "VIP"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {cust.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <a
                        href={`https://wa.me/${waNum}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1EBE5A]"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                        <span>Chat</span>
                      </a>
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
