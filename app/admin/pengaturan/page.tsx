"use client";

import React, { useEffect, useState } from "react";
import {
  AdminSettings,
  DEFAULT_SETTINGS,
  getAdminSettings,
  saveAdminSettings,
} from "@/lib/adminStore";
import { AdminShell } from "@/components/admin/AdminShell";
import { CheckCircleIcon } from "@/components/Icons";

export default function AdminPengaturanPage() {
  const [settings, setSettings] = useState<AdminSettings>(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(getAdminSettings());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveAdminSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AdminShell title="Pengaturan Rental">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs lg:col-span-7"
        >
          <h2 className="text-lg font-extrabold text-[#0F2647]">
            Profil Usaha &amp; Kontak WhatsApp
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Informasi operasional yang tampil pada portal admin INAD RENT CAR.
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                Nama Bisnis
              </label>
              <input
                type="text"
                value={settings.companyName}
                onChange={(e) =>
                  setSettings({ ...settings, companyName: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-[#1456A8]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                Nomor WhatsApp CS
              </label>
              <input
                type="text"
                value={settings.whatsappNumber}
                onChange={(e) =>
                  setSettings({ ...settings, whatsappNumber: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-[#1456A8]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                Email Resmi
              </label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) =>
                  setSettings({ ...settings, email: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-[#1456A8]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                Alamat Pool / Kantor
              </label>
              <input
                type="text"
                value={settings.address}
                onChange={(e) =>
                  setSettings({ ...settings, address: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-[#1456A8]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                Jam Operasional
              </label>
              <input
                type="text"
                value={settings.operatingHours}
                onChange={(e) =>
                  setSettings({ ...settings, operatingHours: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-[#1456A8]"
              />
            </div>

            {saved && (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700">
                <CheckCircleIcon className="h-4 w-4" />
                <span>Pengaturan berhasil disimpan!</span>
              </div>
            )}

            <button
              type="submit"
              className="rounded-xl bg-[#1456A8] px-6 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#0F4488] cursor-pointer"
            >
              Simpan Pengaturan
            </button>
          </div>
        </form>

        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl bg-[#132242] p-6 text-white shadow-xs">
            <h3 className="text-base font-extrabold">Akses Keamanan Admin</h3>
            <p className="mt-1 text-xs text-sky-200">
              Portal ini terpisah dari login customer (`/login`).
            </p>
            <div className="mt-4 space-y-2 rounded-xl bg-white/10 p-4 text-xs">
              <div className="flex justify-between">
                <span className="text-sky-200">URL Login Admin</span>
                <code className="font-bold text-white">/admin/login</code>
              </div>
              <div className="flex justify-between">
                <span className="text-sky-200">URL Login Customer</span>
                <code className="font-bold text-white">/login</code>
              </div>
              <div className="flex justify-between">
                <span className="text-sky-200">Username Admin</span>
                <code className="font-bold text-white">INAD</code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
