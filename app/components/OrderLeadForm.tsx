"use client";

import { Suspense, useEffect, useState, useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { saveLeadAction, type LeadFormState } from "../actions/saveLeadAction";
import { getPlanLabelForForm } from "../../lib/detoxPlans";
import { useLanguage } from "../contexts/LanguageContext";
import { useSiteCopy } from "../../lib/useSiteCopy";

const initialState: LeadFormState = { success: false };

type OrderLeadFormProps = {
  productName: string;
  idPrefix: string;
};

function OrderLeadFormSkeleton() {
  return (
    <div className="animate-pulse rounded-3xl border border-[#E5E7EB] bg-[#F7F9F6] p-6 shadow-sm sm:p-8">
      <div className="mb-6 h-8 w-2/3 rounded-lg bg-[#E5E7EB]" />
      <div className="mb-6 h-4 w-full rounded bg-[#E5E7EB]" />
      <div className="space-y-4">
        <div className="h-12 rounded-xl bg-white" />
        <div className="h-12 rounded-xl bg-white" />
        <div className="h-12 rounded-xl bg-white" />
        <div className="h-12 rounded-xl bg-[#6BBF59]/30" />
      </div>
    </div>
  );
}

function OrderLeadFormInner({ productName, idPrefix }: OrderLeadFormProps) {
  const { locale } = useLanguage();
  const t = useSiteCopy();
  const f = t.forms;
  const o = t.orderForm;

  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");
  const planLabel = getPlanLabelForForm(planParam, locale);

  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [state, formAction, pending] = useActionState(saveLeadAction, initialState);

  useEffect(() => {
    if (state.success) {
      const el = document.getElementById(`${idPrefix}-success`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [state.success, idPrefix]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(val);
    if (val.length > 0 && !/^[6-9]/.test(val)) {
      setPhoneError(f.phoneStart);
    } else if (val.length > 0 && val.length < 10) {
      setPhoneError(f.phoneDigits);
    } else {
      setPhoneError("");
    }
  };

  const planHiddenValue = planLabel || o.notSelected;

  return (
    <div className="rounded-3xl border border-[#E5E7EB] bg-[#F7F9F6] p-6 sm:p-8 shadow-sm">
      {state.success ? (
        <div id={`${idPrefix}-success`} className="py-6 text-center sm:py-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#6BBF59]/10 sm:h-20 sm:w-20">
            <svg className="h-8 w-8 text-[#6BBF59] sm:h-10 sm:w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="mb-2 font-heading text-xl font-bold text-[#1A1A1A] sm:text-2xl">{o.successTitle}</h3>
          <p className="font-hindi text-sm leading-relaxed text-[#6B7280] sm:text-base">{o.successHi}</p>
          <p className="mt-2 text-xs text-[#6B7280] sm:text-sm">
            {o.successLine}{" "}
            <span className="font-semibold text-[#1A1A1A]">{productName}</span>
            {planLabel ? (
              <>
                {" "}
                — {o.planPart} <span className="font-semibold text-[#1A1A1A]">{planLabel}</span>
              </>
            ) : null}
            .
          </p>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#6BBF59]/10 px-3 py-1 text-xs font-semibold text-[#2F6B3A]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#6BBF59]" />
              {o.pulse}
            </span>
            <h2 className="font-heading text-2xl font-extrabold leading-tight text-[#1A1A1A] sm:text-3xl">
              {o.titleA} <span className="text-gradient">{productName}</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">{o.subtitle}</p>
            {planLabel ? (
              <div className="mt-4 rounded-xl border border-[#6BBF59]/30 bg-white px-4 py-3 text-sm text-[#1A1A1A]">
                <span className="font-semibold text-[#2F6B3A]">{o.selectedPlan}</span> {planLabel}
              </div>
            ) : null}
          </div>

          <form key={`${planParam ?? "no-plan"}-${idPrefix}`} action={formAction} className="space-y-4">
            <input type="hidden" name="product" defaultValue={productName} />
            <input type="hidden" name="plan" defaultValue={planHiddenValue} />
            <input type="hidden" name="planId" defaultValue={planParam ?? ""} />
            <input
              type="text"
              name="website"
              defaultValue=""
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="pointer-events-none absolute -left-[9999px] opacity-0"
            />

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]" htmlFor={`${idPrefix}-name`}>
                {f.fullName} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280]">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </span>
                <input
                  id={`${idPrefix}-name`}
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  placeholder={f.placeholderName}
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-[#1A1A1A] placeholder:text-[#6B7280]/60 transition-all focus:border-[#6BBF59] focus:outline-none focus:ring-2 focus:ring-[#6BBF59]/15"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]" htmlFor={`${idPrefix}-phone`}>
                {f.mobile} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 flex -translate-y-1/2 items-center gap-1.5 text-sm font-medium text-[#6B7280]">
                  🇮🇳 <span className="text-gray-300">|</span>
                </span>
                <input
                  id={`${idPrefix}-phone`}
                  name="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={handlePhoneChange}
                  placeholder={f.placeholderPhone}
                  inputMode="numeric"
                  className={`w-full rounded-xl border py-3 pl-14 pr-4 text-sm text-[#1A1A1A] placeholder:text-[#6B7280]/60 transition-all focus:outline-none focus:ring-2 ${
                    phoneError
                      ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                      : "border-gray-200 focus:border-[#6BBF59] focus:ring-[#6BBF59]/15"
                  } bg-white`}
                />
              </div>
              {phoneError && (
                <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                  <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {phoneError}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]" htmlFor={`${idPrefix}-city`}>
                {f.city} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280]">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <input
                  id={`${idPrefix}-city`}
                  name="city"
                  type="text"
                  required
                  minLength={2}
                  placeholder={f.placeholderCity}
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-[#1A1A1A] placeholder:text-[#6B7280]/60 transition-all focus:border-[#6BBF59] focus:outline-none focus:ring-2 focus:ring-[#6BBF59]/15"
                />
              </div>
            </div>

            {state.error && (
              <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                <svg className="h-4 w-4 flex-shrink-0 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                <p className="text-xs text-red-600">{state.error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={pending || !!phoneError}
              className="flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-heading text-sm font-bold text-white transition-all disabled:cursor-not-allowed disabled:opacity-60"
              style={{
                background: pending ? "#9CA3AF" : "linear-gradient(135deg, #6BBF59 0%, #2F6B3A 100%)",
                boxShadow: pending ? "none" : "0 6px 20px rgba(107,191,89,0.4)",
              }}
            >
              {pending ? (
                <>
                  <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {o.sending}
                </>
              ) : (
                <>{o.submit}</>
              )}
            </button>

            <p className="text-center text-[11px] text-[#9CA3AF]">
              {o.agree} {productName} {o.agreeEnd}
            </p>
          </form>
        </>
      )}
    </div>
  );
}

export default function OrderLeadForm(props: OrderLeadFormProps) {
  return (
    <Suspense fallback={<OrderLeadFormSkeleton />}>
      <OrderLeadFormInner {...props} />
    </Suspense>
  );
}
