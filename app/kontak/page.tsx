"use client";

import React, { useState } from "react";
import {
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  WHATSAPP_DISPLAY,
  buildWhatsAppDirectUrl,
} from "@/lib/cars";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "@/components/Icons";

export default function KontakPage() {
  const [nama, setNama] = useState("");
  const [wa, setWa] = useState("");
  const [pesan, setPesan] = useState("");

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      "Halo *INAD RENT CAR*, saya ingin menghubungi tim Anda:",
      `• Nama: ${nama || "-"}`,
      `• No. WhatsApp: ${wa || "-"}`,
      `• Pesan: ${pesan || "Mohon informasi sewa mobil."}`,
    ].join("\n");

    const url = buildWhatsAppDirectUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FBFF]">
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-r from-[#0F294A] to-[#1456A8] py-12 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-extrabold sm:text-4xl">
              Hubungi Kami
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-sky-100 sm:text-base">
              Tim customer service INAD RENT CAR siap melayani pertanyaan,
              penawaran korporat, dan pemesanan unit 24 jam setiap hari.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Contact Info Cards */}
            <div className="space-y-4 lg:col-span-5">
              <a
                href={buildWhatsAppDirectUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-emerald-200 bg-white p-5 shadow-xs transition hover:border-emerald-400 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#25D366]">
                  <WhatsAppIcon className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-[#0F2647]">
                    WhatsApp Resmi (Fast Response)
                  </h2>
                  <p className="mt-0.5 text-base font-bold text-[#1456A8]">
                    {WHATSAPP_DISPLAY}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Klik untuk langsung chat dengan admin kami
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_EMAIL}`}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-sky-300 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3FB] text-[#1456A8]">
                  <MailIcon className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-[#0F2647]">
                    Email Resmi
                  </h2>
                  <p className="mt-0.5 text-base font-bold text-[#1456A8]">
                    danipagsidan86@gmail.com
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Untuk penawaran sewa korporat &amp; kerja sama
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3FB] text-[#1456A8]">
                  <MapPinIcon className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-[#0F2647]">
                    Alamat Pool &amp; Kantor
                  </h2>
                  <p className="mt-0.5 text-sm font-semibold text-slate-700">
                    {COMPANY_ADDRESS}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3FB] text-[#1456A8]">
                  <ClockIcon className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-[#0F2647]">
                    Jam Operasional
                  </h2>
                  <p className="mt-0.5 text-sm font-semibold text-slate-700">
                    Senin – Minggu: 24 Jam (Termasuk Hari Libur)
                  </p>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Inquiry Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSendWhatsApp}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <h2 className="text-xl font-extrabold text-[#0F2647]">
                  Kirim Pesan Langsung ke WhatsApp
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Tulis pertanyaan atau kebutuhan perjalanan Anda, klik kirim
                  untuk langsung membuka chat WhatsApp.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-bold text-[#0F2647]"
                    >
                      Nama Anda
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      placeholder="Masukkan nama Anda"
                      className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-[#1456A8] focus:ring-2 focus:ring-[#1456A8]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-wa"
                      className="mb-1.5 block text-sm font-bold text-[#0F2647]"
                    >
                      Nomor WhatsApp Anda
                    </label>
                    <input
                      id="contact-wa"
                      type="tel"
                      required
                      value={wa}
                      onChange={(e) => setWa(e.target.value)}
                      placeholder="08xxxxxxxxxx"
                      className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-[#1456A8] focus:ring-2 focus:ring-[#1456A8]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="mb-1.5 block text-sm font-bold text-[#0F2647]"
                    >
                      Pesan / Pertanyaan
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      required
                      value={pesan}
                      onChange={(e) => setPesan(e.target.value)}
                      placeholder="Contoh: Saya ingin tanya tarif sewa Hiace 3 hari ke Bandung..."
                      className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-[#1456A8] focus:ring-2 focus:ring-[#1456A8]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-[#1EBE5A] cursor-pointer"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>Kirim Pesan via WhatsApp</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
