"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AdminFleetItem,
  FleetStatus,
  deleteFleetItem,
  getAdminFleet,
  toggleFleetStatus,
  upsertFleetItem,
} from "@/lib/adminStore";
import { formatRupiah } from "@/lib/cars";
import { readAndCompressImage } from "@/lib/imageUpload";
import { AdminShell } from "@/components/admin/AdminShell";

const EMPTY_FORM = {
  slug: "",
  name: "",
  category: "MPV Keluarga",
  transmission: "Automatic" as "Manual" | "Automatic",
  seats: "7",
  priceDaily: "",
  priceWeekly: "",
  priceMonthly: "",
  totalUnits: "2",
  availableUnits: "2",
  status: "Ready" as FleetStatus,
  plateNumber: "",
  image: "/images/avanza.jpeg",
};

export default function AdminArmadaPage() {
  const [fleet, setFleet] = useState<AdminFleetItem[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"Semua" | FleetStatus>("Semua");
  const [showForm, setShowForm] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState<string | null>(null);

  useEffect(() => {
    setFleet(getAdminFleet());
  }, []);

  const filteredFleet = useMemo(() => {
    const q = search.trim().toLowerCase();
    return fleet.filter((car) => {
      const matchStatus =
        statusFilter === "Semua" || car.status === statusFilter;
      const matchQuery =
        !q ||
        car.name.toLowerCase().includes(q) ||
        car.plateNumber.toLowerCase().includes(q) ||
        car.category.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [fleet, search, statusFilter]);

  const openAddModal = () => {
    setEditingSlug(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  };

  const openEditModal = (item: AdminFleetItem) => {
    setEditingSlug(item.slug);
    setForm({
      slug: item.slug,
      name: item.name,
      category: item.category,
      transmission: item.transmission,
      seats: String(item.seats),
      priceDaily: String(item.priceDaily),
      priceWeekly: String(item.priceWeekly),
      priceMonthly: String(item.priceMonthly),
      totalUnits: String(item.totalUnits),
      availableUnits: String(item.availableUnits),
      status: item.status,
      plateNumber: item.plateNumber,
      image: item.image,
    });
    setShowForm(true);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const compressed = await readAndCompressImage(file);
      setForm((prev) => ({ ...prev, image: compressed }));
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.priceDaily) return;

    const daily = Math.max(50000, Number(form.priceDaily) || 300000);
    const total = Math.max(1, Number(form.totalUnits) || 1);
    const avail = Math.min(total, Math.max(0, Number(form.availableUnits) || 0));

    const slug =
      editingSlug ||
      `${form.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")}-${Date.now().toString().slice(-4)}`;

    const existingItem = editingSlug
      ? fleet.find((f) => f.slug === editingSlug)
      : undefined;

    const payload: AdminFleetItem = {
      slug,
      name: form.name.trim(),
      category: form.category,
      transmission: form.transmission,
      seats: Math.max(2, Number(form.seats) || 7),
      priceDaily: daily,
      priceWeekly: Number(form.priceWeekly) || daily * 6,
      priceMonthly: Number(form.priceMonthly) || daily * 22,
      totalUnits: total,
      availableUnits: avail,
      status: form.status,
      plateNumber: form.plateNumber.trim() || "B 1020 IN",
      image: form.image || "/images/avanza.jpeg",
      featured: existingItem ? existingItem.featured : true,
    };

    setFleet(upsertFleetItem(payload));
    setShowForm(false);
    setEditingSlug(null);
  };

  const handleDelete = (slug: string) => {
    setFleet(deleteFleetItem(slug));
    setConfirmDeleteSlug(null);
  };

  return (
    <AdminShell
      title="Kelola Armada"
      searchQuery={search}
      onSearchChange={setSearch}
    >
      {/* Top Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["Semua", "Ready", "Disewa", "Perawatan"] as const).map((tab) => (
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

        <button
          type="button"
          onClick={openAddModal}
          className="rounded-xl bg-[#1456A8] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0F4488] cursor-pointer"
        >
          + Tambah Mobil Baru
        </button>
      </div>

      {/* Add / Edit Modal Form */}
      {showForm && (
        <div className="mt-6 rounded-2xl border border-sky-200 bg-white p-6 shadow-md">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-lg font-extrabold text-[#0F2647]">
              {editingSlug ? `Edit Unit: ${form.name}` : "Tambah Unit Mobil Baru"}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Tutup
            </button>
          </div>

          <form
            onSubmit={handleSave}
            className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {/* Photo Upload Preview */}
            <div className="sm:col-span-2 lg:col-span-3 flex flex-col items-center gap-4 rounded-xl border border-dashed border-slate-300 bg-[#F8FBFF] p-4 sm:flex-row">
              <img
                src={form.image}
                alt="Preview unit"
                className="h-24 w-40 rounded-lg bg-white object-contain p-1"
              />
              <div className="flex-1 space-y-2 text-center sm:text-left">
                <p className="text-xs font-bold text-[#0F2647]">
                  Foto Unit Mobil
                </p>
                <label className="inline-flex items-center rounded-lg bg-[#1456A8] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F4488] cursor-pointer">
                  <span>
                    {uploadingPhoto
                      ? "Mengupload..."
                      : "Upload Foto dari Komputer / HP"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                Nama Mobil
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Contoh: Toyota Zenix"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-[#1456A8]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                Plat Nomor
              </label>
              <input
                type="text"
                value={form.plateNumber}
                onChange={(e) =>
                  setForm({ ...form, plateNumber: e.target.value })
                }
                placeholder="B 1234 IN"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-[#1456A8]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                Harga Sewa / Hari (Rp)
              </label>
              <input
                type="number"
                required
                value={form.priceDaily}
                onChange={(e) =>
                  setForm({ ...form, priceDaily: e.target.value })
                }
                placeholder="450000"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-[#1456A8]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                Harga Mingguan (Rp)
              </label>
              <input
                type="number"
                value={form.priceWeekly}
                onChange={(e) =>
                  setForm({ ...form, priceWeekly: e.target.value })
                }
                placeholder="2900000"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-[#1456A8]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                Total Unit / Tersedia
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={1}
                  value={form.totalUnits}
                  onChange={(e) =>
                    setForm({ ...form, totalUnits: e.target.value })
                  }
                  placeholder="Total"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#1456A8]"
                />
                <input
                  type="number"
                  min={0}
                  value={form.availableUnits}
                  onChange={(e) =>
                    setForm({ ...form, availableUnits: e.target.value })
                  }
                  placeholder="Ready"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#1456A8]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#0F2647]">
                Status Armada
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value as FleetStatus })
                }
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-[#1456A8]"
              >
                <option value="Ready">Ready</option>
                <option value="Disewa">Disewa</option>
                <option value="Perawatan">Perawatan</option>
              </select>
            </div>

            <div className="sm:col-span-2 lg:col-span-3 flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-600 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#1456A8] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#0F4488] cursor-pointer"
              >
                {editingSlug ? "Simpan Perubahan" : "Tambahkan Armada"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Fleet Cards */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredFleet.map((car) => (
          <div
            key={car.slug}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase text-[#1456A8]">
                    {car.category} &bull; {car.plateNumber}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0F2647]">
                    {car.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setFleet(toggleFleetStatus(car.slug))}
                  className={`rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                    car.status === "Ready"
                      ? "bg-emerald-100 text-emerald-700"
                      : car.status === "Disewa"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {car.status}
                </button>
              </div>

              <div className="my-4 rounded-xl bg-[#F5F9FE] p-3">
                <img
                  src={car.image}
                  alt={car.name}
                  className="mx-auto h-28 w-full object-contain"
                />
              </div>

              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Tarif Harian</span>
                  <strong className="text-[#0F2647]">
                    {formatRupiah(car.priceDaily)}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>Tarif Mingguan</span>
                  <strong className="text-[#0F2647]">
                    {formatRupiah(car.priceWeekly)}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>Ketersediaan Unit</span>
                  <strong className="text-[#0F2647]">
                    {car.availableUnits} / {car.totalUnits} Unit
                  </strong>
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              {confirmDeleteSlug === car.slug ? (
                <div className="flex items-center justify-between rounded-lg bg-rose-50 px-3 py-2 text-xs">
                  <span className="font-bold text-rose-800">Hapus mobil?</span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleDelete(car.slug)}
                      className="rounded-md bg-rose-600 px-2.5 py-1 font-bold text-white cursor-pointer"
                    >
                      Ya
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
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => openEditModal(car)}
                    className="rounded-lg bg-[#1456A8] py-2 text-xs font-bold text-white transition hover:bg-[#0F4488] cursor-pointer"
                  >
                    Edit &amp; Harga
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
    </AdminShell>
  );
}
