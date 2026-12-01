import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function SyaratKetentuanPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FBFF]">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
          <h1 className="text-2xl font-extrabold text-[#0F2647] sm:text-3xl">
            Syarat &amp; Ketentuan Sewa
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Ketentuan resmi layanan INAD RENT CAR
          </p>

          <ul className="mt-6 list-disc space-y-3 pl-5 text-sm leading-relaxed text-slate-600">
            <li>
              Pemesanan dianggap terkonfirmasi setelah detail jadwal disetujui
              melalui WhatsApp admin dan uang muka (DP) diterima.
            </li>
            <li>
              Untuk layanan <strong>Lepas Kunci</strong>, penyewa wajib
              menyiapkan KTP asli, SIM A aktif, dan dokumen pendukung sesuai
              verifikasi tim kami.
            </li>
            <li>
              Untuk layanan <strong>Dengan Driver</strong>, tarif sewa unit
              belum termasuk biaya BBM, tol, parkir, tiket penyeberangan, dan
              akomodasi driver (untuk perjalanan menginap luar kota).
            </li>
            <li>
              Pembatalan atau perubahan jadwal dapat dikonfirmasi langsung ke
              CS WhatsApp minimal 24 jam sebelum waktu penjemputan.
            </li>
          </ul>

          <div className="mt-8 flex gap-3">
            <Link
              href="/pesan"
              className="inline-block rounded-lg bg-[#1456A8] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0F4488]"
            >
              Lanjut ke Pemesanan
            </Link>
            <Link
              href="/"
              className="inline-block rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-bold text-[#0F2647] hover:border-[#1456A8]"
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
