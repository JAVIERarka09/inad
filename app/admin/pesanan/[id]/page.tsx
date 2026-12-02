import React, { Suspense } from "react";
import { OrderDetailClient } from "@/components/admin/OrderDetailClient";

async function OrderDetailLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <OrderDetailClient id={id} />;
}

export default function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F4F7FB] text-sm font-semibold text-slate-500">
          Memuat detail pesanan...
        </div>
      }
    >
      <OrderDetailLoader params={params} />
    </Suspense>
  );
}
