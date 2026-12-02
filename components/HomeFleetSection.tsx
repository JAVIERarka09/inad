"use client";

import React from "react";
import Link from "next/link";
import { useLiveFleet } from "@/lib/useLiveFleet";
import { CarCard } from "./CarCard";
import { ArrowRightIcon } from "./Icons";

export function HomeFleetSection() {
  const cars = useLiveFleet();
  const featured = cars.filter((c) => c.featured);
  const displayCars = featured.length > 0 ? featured : cars.slice(0, 4);

  return (
    <section
      id="armada"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18"
    >
      <div className="text-center">
        <h2 className="text-2xl font-extrabold text-[#0F2647] sm:text-3xl">
          Armada Kami
        </h2>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Pilih mobil terbaik sesuai kebutuhan Anda dengan harga sewa per hari
        </p>
      </div>

      {displayCars.length === 0 ? (
        <div className="mt-9 rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-12 text-center text-sm text-slate-500">
          Belum ada unit armada yang tersedia saat ini.
        </div>
      ) : (
        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayCars.map((car) => (
            <CarCard key={car.slug} car={car} />
          ))}
        </div>
      )}

      <div className="mt-9 text-center">
        <Link
          href="/armada"
          className="inline-flex items-center gap-2 rounded-lg border border-[#1456A8] bg-white px-6 py-2.5 text-sm font-bold text-[#1456A8] transition hover:bg-[#EAF3FB]"
        >
          <span>Lihat Semua Armada ({cars.length} Pilihan Mobil)</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
