import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FleetCatalog } from "@/components/FleetCatalog";

export default function ArmadaPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FBFF]">
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-r from-[#0F294A] to-[#1456A8] py-12 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-100">
              Pilihan Unit Lengkap
            </span>
            <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Armada INAD RENT CAR
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-sky-100 sm:text-base">
              Klik mobil mana saja untuk melihat spesifikasi lengkap, fasilitas,
              pilihan tarif sewa, serta langsung memesan via WhatsApp.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <FleetCatalog />
        </section>
      </main>

      <Footer />
    </div>
  );
}
