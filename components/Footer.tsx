import React from "react";
import Link from "next/link";
import {
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  WHATSAPP_DISPLAY,
  buildWhatsAppDirectUrl,
} from "@/lib/cars";
import {
  CarIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./Icons";

export function Footer() {
  const waUrl = buildWhatsAppDirectUrl();

  return (
    <footer className="bg-[#083B7A] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div>
            <div className="flex flex-col items-start gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-sky-200">
                <CarIcon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-extrabold tracking-wide">
                INAD RENT CAR
              </h3>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-sky-100/85">
              Solusi sewa mobil terpercaya, aman, dan nyaman untuk perjalanan
              Anda.
            </p>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              LAYANAN
            </h4>
            <ul className="mt-3.5 space-y-2.5 text-sm text-sky-100/85">
              <li>
                <Link
                  href="/harga?paket=harian"
                  className="transition hover:text-white hover:underline"
                >
                  Sewa Mobil Harian
                </Link>
              </li>
              <li>
                <Link
                  href="/harga?paket=mingguan"
                  className="transition hover:text-white hover:underline"
                >
                  Sewa Mobil Mingguan
                </Link>
              </li>
              <li>
                <Link
                  href="/harga?paket=bulanan"
                  className="transition hover:text-white hover:underline"
                >
                  Sewa Mobil Bulanan
                </Link>
              </li>
              <li>
                <Link
                  href="/harga?layanan=lepas-kunci"
                  className="transition hover:text-white hover:underline"
                >
                  Driver &amp; Lepas Kunci
                </Link>
              </li>
            </ul>
          </div>

          {/* Hubungi Kami */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              HUBUNGI KAMI
            </h4>
            <ul className="mt-3.5 space-y-3 text-sm text-sky-100/85">
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#4ADE80]" />
                  <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_EMAIL}`}
                  className="inline-flex items-center gap-2.5 transition hover:text-white"
                >
                  <MailIcon className="h-4 w-4 shrink-0 text-sky-200" />
                  <span>Email: {COMPANY_EMAIL}</span>
                </a>
              </li>
              <li>
                <Link
                  href="/kontak"
                  className="inline-flex items-start gap-2.5 transition hover:text-white"
                >
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-sky-200" />
                  <span>{COMPANY_ADDRESS}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Ikuti Kami */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              IKUTI KAMI
            </h4>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram INAD RENT CAR"
                title="Instagram INAD RENT CAR"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook INAD RENT CAR"
                title="Facebook INAD RENT CAR"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok INAD RENT CAR"
                title="TikTok INAD RENT CAR"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-sky-100/75">
              Butuh respon cepat? Tim kami aktif 24/7 siap melayani pemesanan
              mendadak maupun terjadwal.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-white/15 bg-[#062E61]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-center text-xs text-sky-100/80 sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; 2026 INAD RENT CAR. All Rights Reserved.</p>
          <div className="flex items-center gap-3">
            <Link
              href="/kebijakan-privasi"
              className="transition hover:text-white hover:underline"
            >
              Kebijakan Privasi
            </Link>
            <span>|</span>
            <Link
              href="/syarat-ketentuan"
              className="transition hover:text-white hover:underline"
            >
              Syarat &amp; Ketentuan
            </Link>
            <span>|</span>
            <Link
              href="/admin/login"
              className="transition hover:text-white hover:underline"
            >
              Login Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
