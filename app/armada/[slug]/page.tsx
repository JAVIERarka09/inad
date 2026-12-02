import React, { Suspense } from "react";
import { CARS } from "@/lib/cars";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CarDetailClient } from "@/components/CarDetailClient";

export function generateStaticParams() {
  return CARS.map((car) => ({ slug: car.slug }));
}

async function CarDetailLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CarDetailClient slug={slug} />;
}

export default function CarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FBFF]">
      <Navbar />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-slate-500">
              Memuat detail mobil...
            </div>
          }
        >
          <CarDetailLoader params={params} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
