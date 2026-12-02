import React from "react";
import Link from "next/link";
import { formatRupiah } from "@/lib/cars";
import { LiveCar } from "@/lib/useLiveFleet";
import { ArrowRightIcon, SeatIcon } from "./Icons";

interface CarCardProps {
  car: LiveCar;
}

export function CarCard({ car }: CarCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-slate-100 bg-white p-5 shadow-[0_8px_28px_rgba(15,38,71,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_14px_34px_rgba(20,86,168,0.14)]">
      <div>
        <Link
          href={`/armada/${car.slug}`}
          className="relative block overflow-hidden rounded-lg bg-gradient-to-b from-[#F8FBFF] to-[#EEF4FB] px-3 py-4"
        >
          <span className="absolute right-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#1456A8] shadow-xs">
            {car.category}
          </span>
          {car.fleetStatus && (
            <span
              className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold shadow-xs ${
                car.fleetStatus === "Ready"
                  ? "bg-emerald-100 text-emerald-700"
                  : car.fleetStatus === "Disewa"
                  ? "bg-amber-100 text-amber-800"
                  : "bg-slate-200 text-slate-700"
              }`}
            >
              {car.fleetStatus === "Ready" ? "Tersedia" : car.fleetStatus}
            </span>
          )}
          <img
            src={car.image}
            alt={car.name}
            className="mx-auto h-36 w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <div className="mt-4 text-center">
          <Link
            href={`/armada/${car.slug}`}
            className="text-lg font-extrabold text-[#0F2647] transition-colors hover:text-[#1456A8]"
          >
            {car.name}
          </Link>
          <p className="mt-1 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500">
            <SeatIcon className="h-3.5 w-3.5 text-[#1456A8]" />
            <span>{car.shortSpec}</span>
          </p>
          <p className="mt-2.5 text-xl font-extrabold text-[#0F2647]">
            {formatRupiah(car.priceDaily)}{" "}
            <span className="text-sm font-semibold text-slate-500">/ hari</span>
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <Link
          href={`/pesan?mobil=${car.slug}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1456A8] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F4488]"
        >
          <span>Pesan Sekarang</span>
        </Link>
        <Link
          href={`/armada/${car.slug}`}
          className="inline-flex w-full items-center justify-center gap-1 rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-2 text-xs font-semibold text-[#1E3554] transition hover:border-[#1456A8]/40 hover:bg-[#EAF3FB] hover:text-[#1456A8]"
        >
          <span>Lihat Detail Mobil</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
