"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { RentalPackage, ServiceMode } from "@/lib/cars";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookingForm } from "@/components/BookingForm";
import {
  CheckCircleIcon,
  ClockIcon,
  ShieldCheckIcon,
} from "@/components/Icons";

function PesanContent() {
  const searchParams = useSearchParams();
  const mobil = searchParams.get("mobil") ?? undefined;
  const paketParam = searchParams.get("paket");
  const layananParam = searchParams.get("layanan");

  const validPaket: RentalPackage =
    paketParam === "mingguan" || paketParam === "bulanan"
      ? paketParam
      : "harian";
  const validService: ServiceMode =
    layananParam === "lepas-kunci" ? "lepas-kunci" : "dengan-driver";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <BookingForm
          initialCarSlug={mobil}
          initialPaket={validPaket}
          initialServiceMode={validService}
        />
      </div>

      <aside className="space-y-5 lg:col-span-4">
        <div className="rounded-2xl bg-[#0F294A] p-6 text-white shadow-lg">
          <h2 className="text-lg font-extrabold">Cara Pemesanan Mudah</h2>
          <ol className="mt-4 space-y-4 text-sm text-sky-100">
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1456A8] text-xs font-extrabold text-white">
                1
              </span>
              <span>
                Pilih unit mobil, paket sewa (harian/mingguan/bulanan), serta
                layanan driver atau lepas kunci.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1456A8] text-xs font-extrabold text-white">
                2
              </span>
              <span>
                Masukkan data pemesan, tanggal mulai, jam, dan alamat jemput.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-xs font-extrabold text-white">
                3
              </span>
              <span>
                Klik <strong>Pesan &amp; Kirim Langsung ke WhatsApp</strong> —
                pesan otomatis terformat &amp; terkirim ke CS kami!
              </span>
            </li>
          </ol>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h3 className="text-base font-extrabold text-[#0F2647]">
            Jaminan Layanan INAD RENT CAR
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li className="flex items-start gap-2.5">
              <ShieldCheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#1456A8]" />
              <span>Armada bersih, wangi, dan servis berkala bengkel resmi.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#1456A8]" />
              <span>Konfirmasi cepat &amp; dukungan customer service 24/7.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#1456A8]" />
              <span>Harga transparan tanpa biaya tersembunyi.</span>
            </li>
          </ul>
          <Link
            href="/armada"
            className="mt-5 inline-block text-sm font-bold text-[#1456A8] hover:underline"
          >
            Lihat detail &amp; spesifikasi semua mobil &rarr;
          </Link>
        </div>
      </aside>
    </div>
  );
}

export default function PesanPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FBFF]">
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-r from-[#0F294A] to-[#1456A8] py-10 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-extrabold sm:text-4xl">
              Pesan Mobil Sekarang
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-sky-100 sm:text-base">
              Isi formulir pemesanan di bawah ini untuk langsung terhubung ke
              WhatsApp admin INAD RENT CAR dengan detail pesanan lengkap.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                Memuat formulir pemesanan...
              </div>
            }
          >
            <PesanContent />
          </Suspense>
        </section>
      </main>

      <Footer />
    </div>
  );
}
