"use client";

import React from "react";
import { buildWhatsAppDirectUrl } from "@/lib/cars";
import { WhatsAppIcon } from "./Icons";

export function FloatingWhatsApp() {
  const url = buildWhatsAppDirectUrl(
    "Halo INAD RENT CAR, saya ingin konsultasi dan memesan mobil sewa."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp INAD RENT CAR"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] transition hover:scale-[1.03] hover:bg-[#1EBE5A]"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span>Chat WhatsApp</span>
    </a>
  );
}
