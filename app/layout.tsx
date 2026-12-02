import { Suspense } from "react";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/AuthContext";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { IntroVideoSplash } from "@/components/IntroVideoSplash";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "INAD RENT CAR — Sewa Mobil Terpercaya untuk Perjalanan Anda",
  description:
    "Layanan sewa mobil profesional, aman, nyaman, dan harga terbaik untuk kebutuhan perjalanan bisnis, wisata, maupun keluarga. Booking cepat via WhatsApp 24/7.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#0F2647]">
        <AuthProvider>
          <Suspense fallback={null}>
            <IntroVideoSplash />
          </Suspense>
          {children}
          <FloatingWhatsApp />
        </AuthProvider>
      </body>
    </html>
  );
}
