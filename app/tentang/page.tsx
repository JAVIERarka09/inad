import React from "react";
import Link from "next/link";
import { buildWhatsAppDirectUrl } from "@/lib/cars";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  ShieldCheckIcon,
  StarIcon,
  UsersIcon,
  WhatsAppIcon,
} from "@/components/Icons";

export default function TentangPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-r from-[#0F294A] to-[#1456A8] py-14 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-100">
              Profil Perusahaan
            </span>
            <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Tentang INAD RENT CAR
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-sky-100 sm:text-base">
              Partner transportasi darat terpercaya untuk perjalanan bisnis,
              wisata keluarga, tamu VIP, dan kebutuhan mobilitas korporat di
              Indonesia.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <h2 className="text-2xl font-extrabold text-[#0F2647]">
                Komitmen Kami: Aman, Nyaman, dan Tepat Waktu
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                INAD RENT CAR hadir untuk memberikan pengalaman sewa mobil yang
                praktis tanpa proses berbelit-belit. Setiap unit dalam armada
                kami menjalani inspeksi rutin, pembersihan menyeluruh sebelum
                keberangkatan, serta dilindungi asuransi kendaraan resmi.
              </p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Mulai dari city car yang gesit, MPV keluarga seperti Toyota
                Avanza dan Innova, minibus Toyota Hiace untuk rombongan hingga
                14 penumpang, hingga Toyota Alphard untuk kebutuhan eksekutif
                dan acara istimewa — semua tersedia dengan tarif transparan.
              </p>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                {[
                  "Unit tahun muda & servis bengkel resmi",
                  "Driver berpengalaman, sopan, dan hafal rute",
                  "Bisa lepas kunci atau dengan driver",
                  "Booking cepat & konfirmasi langsung via WhatsApp",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-[#F4F8FD] p-3.5 text-sm font-semibold text-[#0F2647]"
                  >
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#1456A8]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <div className="rounded-2xl bg-[#EAF3FB] p-6">
                <StarIcon className="h-7 w-7 text-[#1456A8]" filled />
                <p className="mt-3 text-3xl font-extrabold text-[#0F2647]">4.9/5</p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Rating kepuasan pelanggan dari 500+ ulasan
                </p>
              </div>
              <div className="rounded-2xl bg-[#EAF3FB] p-6">
                <ClockIcon className="h-7 w-7 text-[#1456A8]" />
                <p className="mt-3 text-3xl font-extrabold text-[#0F2647]">24/7</p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Layanan customer service &amp; bantuan darurat
                </p>
              </div>
              <div className="rounded-2xl bg-[#EAF3FB] p-6">
                <ShieldCheckIcon className="h-7 w-7 text-[#1456A8]" />
                <p className="mt-3 text-3xl font-extrabold text-[#0F2647]">100%</p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Armada diasuransikan &amp; inspeksi rutin
                </p>
              </div>
              <div className="rounded-2xl bg-[#EAF3FB] p-6">
                <UsersIcon className="h-7 w-7 text-[#1456A8]" />
                <p className="mt-3 text-3xl font-extrabold text-[#0F2647]">1.500+</p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Perjalanan keluarga &amp; korporat selesai aman
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/armada"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1456A8] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0F4488]"
            >
              <span>Jelajahi Armada Kami</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <a
              href={buildWhatsAppDirectUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1EBE5A]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Hubungi Tim Kami</span>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
