"use client";

import { useActionState, useState } from "react";
import { saveLeadAction, type LeadFormState } from "../actions/saveLeadAction";
import { useSiteCopy } from "../../lib/useSiteCopy";

const initialState: LeadFormState = { success: false };

export default function EmailCapture() {
  const t = useSiteCopy();
  const f = t.forms;
  const e = t.emailCapture;

  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [state, formAction, pending] = useActionState(saveLeadAction, initialState);

  const handlePhoneChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const val = ev.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(val);
    if (val.length > 0 && !/^[6-9]/.test(val)) {
      setPhoneError(f.phoneStart);
    } else if (val.length > 0 && val.length < 10) {
      setPhoneError(f.phoneDigits);
    } else {
      setPhoneError("");
    }
  };

  return (
    <section
      id="email-capture"
      className="py-20 lg:py-24 relative overflow-hidden"
      style={{ backgroundColor: "#F3EFEA" }}
    >
      <div className="absolute top-4 left-4 text-6xl opacity-10 select-none">🌿</div>
      <div className="absolute bottom-4 right-4 text-6xl opacity-10 select-none">🍋</div>
      <div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #6BBF59, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <span className="inline-block bg-white border border-[#A4D65E] text-[#2F6B3A] text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
          {e.eyebrow}
        </span>

        <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1A1A] mb-3">
          {e.titleA} <span className="text-gradient">{e.titleGradient}</span>
        </h2>

        <p className="font-hindi text-[#6B7280] text-base mb-1 leading-relaxed">{e.subHi}</p>
        <p className="text-[#6B7280] text-sm mb-8">{e.subEn}</p>

        {state.success ? (
          <div className="bg-white rounded-2xl p-10 shadow-sm border border-[#6BBF59]/30">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="font-heading font-bold text-2xl text-[#2F6B3A] mb-2">{e.successTitle}</h3>
            <p className="font-hindi text-[#6B7280] text-base">{e.successHi}</p>
          </div>
        ) : (
          <form action={formAction} className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 text-left space-y-4">
            <input type="hidden" name="product" defaultValue="Email capture section" />
            <input
              type="text"
              name="website"
              defaultValue=""
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: "absolute", left: "-9999px", opacity: 0, pointerEvents: "none" }}
            />
            <div>
              <label className="block text-xs font-semibold text-[#1A1A1A] mb-1.5" htmlFor="ec-name">
                {f.fullName} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280]">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </span>
                <input
                  id="ec-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  placeholder={f.placeholderName}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm text-[#1A1A1A] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#6BBF59] focus:ring-2 focus:ring-[#6BBF59]/15 transition-all bg-[#F7F9F6]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1A1A1A] mb-1.5" htmlFor="ec-phone">
                {f.mobile} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280] text-sm font-medium flex items-center gap-1.5">
                  🇮🇳 <span className="text-gray-300">|</span>
                </span>
                <input
                  id="ec-phone"
                  name="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={handlePhoneChange}
                  placeholder={f.placeholderPhone}
                  inputMode="numeric"
                  className={`w-full pl-14 pr-4 py-3 border rounded-xl text-sm text-[#1A1A1A] placeholder:text-[#6B7280]/60 focus:outline-none focus:ring-2 transition-all bg-[#F7F9F6] ${
                    phoneError
                      ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                      : "border-gray-200 focus:border-[#6BBF59] focus:ring-[#6BBF59]/15"
                  }`}
                />
              </div>
              {phoneError && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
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
              <label className="block text-xs font-semibold text-[#1A1A1A] mb-1.5" htmlFor="ec-city">
                {f.city} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280]">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <input
                  id="ec-city"
                  name="city"
                  type="text"
                  required
                  minLength={2}
                  placeholder={f.placeholderCity}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm text-[#1A1A1A] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#6BBF59] focus:ring-2 focus:ring-[#6BBF59]/15 transition-all bg-[#F7F9F6]"
                />
              </div>
            </div>

            {state.error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                <svg className="w-4 h-4 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <p className="text-red-600 text-xs">{state.error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={pending || !!phoneError}
              className="w-full py-3.5 rounded-xl font-heading font-bold text-white text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
              style={{
                background: pending ? "#9CA3AF" : "linear-gradient(135deg, #6BBF59 0%, #2F6B3A 100%)",
                boxShadow: pending ? "none" : "0 6px 20px rgba(107,191,89,0.4)",
              }}
            >
              {pending ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {f.booking}
                </>
              ) : (
                f.bookConsultation
              )}
            </button>

            <p className="text-center text-[#6B7280] text-xs">{e.privacy}</p>
          </form>
        )}
      </div>
    </section>
  );
}
