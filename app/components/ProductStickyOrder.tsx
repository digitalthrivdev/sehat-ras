"use client";

import { useSiteCopy } from "../../lib/useSiteCopy";

type ProductStickyOrderProps = {
  productName: string;
};

export default function ProductStickyOrder({ productName }: ProductStickyOrderProps) {
  const t = useSiteCopy();
  const pl = t.productLanding;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-[0_-8px_30px_rgba(0,0,0,0.08)]"
      role="region"
      aria-label="Order call to action"
    >
      <a
        href="#order"
        className="btn-gradient flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-heading text-sm font-bold text-white shadow-lg"
        style={{ boxShadow: "0 8px 25px rgba(107, 191, 89, 0.45)" }}
      >
        {pl.orderCta} {productName}
      </a>
    </div>
  );
}
