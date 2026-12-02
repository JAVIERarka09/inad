"use client";

import React, { useMemo, useState } from "react";
import { Car } from "@/lib/cars";
import { useLiveFleet } from "@/lib/useLiveFleet";
import { CarCard } from "./CarCard";

const CATEGORIES: Array<"Semua" | Car["category"]> = [
  "Semua",
  "Rombongan",
  "MPV Keluarga",
  "Luxury",
  "SUV",
  "City Car",
];

export function FleetCatalog() {
  const cars = useLiveFleet();
  const [selectedCategory, setSelectedCategory] = useState<"Semua" | Car["category"]>("Semua");
  const [selectedTransmission, setSelectedTransmission] = useState<"Semua" | "Automatic" | "Manual">("Semua");
  const [query, setQuery] = useState("");

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const matchCat =
        selectedCategory === "Semua" || car.category === selectedCategory;
      const matchTrans =
        selectedTransmission === "Semua" ||
        car.transmission === selectedTransmission;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        car.name.toLowerCase().includes(q) ||
        car.category.toLowerCase().includes(q) ||
        car.tagline.toLowerCase().includes(q);
      return matchCat && matchTrans && matchQuery;
    });
  }, [cars, selectedCategory, selectedTransmission, query]);

  return (
    <div>
      {/* Filter Controls */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition cursor-pointer sm:text-sm ${
                  selectedCategory === cat
                    ? "bg-[#1456A8] text-white shadow-xs"
                    : "bg-slate-100 text-[#1E3554] hover:bg-[#EAF3FB] hover:text-[#1456A8]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <select
              value={selectedTransmission}
              onChange={(e) =>
                setSelectedTransmission(
                  e.target.value as "Semua" | "Automatic" | "Manual"
                )
              }
              aria-label="Filter transmisi"
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-[#0F2647] outline-none focus:border-[#1456A8]"
            >
              <option value="Semua">Semua Transmisi</option>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
            </select>

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama mobil..."
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F2647] outline-none focus:border-[#1456A8] sm:w-56"
            />
          </div>
        </div>
      </div>

      {/* Fleet Grid */}
      {filteredCars.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-14 text-center">
          <p className="text-base font-bold text-[#0F2647]">
            Tidak ada mobil yang cocok dengan filter Anda.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("Semua");
              setSelectedTransmission("Semua");
              setQuery("");
            }}
            className="mt-3 rounded-lg bg-[#1456A8] px-4 py-2 text-sm font-bold text-white cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCars.map((car) => (
            <CarCard key={car.slug} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}
