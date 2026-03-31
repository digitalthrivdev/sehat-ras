"use client";

import { useEffect, useState } from "react";

export default function StickyCtaButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-6 right-4 z-50 transition-all duration-300 lg:hidden ${
        visible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
      }`}
    >
      <a
        href="#fat-loss"
        className="btn-gradient text-white font-heading font-bold px-6 py-3.5 rounded-full shadow-2xl inline-flex items-center gap-2 text-sm"
        style={{ boxShadow: "0 8px 25px rgba(107, 191, 89, 0.5)" }}
      >
        🔥 Order Now
      </a>
    </div>
  );
}
