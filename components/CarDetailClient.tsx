"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { buildWhatsAppDirectUrl, formatRupiah } from "@/lib/cars";
import { useLiveFleet } from "@/lib/useLiveFleet";
import { BookingForm } from "./BookingForm";
import { CarCard } from "./CarCard";
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  CogIcon,
  FuelIcon,
  ShieldCheckIcon,
  UsersIcon,
  WhatsAppIcon,
} from "./Icons";

export function CarDetailClient({ slug }: { slug: string }) {
  const liveCars = useLiveFleet();

  const car = useMemo(
    () => liveCars.find((c) => c.slug === slug),
    [liveCars, slug]
  );

  const otherCars = useMemo(
    () => liveCars.filter((c) => c.slug !== slug).slice(0, 3),
    [liveCars, slug]
  );

  if (!car) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-10 shadow-xs">
          <h1 className="text-2xl font-extrabold text-[#0F2647]">
            Unit Mobil Tidak Tersedia
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Unit mobil ini mungkin telah dihapus atau diperbarui oleh admin.
            Silakan pilih unit lain yang tersedia.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/armada"
              className="rounded-lg bg-[#1456A8] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0F4488]"
            >
              Lihat Semua Armada
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-bold text-[#0F2647]"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const directWaUrl = buildWhatsAppDirectUrl(
    `Halo INAD RENT CAR, saya ingin menanyakan ketersediaan unit ${car.name} (${formatRupiah(
      car.priceDaily
    )}/hari).`
  );

  const isReady = car.fleetStatus !== "Disewa" && car.fleetStatus !== "Perawatan";

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 text-xs sm:px-6 sm:text-sm lg:px-8">
          <nav className="flex items-center gap-2 text-slate-500">
            <Link href="/" className="hover:text-[#1456A8]">
              Beranda
            </Link>
            <span>/</span>
            <Link href="/armada" className="hover:text-[#1456A8]">
              Armada
            </Link>
            <span>/</span>
            <span className="font-bold text-[#0F2647]">{car.name}</span>
          </nav>

          <Link
            href="/armada"
            className="inline-flex items-center gap-1.5 font-semibold text-[#1456A8] hover:underline"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>Kembali ke Armada</span>
          </Link>
        </div>
      </div>

      {/* Detail Content & Booking Form */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Car Overview, Specs, Features, Pricing */}
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#EAF3FB] px-3 py-1 text-xs font-bold text-[#1456A8]">
                  {car.category} &bull; Tahun {car.year}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                    isReady
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-800"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isReady ? "bg-emerald-500" : "bg-amber-500"
                    }`}
                  />
                  {isReady ? "Unit Siap Jalan" : `Status: ${car.fleetStatus}`}
                </span>
              </div>

              <h1 className="mt-3 text-3xl font-extrabold text-[#0F2647] sm:text-4xl">
                {car.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-slate-500 sm:text-base">
                {car.tagline}
              </p>

              {/* Main Studio Photo */}
              <div className="mt-6 rounded-2xl bg-gradient-to-b from-[#F4F8FD] to-[#E6EFFA] p-6 sm:p-8">
                <img
                  src={car.image}
                  alt={car.name}
                  className="mx-auto max-h-72 w-full object-contain mix-blend-multiply"
                />
              </div>

              {/* Quick Specs Pills */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                  <UsersIcon className="h-5 w-5 text-[#1456A8]" />
                  <p className="mt-1.5 text-[11px] font-medium text-slate-500">
                    Kapasitas
                  </p>
                  <p className="text-sm font-extrabold text-[#0F2647]">
                    {car.seats} Penumpang
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                  <CogIcon className="h-5 w-5 text-[#1456A8]" />
                  <p className="mt-1.5 text-[11px] font-medium text-slate-500">
                    Transmisi
                  </p>
                  <p className="text-sm font-extrabold text-[#0F2647]">
                    {car.transmission}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                  <FuelIcon className="h-5 w-5 text-[#1456A8]" />
                  <p className="mt-1.5 text-[11px] font-medium text-slate-500">
                    Bahan Bakar
                  </p>
                  <p className="text-sm font-extrabold text-[#0F2647]">
                    {car.fuel}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                  <ShieldCheckIcon className="h-5 w-5 text-[#1456A8]" />
                  <p className="mt-1.5 text-[11px] font-medium text-slate-500">
                    Layanan
                  </p>
                  <p className="text-sm font-extrabold text-[#0F2647]">
                    {car.selfDriveAvailable
                      ? "Driver / Lepas Kunci"
                      : "Dengan Driver"}
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="mt-7">
                <h2 className="text-lg font-extrabold text-[#0F2647]">
                  Tentang {car.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {car.description}
                </p>
              </div>

              {/* Detailed Specs Table */}
              <div className="mt-7 grid grid-cols-1 gap-3 rounded-xl border border-slate-100 bg-[#F8FBFF] p-4 sm:grid-cols-2">
                <div className="flex justify-between border-b border-slate-200/70 pb-2 text-sm sm:border-b-0 sm:pb-0">
                  <span className="text-slate-500">Mesin</span>
                  <span className="font-bold text-[#0F2647]">{car.engine}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/70 pb-2 text-sm sm:border-b-0 sm:pb-0">
                  <span className="text-slate-500">Bagasi</span>
                  <span className="font-bold text-[#0F2647]">{car.luggage}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Warna Unit</span>
                  <span className="font-bold text-[#0F2647]">{car.color}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Tahun Unit</span>
                  <span className="font-bold text-[#0F2647]">{car.year}</span>
                </div>
              </div>
            </div>

            {/* Pricing Breakdown Card */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-lg font-extrabold text-[#0F2647]">
                Daftar Tarif Sewa {car.name}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-sky-200 bg-[#F3F8FE] p-4">
                  <p className="text-xs font-bold uppercase text-[#1456A8]">
                    Paket Harian
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-[#0F2647]">
                    {formatRupiah(car.priceDaily)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    per hari (24 jam)
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Paket Mingguan
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-[#0F2647]">
                    {formatRupiah(car.priceWeekly)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    per 7 hari (hemat)
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Paket Bulanan
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-[#0F2647]">
                    {formatRupiah(car.priceMonthly)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    per 30 hari (korporat)
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                * Jasa Driver Profesional: +{formatRupiah(car.driverFeePerDay)}
                /hari (tidak termasuk BBM, tol, parkir, dan makan driver untuk
                luar kota).
              </p>

              {/* Features & Includes */}
              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#0F2647]">
                    Fitur &amp; Kenyamanan
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {car.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-sm text-slate-600"
                      >
                        <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#1456A8]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#0F2647]">
                    Sudah Termasuk
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {car.includes.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-start gap-2 text-sm text-slate-600"
                      >
                        <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5">
                    <a
                      href={directWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-emerald-500 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800 transition hover:bg-emerald-100"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                      <span>Tanya Ketersediaan via WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Embedded Booking Form */}
          <div id="pesan" className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <BookingForm initialCarSlug={car.slug} />
            </div>
          </div>
        </div>

        {/* Other Cars */}
        <div className="mt-16 border-t border-slate-200 pt-12">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-[#0F2647]">
              Pilihan Armada Lainnya
            </h2>
            <Link
              href="/armada"
              className="text-sm font-bold text-[#1456A8] hover:underline"
            >
              Lihat Semua &rarr;
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherCars.map((item) => (
              <CarCard key={item.slug} car={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
