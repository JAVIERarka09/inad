"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Car,
  RentalPackage,
  ServiceMode,
  buildWhatsAppBookingUrl,
  calculateRentalEstimate,
  formatRupiah,
} from "@/lib/cars";
import { addCustomerBooking } from "@/lib/adminStore";
import { useLiveFleet } from "@/lib/useLiveFleet";
import { useAuth } from "./AuthContext";
import {
  CalendarIcon,
  CheckCircleIcon,
  MailIcon,
  MapPinIcon,
  UserIcon,
  WhatsAppIcon,
} from "./Icons";

interface BookingFormProps {
  initialCarSlug?: string;
  initialPaket?: RentalPackage;
  initialServiceMode?: ServiceMode;
  lockCar?: boolean;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function BookingForm({
  initialCarSlug,
  initialPaket = "harian",
  initialServiceMode = "dengan-driver",
  lockCar = false,
}: BookingFormProps) {
  const { user } = useAuth();
  const liveCars = useLiveFleet();

  const [carSlug, setCarSlug] = useState<string>(
    initialCarSlug && liveCars.some((c) => c.slug === initialCarSlug)
      ? initialCarSlug
      : liveCars[0]?.slug || "toyota-hiace"
  );
  const [paket, setPaket] = useState<RentalPackage>(initialPaket);
  const [serviceMode, setServiceMode] = useState<ServiceMode>(initialServiceMode);
  const [nama, setNama] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  // Today's date is read in the browser (not during prerender) so it is
  // always current for the visitor.
  const [today, setToday] = useState("");
  const [startDate, setStartDate] = useState("");
  const [pickupTime, setPickupTime] = useState("08:00");
  const [duration, setDuration] = useState<number>(1);
  const [pickupLocation, setPickupLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  useEffect(() => {
    const now = getTodayIsoDate();
    setToday(now);
    setStartDate((prev) => prev || now);
  }, []);

  // Sync user profile when logged in
  useEffect(() => {
    if (user) {
      setNama((prev) => prev || user.nama);
      setWhatsapp((prev) => prev || user.whatsapp);
      setEmail((prev) => prev || user.email);
    }
  }, [user]);

  // Sync prop changes and live fleet updates
  useEffect(() => {
    if (initialCarSlug && liveCars.some((c) => c.slug === initialCarSlug)) {
      setCarSlug(initialCarSlug);
    } else if (liveCars.length > 0 && !liveCars.some((c) => c.slug === carSlug)) {
      setCarSlug(liveCars[0].slug);
    }
  }, [initialCarSlug, liveCars, carSlug]);

  const selectedCar: Car = useMemo(
    () => liveCars.find((c) => c.slug === carSlug) || liveCars[0],
    [liveCars, carSlug]
  );

  // Ensure service mode is valid when car doesn't support lepas kunci
  useEffect(() => {
    if (!selectedCar.selfDriveAvailable && serviceMode === "lepas-kunci") {
      setServiceMode("dengan-driver");
    }
  }, [selectedCar, serviceMode]);

  const estimate = useMemo(
    () => calculateRentalEstimate(selectedCar, paket, duration, serviceMode),
    [selectedCar, paket, duration, serviceMode]
  );

  const durationUnitLabel =
    paket === "harian" ? "Hari" : paket === "mingguan" ? "Minggu" : "Bulan";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!nama.trim()) {
      setError("Mohon masukkan nama lengkap Anda.");
      return;
    }
    const cleanPhone = whatsapp.replace(/[^\d+]/g, "");
    if (cleanPhone.length < 9) {
      setError("Mohon masukkan nomor WhatsApp yang valid (contoh: 081234567890).");
      return;
    }
    if (!startDate) {
      setError("Mohon pilih tanggal mulai sewa.");
      return;
    }
    if (!pickupLocation.trim()) {
      setError("Mohon masukkan lokasi penjemputan atau pengantaran mobil.");
      return;
    }

    const waUrl = buildWhatsAppBookingUrl({
      nama: nama.trim(),
      whatsapp: whatsapp.trim(),
      email: email.trim() || undefined,
      carName: selectedCar.name,
      paket,
      serviceMode,
      startDate,
      pickupTime,
      duration,
      pickupLocation: pickupLocation.trim(),
      notes: notes.trim(),
      estimatedTotal: estimate.total,
    });

    // Save booking so it appears immediately inside the Admin Dashboard
    addCustomerBooking({
      customerName: nama.trim(),
      customerWhatsapp: whatsapp.trim(),
      customerEmail: email.trim() || undefined,
      carSlug: selectedCar.slug,
      carName: selectedCar.name,
      paket,
      serviceMode,
      startDate,
      pickupTime,
      duration,
      pickupLocation: pickupLocation.trim(),
      notes: notes.trim(),
      totalPrice: estimate.total,
    });

    setSubmittedWaUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_12px_36px_rgba(15,38,71,0.08)] sm:p-8"
    >
      <div className="mb-6 border-b border-slate-100 pb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF3FB] px-3 py-1 text-xs font-bold text-[#1456A8]">
          Konfirmasi Instan via WhatsApp
        </span>
        <h3 className="mt-2.5 text-xl font-extrabold text-[#0F2647] sm:text-2xl">
          Form Data Pemesanan Mobil
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Lengkapi data pemesanan di bawah ini, lalu klik tombol untuk langsung
          terhubung ke WhatsApp CS kami.
        </p>
      </div>

      <div className="space-y-5">
        {/* Car Selection */}
        <div>
          <label
            htmlFor="carSlug"
            className="mb-1.5 block text-sm font-bold text-[#0F2647]"
          >
            Pilihan Mobil
          </label>
          {lockCar ? (
            <div className="flex items-center justify-between rounded-xl border border-sky-200 bg-[#F4F9FF] px-4 py-3">
              <div>
                <p className="font-bold text-[#0F2647]">{selectedCar.name}</p>
                <p className="text-xs text-slate-600">{selectedCar.shortSpec}</p>
              </div>
              <span className="text-sm font-extrabold text-[#1456A8]">
                {formatRupiah(selectedCar.priceDaily)}/hari
              </span>
            </div>
          ) : (
            <select
              id="carSlug"
              value={carSlug}
              onChange={(e) => setCarSlug(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#0F2647] outline-none transition focus:border-[#1456A8] focus:ring-2 focus:ring-[#1456A8]/20"
            >
              {liveCars.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name} ({c.seats} Penumpang • {c.transmission}) —{" "}
                  {formatRupiah(c.priceDaily)}/hari
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Paket Sewa & Layanan */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <span className="mb-1.5 block text-sm font-bold text-[#0F2647]">
              Paket Sewa
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(["harian", "mingguan", "bulanan"] as RentalPackage[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPaket(item)}
                  className={`rounded-lg border px-2.5 py-2 text-xs font-bold capitalize transition cursor-pointer ${
                    paket === item
                      ? "border-[#1456A8] bg-[#1456A8] text-white shadow-xs"
                      : "border-slate-200 bg-slate-50 text-[#1E3554] hover:border-slate-300"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-bold text-[#0F2647]">
              Layanan
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setServiceMode("dengan-driver")}
                className={`rounded-lg border px-3 py-2 text-xs font-bold transition cursor-pointer ${
                  serviceMode === "dengan-driver"
                    ? "border-[#1456A8] bg-[#1456A8] text-white shadow-xs"
                    : "border-slate-200 bg-slate-50 text-[#1E3554] hover:border-slate-300"
                }`}
              >
                Dengan Driver
              </button>
              <button
                type="button"
                disabled={!selectedCar.selfDriveAvailable}
                onClick={() => setServiceMode("lepas-kunci")}
                className={`rounded-lg border px-3 py-2 text-xs font-bold transition ${
                  !selectedCar.selfDriveAvailable
                    ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
                    : serviceMode === "lepas-kunci"
                    ? "cursor-pointer border-[#1456A8] bg-[#1456A8] text-white shadow-xs"
                    : "cursor-pointer border-slate-200 bg-slate-50 text-[#1E3554] hover:border-slate-300"
                }`}
              >
                Lepas Kunci
              </button>
            </div>
            {!selectedCar.selfDriveAvailable && (
              <p className="mt-1 text-[11px] text-amber-700">
                Unit {selectedCar.name} khusus layanan Dengan Driver.
              </p>
            )}
          </div>
        </div>

        {/* Data Pemesan */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nama"
              className="mb-1.5 block text-sm font-bold text-[#0F2647]"
            >
              Nama Lengkap <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <UserIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="nama"
                type="text"
                required
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Masukkan nama lengkap"
                className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-4 text-sm text-[#0F2647] outline-none transition focus:border-[#1456A8] focus:ring-2 focus:ring-[#1456A8]/20"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="whatsapp"
              className="mb-1.5 block text-sm font-bold text-[#0F2647]"
            >
              Nomor WhatsApp <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <WhatsAppIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#25D366]" />
              <input
                id="whatsapp"
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="08xxxxxxxxxx"
                className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-4 text-sm text-[#0F2647] outline-none transition focus:border-[#1456A8] focus:ring-2 focus:ring-[#1456A8]/20"
              />
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-bold text-[#0F2647]"
          >
            Email <span className="text-xs font-normal text-slate-400">(opsional)</span>
          </label>
          <div className="relative">
            <MailIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="contoh@email.com"
              className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-4 text-sm text-[#0F2647] outline-none transition focus:border-[#1456A8] focus:ring-2 focus:ring-[#1456A8]/20"
            />
          </div>
        </div>

        {/* Tanggal, Jam, Durasi */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="startDate"
              className="mb-1.5 block text-sm font-bold text-[#0F2647]"
            >
              Tanggal Mulai <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <CalendarIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="startDate"
                type="date"
                required
                min={today || undefined}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-3 text-sm text-[#0F2647] outline-none transition focus:border-[#1456A8] focus:ring-2 focus:ring-[#1456A8]/20"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="pickupTime"
              className="mb-1.5 block text-sm font-bold text-[#0F2647]"
            >
              Jam Jemput
            </label>
            <input
              id="pickupTime"
              type="time"
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2647] outline-none transition focus:border-[#1456A8] focus:ring-2 focus:ring-[#1456A8]/20"
            />
          </div>

          <div>
            <label
              htmlFor="duration"
              className="mb-1.5 block text-sm font-bold text-[#0F2647]"
            >
              Durasi ({durationUnitLabel})
            </label>
            <div className="flex items-center rounded-xl border border-slate-300 bg-white">
              <button
                type="button"
                onClick={() => setDuration((d) => Math.max(1, d - 1))}
                className="px-3.5 py-2.5 text-base font-bold text-slate-600 hover:text-[#1456A8] cursor-pointer"
                aria-label="Kurangi durasi"
              >
                −
              </button>
              <input
                id="duration"
                type="number"
                min={1}
                max={60}
                value={duration}
                onChange={(e) =>
                  setDuration(Math.max(1, Number(e.target.value) || 1))
                }
                className="w-full text-center text-sm font-bold text-[#0F2647] outline-none"
              />
              <button
                type="button"
                onClick={() => setDuration((d) => Math.min(60, d + 1))}
                className="px-3.5 py-2.5 text-base font-bold text-slate-600 hover:text-[#1456A8] cursor-pointer"
                aria-label="Tambah durasi"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Lokasi Jemput */}
        <div>
          <label
            htmlFor="pickupLocation"
            className="mb-1.5 block text-sm font-bold text-[#0F2647]"
          >
            Lokasi Jemput / Antar <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <MapPinIcon className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              id="pickupLocation"
              type="text"
              required
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              placeholder="Contoh: Bandara Soekarno-Hatta Terminal 3 /  Sudirman Jakarta"
              className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-4 text-sm text-[#0F2647] outline-none transition focus:border-[#1456A8] focus:ring-2 focus:ring-[#1456A8]/20"
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[
              "Bandara Soekarno-Hatta",
              "Stasiun Gambir",
              "Jakarta Selatan",
              "Bekasi / Depok",
            ].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setPickupLocation(preset)}
                className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 transition hover:bg-[#EAF3FB] hover:text-[#1456A8] cursor-pointer"
              >
                + {preset}
              </button>
            ))}
          </div>
        </div>

        {/* Catatan */}
        <div>
          <label
            htmlFor="notes"
            className="mb-1.5 block text-sm font-bold text-[#0F2647]"
          >
            Catatan Tambahan <span className="text-xs font-normal text-slate-400">(opsional)</span>
          </label>
          <textarea
            id="notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Tujuan perjalanan (misal: Bandung/Puncak), kebutuhan car seat, dll."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2647] outline-none transition focus:border-[#1456A8] focus:ring-2 focus:ring-[#1456A8]/20"
          />
        </div>

        {/* Ringkasan Estimasi Harga */}
        <div className="rounded-xl border border-sky-200 bg-[#F3F8FE] p-4">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>
              Sewa {selectedCar.name} ({duration} {durationUnitLabel.toLowerCase()})
            </span>
            <span className="font-semibold text-[#0F2647]">
              {formatRupiah(estimate.unitPrice * Math.max(1, duration))}
            </span>
          </div>
          {serviceMode === "dengan-driver" && (
            <div className="mt-1.5 flex items-center justify-between text-xs text-slate-600">
              <span>Jasa Driver Profesional ({estimate.totalDays} hari)</span>
              <span className="font-semibold text-[#0F2647]">
                {formatRupiah(estimate.driverTotal)}
              </span>
            </div>
          )}
          <div className="mt-3 flex items-center justify-between border-t border-sky-200/80 pt-2.5">
            <span className="text-sm font-bold text-[#0F2647]">
              Estimasi Total Biaya
            </span>
            <span className="text-xl font-extrabold text-[#1456A8]">
              {formatRupiah(estimate.total)}
            </span>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3.5 text-base font-extrabold text-white shadow-[0_10px_24px_rgba(37,211,102,0.35)] transition hover:bg-[#1EBE5A] cursor-pointer"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span>Pesan &amp; Kirim Langsung ke WhatsApp</span>
        </button>

        {submittedWaUrl && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <div className="flex items-start gap-2.5">
              <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="font-bold">
                  Data pemesanan siap dikirim ke WhatsApp!
                </p>
                <p className="mt-1 text-xs text-emerald-800">
                  Jika tab WhatsApp tidak terbuka otomatis, klik tombol di bawah
                  ini:
                </p>
                <a
                  href={submittedWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-2 rounded-lg bg-[#1456A8] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F4488]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Buka Chat WhatsApp Sekarang</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
