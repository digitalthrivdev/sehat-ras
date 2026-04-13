"use client";

import { useEffect, useState } from "react";
import { useSiteCopy } from "../../lib/useSiteCopy";

export default function StickyCtaButton() {
  const t = useSiteCopy();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 md:hidden ${
        visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="border-t border-gray-100 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] backdrop-blur-md">
        <a
          href="#products"
          className="btn-gradient flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-heading text-sm font-bold text-white shadow-lg"
          style={{ boxShadow: "0 8px 25px rgba(107, 191, 89, 0.45)" }}
        >
          {t.stickyCta}
        </a>
      </div>
    </div>
  );
}
