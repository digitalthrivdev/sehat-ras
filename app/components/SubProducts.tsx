"use client";

import Image from "next/image";
import { useSiteCopy } from "../../lib/useSiteCopy";

const subProducts = [
  {
    id: "orange-juice" as const,
    image:
      "https://images.pexels.com/photos/8679601/pexels-photo-8679601.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: "banana-shake" as const,
    image:
      "https://images.pexels.com/photos/30216066/pexels-photo-30216066.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: "apple-juice" as const,
    image:
      "https://images.pexels.com/photos/34408160/pexels-photo-34408160.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: "anar-juice" as const,
    image:
      "https://images.pexels.com/photos/24802107/pexels-photo-24802107.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: "mix-juice" as const,
    image:
      "https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
];

export default function SubProducts() {
  const t = useSiteCopy();

  return (
    <section aria-label={t.subProducts.aria} className="py-10 lg:py-12 bg-white border-t border-[#F3F4F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="flex w-full min-w-0 justify-evenly gap-5 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#6BBF59]/40 [&::-webkit-scrollbar-track]:bg-[#F3F4F6]"
          role="list"
        >
          {subProducts.map((item) => (
            <div
              key={item.id}
              role="listitem"
              className="flex flex-col items-center gap-3 w-[140px] sm:w-[152px] flex-shrink-0 snap-start"
            >
              <div className="relative w-full aspect-square rounded-[28%] overflow-hidden shadow-md ring-1 ring-black/5 bg-[#F7F9F6]">
                <Image
                  src={item.image}
                  alt={t.subProducts.labels[item.id]}
                  fill
                  sizes="(max-width: 640px) 140px, 152px"
                  className="object-cover"
                />
              </div>
              <p className="font-heading font-semibold text-sm text-[#1A1A1A] text-center leading-tight px-1">
                {t.subProducts.labels[item.id]}
              </p>
              <button type="button" className="w-full py-2 rounded-full text-xs font-heading font-semibold btn-outline">
                {t.subProducts.notify}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
