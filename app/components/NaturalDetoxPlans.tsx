"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { DETOX_PLANS } from "../../lib/detoxPlans";
import { useLanguage } from "../contexts/LanguageContext";
import { useSiteCopy } from "../../lib/useSiteCopy";
import { withLang } from "../../lib/locale";

export default function NaturalDetoxPlans() {
  const { locale } = useLanguage();
  const [trialOpen, setTrialOpen] = useState(false);

  const orderHref = (planId: string) =>
    withLang(
      `/products/natural-detox-juice?plan=${encodeURIComponent(planId)}#order`,
      locale,
    );

  const onClose = useCallback(() => setTrialOpen(false), []);

  useEffect(() => {
    if (!trialOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [trialOpen, onClose]);

  const t = useSiteCopy();
  const section = t.detoxPlansSection;
  const labels = t.detoxPlanLabels;

  return (
    <section className="border-y border-[#E5E7EB] bg-white py-14 sm:py-16 lg:py-20" aria-labelledby="detox-plans-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full border border-[#A4D65E] bg-[#F7F9F6] px-4 py-1.5 text-sm font-semibold text-[#2F6B3A]">
            {section.eyebrow}
          </span>
          <h2 id="detox-plans-heading" className="font-heading text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
            {section.titleA} <span className="text-gradient">{section.titleGradient}</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#6B7280]">{section.subtitle}</p>
        </div>

        {/* Free trial — above subscription plans */}
        <div className="mb-10 flex flex-col items-stretch gap-4 rounded-2xl border border-[#6BBF59]/35 bg-gradient-to-br from-[#F7F9F6] via-white to-[#E8F5E4]/60 p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="min-w-0 text-left">
            <span className="inline-flex rounded-full bg-[#6BBF59] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
              {section.freeTrialBadge}
            </span>
            <p className="mt-2 font-heading text-xl font-bold text-[#1A1A1A] sm:text-2xl">{section.freeTrialTitle}</p>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-[#6B7280]">{section.freeTrialSubtitle}</p>
          </div>
          <div className="flex flex-shrink-0 flex-col gap-2 sm:items-end">
            <button
              type="button"
              onClick={() => setTrialOpen(true)}
              className="btn-outline rounded-full px-6 py-2.5 font-heading text-sm font-semibold"
            >
              {section.freeTrialButton}
            </button>
            <Link
              href={orderHref("trial")}
              className="btn-gradient inline-flex items-center justify-center rounded-full px-6 py-2.5 text-center font-heading text-sm font-bold text-white shadow-md"
            >
              {section.trialModalCta}
            </Link>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DETOX_PLANS.map((plan) => {
            const L = labels[plan.id as keyof typeof labels];
            if (!L) return null;
            return (
              <div
                key={plan.id}
                className="relative flex flex-col rounded-2xl border border-[#E5E7EB] bg-[#F7F9F6] p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6BBF59]">{L.offer}</p>
                <p className="mt-1 font-heading text-lg font-semibold text-[#1A1A1A]">{L.duration}</p>
                <p className="mt-4 font-heading text-3xl font-bold text-[#1A1A1A]">
                  ₹{plan.price}
                  {plan.currency && plan.currency !== "INR" ? (
                    <span className="text-base font-normal text-[#6B7280]"> {plan.currency}</span>
                  ) : null}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">{L.description}</p>
                <Link
                  href={orderHref(plan.id)}
                  className="btn-outline mt-6 inline-flex w-full items-center justify-center rounded-full py-3 font-heading text-sm font-bold transition-all"
                >
                  {section.subscribe}
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trial explainer popup */}
      {trialOpen ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="presentation">
          <button
            type="button"
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            aria-label={section.trialModalClose}
            onClick={onClose}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="trial-modal-title"
            className="relative z-[101] w-full max-w-md rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="trial-modal-title" className="font-heading text-xl font-bold text-[#1A1A1A] sm:text-2xl">
              {section.trialModalTitle}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#6B7280]">{section.trialModalBody}</p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={onClose} className="btn-outline rounded-full px-5 py-2.5 font-heading text-sm font-semibold">
                {section.trialModalClose}
              </button>
              <Link href={orderHref("trial")} onClick={onClose} className="btn-gradient text-center rounded-full px-5 py-2.5 font-heading text-sm font-bold text-white shadow-md">
                {section.trialModalCta}
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
