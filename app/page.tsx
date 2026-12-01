import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CARS, TESTIMONIALS, buildWhatsAppDirectUrl } from "@/lib/cars";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CarCard } from "@/components/CarCard";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  ShieldCheckIcon,
  StarIcon,
  UsersIcon,
  WalletIcon,
  WhatsAppIcon,
} from "@/components/Icons";

export default function HomePage() {
  const featuredCars = CARS.filter((c) => c.featured);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#EDF5FD] via-[#F5F9FE] to-[#D7E8F9]">
          {/* Subtle decorative light arcs */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sky-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
            <div className="relative z-10 lg:col-span-6">
              <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0F2647] sm:text-4xl lg:text-[46px]">
                Sewa Mobil Terpercaya untuk Perjalanan Anda
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#334E73] sm:text-[17px]">
                INAD RENT CAR - Layanan sewa mobil profesional, aman, nyaman,
                dan harga terbaik untuk kebutuhan perjalanan bisnis, wisata,
                maupun keluarga.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/pesan"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1456A8] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(20,86,168,0.28)] transition hover:bg-[#0F4488]"
                >
                  <span>Sewa Sekarang</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/armada"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-[#0F2647] shadow-xs transition hover:border-[#1456A8] hover:text-[#1456A8]"
                >
                  Lihat Armada
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 inline-flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl border border-white/80 bg-white/75 px-5 py-3.5 shadow-sm backdrop-blur-xs">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0F2647] sm:text-sm">
                  <ShieldCheckIcon className="h-5 w-5 text-[#1456A8]" />
                  <span>Asuransi Lengkap</span>
                </div>
                <div className="hidden h-5 w-px bg-slate-200 sm:block" />
                <div className="flex items-center gap-2 text-xs text-[#0F2647] sm:text-sm">
                  <StarIcon className="h-5 w-5 text-[#1456A8]" />
                  <div>
                    <p className="font-bold leading-tight">4.9/5 Rating</p>
                    <p className="text-[11px] text-slate-500">500+ Ulasan</p>
                  </div>
                </div>
                <div className="hidden h-5 w-px bg-slate-200 sm:block" />
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0F2647] sm:text-sm">
                  <ClockIcon className="h-5 w-5 text-[#1456A8]" />
                  <span>Layanan 24/7</span>
                </div>
              </div>
            </div>

            {/* Hero Vehicle Visual */}
            <div className="relative z-10 lg:col-span-6">
              <div className="relative mx-auto max-w-xl">
                <div className="absolute inset-x-8 bottom-3 h-10 rounded-full bg-[#0F2647]/15 blur-xl" />
                <Image
                  src="/images/tampilan.jpeg"
                  alt="Toyota Innova Zenix — Armada INAD RENT CAR"
                  width={640}
                  height={380}
                  priority
                  className="relative w-full mix-blend-multiply drop-shadow-[0_18px_28px_rgba(15,38,71,0.16)]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ARMADA KAMI */}
        <section id="armada" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-[#0F2647] sm:text-3xl">
              Armada Kami
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Pilih mobil terbaik sesuai kebutuhan Anda dengan harga sewa per hari
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCars.map((car) => (
              <CarCard key={car.slug} car={car} />
            ))}
          </div>

          <div className="mt-9 text-center">
            <Link
              href="/armada"
              className="inline-flex items-center gap-2 rounded-lg border border-[#1456A8] bg-white px-6 py-2.5 text-sm font-bold text-[#1456A8] transition hover:bg-[#EAF3FB]"
            >
              <span>Lihat Semua Armada ({CARS.length} Pilihan Mobil)</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* MENGAPA MEMILIH INAD RENT CAR / KENAPA PILIH KAMI */}
        <section className="bg-gradient-to-b from-[#F4F8FD] to-white py-14 lg:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-2xl font-extrabold uppercase tracking-wide text-[#0A3D7A] sm:text-3xl">
                KENAPA PILIH KAMI
              </h2>
              <div className="mx-auto mt-2.5 h-1 w-14 rounded-full bg-[#1456A8]" />
            </div>

            {/* 3 Blue Cards */}
            <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-2xl bg-gradient-to-b from-[#CEE3FC] to-[#DCEBFE] p-7 text-center shadow-[0_8px_24px_rgba(20,86,168,0.1)]">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1456A8] text-white shadow-sm">
                  <ShieldCheckIcon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-[#0F2647]">
                  Armada Terawat
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#294366]">
                  Semua mobil rutin diservis dan dibersihkan untuk kenyamanan
                  &amp; keamanan Anda
                </p>
              </div>

              <div className="rounded-2xl bg-gradient-to-b from-[#CEE3FC] to-[#DCEBFE] p-7 text-center shadow-[0_8px_24px_rgba(20,86,168,0.1)]">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1456A8] text-white shadow-sm">
                  <WalletIcon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-[#0F2647]">
                  Harga Transparan
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#294366]">
                  Tanpa biaya tersembunyi. Harga jelas, kompetitif, dan sesuai
                  kebutuhan Anda
                </p>
              </div>

              <div className="rounded-2xl bg-gradient-to-b from-[#CEE3FC] to-[#DCEBFE] p-7 text-center shadow-[0_8px_24px_rgba(20,86,168,0.1)]">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1456A8] text-white shadow-sm">
                  <ClockIcon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-[#0F2647]">
                  Layanan 24/7
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#294366]">
                  Tim customer service siap membantu Anda kapan saja melalui
                  WhatsApp
                </p>
              </div>
            </div>

            {/* 4 Pillar Strip from Homepage Mockup */}
            <div className="mt-10 rounded-2xl border border-sky-100 bg-[#EAF3FB]/70 px-6 py-6">
              <p className="text-center text-base font-extrabold text-[#0F2647] sm:text-lg">
                Mengapa Memilih INAD RENT CAR?
              </p>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex items-start gap-3">
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#1456A8]" />
                  <div>
                    <h4 className="text-sm font-bold text-[#0F2647]">Harga Terbaik</h4>
                    <p className="text-xs text-slate-600">
                      Harga kompetitif dan transparan
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#1456A8]" />
                  <div>
                    <h4 className="text-sm font-bold text-[#0F2647]">Layanan 24/7</h4>
                    <p className="text-xs text-slate-600">
                      Tim support siap membantu kapan saja
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#1456A8]" />
                  <div>
                    <h4 className="text-sm font-bold text-[#0F2647]">
                      Aman &amp; Terpercaya
                    </h4>
                    <p className="text-xs text-slate-600">
                      Armada terawat dan diasuransikan
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <UsersIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#1456A8]" />
                  <div>
                    <h4 className="text-sm font-bold text-[#0F2647]">
                      Driver Profesional
                    </h4>
                    <p className="text-xs text-slate-600">
                      Driver berpengalaman &amp; ramah
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CARA PEMESANAN — 3 LANGKAH MUDAH */}
        <section className="bg-[#E8F1FC] py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-xl font-extrabold uppercase tracking-wide text-[#0A3D7A] sm:text-2xl">
                CARA PEMESANAN — 3 LANGKAH MUDAH
              </h2>
              <p className="mt-1.5 text-sm text-[#294366]">
                Proses mudah, cepat, dan praktis hanya dalam 3 langkah
              </p>
            </div>

            <div className="relative mt-11 grid grid-cols-1 gap-6 md:grid-cols-3">
              {/* Connecting line on desktop */}
              <div className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden h-1 bg-[#B6D4F8] md:block" />

              <Link
                href="/armada"
                className="relative rounded-2xl bg-white p-6 pt-8 text-center shadow-[0_8px_24px_rgba(15,38,71,0.07)] transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="absolute -top-4 left-1/2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-[#1456A8] text-xs font-extrabold text-white shadow-md">
                  01
                </span>
                <h3 className="text-base font-extrabold text-[#0F2647]">
                  Pilih Mobil
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Pilih mobil sesuai kebutuhan dan tanggal sewa Anda
                </p>
              </Link>

              <Link
                href="/pesan"
                className="relative rounded-2xl bg-white p-6 pt-8 text-center shadow-[0_8px_24px_rgba(15,38,71,0.07)] transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="absolute -top-4 left-1/2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-[#1456A8] text-xs font-extrabold text-white shadow-md">
                  02
                </span>
                <h3 className="text-base font-extrabold text-[#0F2647]">
                  Isi Data &amp; Tanggal
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Lengkapi data diri, lokasi jemput, dan durasi sewa
                </p>
              </Link>

              <a
                href={buildWhatsAppDirectUrl(
                  "Halo INAD RENT CAR, saya ingin konfirmasi pemesanan mobil."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="relative rounded-2xl bg-white p-6 pt-8 text-center shadow-[0_8px_24px_rgba(15,38,71,0.07)] transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="absolute -top-4 left-1/2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-[#1456A8] text-xs font-extrabold text-white shadow-md">
                  03
                </span>
                <h3 className="text-base font-extrabold text-[#0F2647]">
                  Bayar &amp; Konfirmasi
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Konfirmasi via WhatsApp dan lakukan pembayaran aman
                </p>
              </a>
            </div>
          </div>
        </section>

        {/* TESTIMONI PELANGGAN */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold uppercase tracking-wide text-[#0A3D7A] sm:text-3xl">
              TESTIMONI PELANGGAN
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Apa kata mereka yang sudah menggunakan layanan kami
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_8px_28px_rgba(15,38,71,0.06)]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1976D2] text-base font-extrabold text-white">
                    {item.initials}
                  </div>
                  <div>
                    <div className="flex items-center gap-0.5 text-[#1976D2]">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <StarIcon key={idx} className="h-3.5 w-3.5" filled />
                      ))}
                    </div>
                    <h3 className="mt-0.5 text-base font-bold text-[#0F2647]">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-500">{item.city}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#1E3554]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Direct Booking Banner */}
          <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl bg-gradient-to-r from-[#0F294A] to-[#1456A8] px-6 py-8 text-white shadow-lg sm:flex-row sm:px-10">
            <div>
              <h3 className="text-xl font-extrabold sm:text-2xl">
                Siap Berangkat Hari Ini?
              </h3>
              <p className="mt-1 text-sm text-sky-100">
                Isi data pemesanan sekarang dan langsung terhubung ke WhatsApp
                tim kami.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/pesan"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-extrabold text-[#0F2647] transition hover:bg-sky-50"
              >
                <span>Isi Form Pemesanan</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppDirectUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#1EBE5A]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
