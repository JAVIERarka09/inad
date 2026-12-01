"use client";

import React, { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CARS, RentalPackage, formatRupiah } from "@/lib/cars";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CheckCircleIcon, ShieldCheckIcon } from "@/components/Icons";

function HargaContent() {
  const searchParams = useSearchParams();
  const paketQuery = searchParams.get("paket");
  const [selectedPaket, setSelectedPaket] = useState<RentalPackage>("harian");

  useEffect(() => {
    if (
      paketQuery === "harian" ||
      paketQuery === "mingguan" ||
      paketQuery === "bulanan"
    ) {
      setSelectedPaket(paketQuery);
    }
  }, [paketQuery]);

  return (
    <>
      {/* Package Switcher */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {(
          [
            { id: "harian", label: "Sewa Harian", desc: "Fleksibel 24 jam" },
            { id: "mingguan", label: "Sewa Mingguan", desc: "Hemat s/d 10%" },
            { id: "bulanan", label: "Sewa Bulanan", desc: "Terbaik untuk korporat" },
          ] as Array<{ id: RentalPackage; label: string; desc: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSelectedPaket(tab.id)}
            className={`rounded-xl border px-5 py-3 text-left transition cursor-pointer ${
              selectedPaket === tab.id
                ? "border-[#1456A8] bg-[#1456A8] text-white shadow-md"
                : "border-slate-200 bg-white text-[#0F2647] hover:border-[#1456A8]/50"
            }`}
          >
            <p className="text-sm font-extrabold">{tab.label}</p>
            <p
              className={`text-xs ${
                selectedPaket === tab.id ? "text-sky-100" : "text-slate-500"
              }`}
            >
              {tab.desc}
            </p>
          </button>
        ))}
      </div>

      {/* Pricing Cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {CARS.map((car) => {
          const price =
            selectedPaket === "harian"
              ? car.priceDaily
              : selectedPaket === "mingguan"
              ? car.priceWeekly
              : car.priceMonthly;
          const unitLabel =
            selectedPaket === "harian"
              ? "/ hari"
              : selectedPaket === "mingguan"
              ? "/ minggu"
              : "/ bulan";

          return (
            <div
              key={car.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition hover:border-sky-200 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#EAF3FB] px-3 py-1 text-xs font-bold text-[#1456A8]">
                    {car.category}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {car.seats} Penumpang • {car.transmission}
                  </span>
                </div>

                <Link href={`/armada/${car.slug}`} className="mt-4 block">
                  <div className="rounded-xl bg-[#F6FAFF] p-4">
                    <Image
                      src={car.image}
                      alt={car.name}
                      width={320}
                      height={190}
                      className="mx-auto h-32 w-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <h2 className="mt-4 text-xl font-extrabold text-[#0F2647] hover:text-[#1456A8]">
                    {car.name}
                  </h2>
                </Link>

                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl font-extrabold text-[#1456A8]">
                    {formatRupiah(price)}
                  </span>
                  <span className="text-sm font-medium text-slate-500">
                    {unitLabel}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircleIcon className="h-4 w-4 text-[#1456A8]" />
                    <span>
                      {car.selfDriveAvailable
                        ? "Tersedia Lepas Kunci & Dengan Driver"
                        : "Tersedia Layanan Dengan Driver"}
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircleIcon className="h-4 w-4 text-[#1456A8]" />
                    <span>
                      Tambahan Driver: {formatRupiah(car.driverFeePerDay)}/hari
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheckIcon className="h-4 w-4 text-emerald-600" />
                    <span>Asuransi kendaraan &amp; layanan darurat 24/7</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <Link
                  href={`/armada/${car.slug}`}
                  className="rounded-lg border border-slate-300 py-2.5 text-center text-xs font-bold text-[#0F2647] transition hover:border-[#1456A8] hover:text-[#1456A8]"
                >
                  Lihat Detail
                </Link>
                <Link
                  href={`/pesan?mobil=${car.slug}&paket=${selectedPaket}`}
                  className="rounded-lg bg-[#1456A8] py-2.5 text-center text-xs font-bold text-white transition hover:bg-[#0F4488]"
                >
                  Pesan Paket Ini
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Driver & Lepas Kunci Info Section */}
      <div
        id="layanan-sewa"
        className="mt-14 grid grid-cols-1 gap-6 rounded-2xl border border-sky-100 bg-white p-6 shadow-xs md:grid-cols-2 md:p-8"
      >
        <div className="rounded-xl bg-[#F4F8FD] p-5">
          <h3 className="text-lg font-extrabold text-[#0F2647]">
            Layanan Dengan Driver Profesional
          </h3>
          <p className="mt-1.5 text-sm text-slate-600">
            Cocok untuk perjalanan wisata, kunjungan bisnis, atau rombongan agar
            Anda bisa beristirahat dengan nyaman sepanjang perjalanan.
          </p>
          <Link
            href="/pesan?layanan=dengan-driver"
            className="mt-4 inline-block rounded-lg bg-[#1456A8] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F4488]"
          >
            Pesan Dengan Driver
          </Link>
        </div>

        <div className="rounded-xl bg-[#F4F8FD] p-5">
          <h3 className="text-lg font-extrabold text-[#0F2647]">
            Layanan Lepas Kunci (Self-Drive)
          </h3>
          <p className="mt-1.5 text-sm text-slate-600">
            Privasi penuh untuk berkendara sendiri (tersedia untuk Avanza,
            Innova, Fortuner, dan Brio RS dengan verifikasi KTP &amp; SIM A).
          </p>
          <Link
            href="/pesan?layanan=lepas-kunci"
            className="mt-4 inline-block rounded-lg border border-[#1456A8] bg-white px-4 py-2 text-xs font-bold text-[#1456A8] hover:bg-[#EAF3FB]"
          >
            Pesan Lepas Kunci
          </Link>
        </div>
      </div>
    </>
  );
}

export default function HargaPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FBFF]">
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-r from-[#0F294A] to-[#1456A8] py-12 text-white">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-3xl font-extrabold sm:text-4xl">
              Daftar Harga Transparan
            </h1>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-sky-100 sm:text-base">
              Tanpa biaya tersembunyi. Pilih paket sewa harian, mingguan, atau
              bulanan sesuai kebutuhan perjalanan Anda.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="py-12 text-center text-sm text-slate-500">
                Memuat daftar harga...
              </div>
            }
          >
            <HargaContent />
          </Suspense>
        </section>
      </main>

      <Footer />
    </div>
  );
}
