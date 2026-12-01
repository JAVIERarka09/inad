import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function KebijakanPrivasiPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FBFF]">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
          <h1 className="text-2xl font-extrabold text-[#0F2647] sm:text-3xl">
            Kebijakan Privasi
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Terakhir diperbarui: 2026 &bull; INAD RENT CAR
          </p>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600">
            <p>
              INAD RENT CAR menghormati privasi setiap pelanggan. Data yang Anda
              masukkan pada formulir pemesanan atau pendaftaran akun (seperti
              nama lengkap, nomor WhatsApp, email, dan alamat penjemputan) hanya
              digunakan untuk memproses reservasi kendaraan dan koordinasi
              layanan pelanggan.
            </p>
            <p>
              Kami tidak pernah menjual atau membagikan informasi pribadi Anda
              kepada pihak ketiga di luar keperluan operasional penyewaan
              kendaraan dan verifikasi keamanan unit.
            </p>
          </div>

          <div className="mt-8">
            <Link
              href="/"
              className="inline-block rounded-lg bg-[#1456A8] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0F4488]"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
