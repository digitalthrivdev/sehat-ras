"use client";

import Image from "next/image";
import { useSiteCopy } from "../../lib/useSiteCopy";

const problemMedia = [
  {
    image:
      "https://naturallyyours.in/cdn/shop/articles/simple-remedies-for-a-weak-digestive-system-866017.png?v=16237552380",
    alt: "A person holding stomach in discomfort",
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCPLJ-9gVvKrHpeUlzlvDZ2jhmj2ll8nqOVA&s",
    alt: "Detox style green juice shot with dramatic light",
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqXUHw_MH4EKuBdQc3XQ5gIFPF479MQ2kZBQ&s",
    alt: "Sick person with tissues and warm drink",
  },
  {
    image:
      "https://assets.clevelandclinic.org/transform/fc52e376-b64a-4bfe-a219-9fa3ecdd3c2a/acne-on-face-1326434308-770x533-1_jpg",
    alt: "Beetroot detox drink and fresh ingredients",
  },
  {
    image: "https://www.shutterstock.com/image-photo/overweight-fat-indian-man-suffer-600nw-2647826349.jpg",
    alt: "Healthy juice and fitness-focused setting",
  },
  {
    image:
      "https://img.lb.wbmdstatic.com/vim/live/webmd/consumer_assets/site_images/article_thumbnails/slideshows/tips_for_dealing_with_dryness_slideshow/1800x1200_tips_for_dealing_with_dryness_slideshow.jpg",
    alt: "Refreshing cucumber mint drink with ice",
  },
];

function ProblemCard({
  heading,
  content,
  image,
  alt,
  chip,
}: {
  heading: string;
  content: string;
  image: string;
  alt: string;
  chip: string;
}) {
  return (
    <article className="h-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-44 w-full overflow-hidden">
        <Image src={image} alt={alt} fill className="object-cover" sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw" />
      </div>
      <div className="p-5">
        <p className="mb-2 inline-flex rounded-full bg-[#F1F8ED] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#2F6B3A]">
          {chip}
        </p>
        <h3 className="font-heading text-lg font-semibold leading-tight text-[#1A1A1A]">{heading}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">{content}</p>
      </div>
    </article>
  );
}

export default function NaturalDetoxProblems() {
  const t = useSiteCopy();
  const p = t.detoxProblems;
  const items = p.items.map((item, i) => ({
    ...item,
    ...problemMedia[i],
  }));

  return (
    <section className="bg-[#F7F9F6] py-16 sm:py-20" aria-labelledby="natural-detox-problems-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <span className="inline-block rounded-full border border-[#A4D65E] bg-white px-4 py-1.5 text-sm font-semibold text-[#2F6B3A]">
            {p.badge}
          </span>
          <h2 id="natural-detox-problems-heading" className="mt-4 font-heading text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
            {p.titleA} <span className="text-gradient">{p.titleGradient}</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#6B7280]">{p.subtitle}</p>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory sm:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item, i) => (
            <div key={`problem-mobile-${i}`} className="w-[86%] flex-shrink-0 snap-start">
              <ProblemCard {...item} chip={p.chip} />
            </div>
          ))}
        </div>

        <div className="hidden gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <ProblemCard key={`problem-${i}`} {...item} chip={p.chip} />
          ))}
        </div>
      </div>
    </section>
  );
}
