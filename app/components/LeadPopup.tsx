"use client";

import { useEffect, useState, useActionState } from "react";
import Image from "next/image";
import { saveLeadAction, type LeadFormState } from "../actions/saveLeadAction";

const initialState: LeadFormState = { success: false };

export default function LeadPopup() {
  const [visible, setVisible] = useState(false);
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [state, formAction, pending] = useActionState(saveLeadAction, initialState);

  useEffect(() => {
    // Don't show again if already dismissed this session
    if (sessionStorage.getItem("sehatras_popup_dismissed")) return;

    const timer = setTimeout(() => setVisible(true), 10000);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem("sehatras_popup_dismissed", "1");
  };

  // Close on success after a brief delay
  useEffect(() => {
    if (state.success) {
      const t = setTimeout(() => dismiss(), 2800);
      return () => clearTimeout(t);
    }
  }, [state.success]);

  // Client-side phone validation for instant feedback
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(val);
    if (val.length > 0 && !/^[6-9]/.test(val)) {
      setPhoneError("Number must start with 6, 7, 8 or 9");
    } else if (val.length > 0 && val.length < 10) {
      setPhoneError("Enter all 10 digits");
    } else {
      setPhoneError("");
    }
  };

  if (!visible) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
        onClick={dismiss}
        aria-label="Close popup"
      />

      {/* Modal */}
      <div
        className="fixed inset-0 z-[101] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Book your health consultation"
      >
        <div
          className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl"
          style={{ maxHeight: "92vh" }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={dismiss}
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 shadow flex items-center justify-center hover:bg-white transition-colors text-[#1A1A1A]"
            aria-label="Close"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="flex flex-col sm:flex-row h-full">
            {/* ── LEFT: Brand visual ── */}
            <div
              className="relative sm:w-[45%] min-h-[200px] sm:min-h-0 flex flex-col justify-end p-8 overflow-hidden"
              style={{
                background: "linear-gradient(155deg, #1e4a27 0%, #2F6B3A 55%, #4a9e50 100%)",
              }}
            >
              {/* Background image */}
              <Image
                src="https://images.pexels.com/photos/8679340/pexels-photo-8679340.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt=""
                fill
                className="object-cover mix-blend-overlay opacity-30"
              />

              {/* Dot pattern */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: "radial-gradient(circle, #A4D65E 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />

              {/* Floating emojis */}
              <div className="absolute top-6 left-6 text-4xl animate-float select-none">🌿</div>
              <div className="absolute top-16 right-8 text-3xl animate-float-delay select-none">🍋</div>
              <div className="absolute top-1/2 left-10 text-2xl animate-float-slow select-none">💚</div>

              {/* Content */}
              <div className="relative z-10">
                {/* Logo */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center border border-white/30">
                    <span className="text-white font-bold text-sm font-heading">SR</span>
                  </div>
                  <div>
                    <p className="text-white font-heading font-bold text-base tracking-wide">SEHAT RAS</p>
                    <p className="text-[#A4D65E] text-[10px] font-hindi">सेहत का रस</p>
                  </div>
                </div>

                <h2 className="font-heading font-extrabold text-white text-2xl sm:text-3xl leading-tight mb-3">
                  Transform Your
                  <br />
                  <span style={{ color: "#A4D65E" }}>Health Today</span>
                </h2>

                <p className="font-hindi text-white/80 text-sm leading-relaxed mb-4">
                  प्राकृतिक रस से अपनी सेहत की शुरुआत करें।
                  हम आपसे personally बात करना चाहते हैं।
                </p>

                {/* Mini trust signals */}
                <div className="space-y-2">
                  {["100% Natural Ingredients", "Doctor Inspired Formula", "500+ Happy Customers"].map((t) => (
                    <div key={t} className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#A4D65E30" }}>
                        <svg className="w-2.5 h-2.5" fill="#A4D65E" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <span className="text-white/70 text-xs">{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── RIGHT: Form ── */}
            <div className="flex-1 p-8 flex flex-col justify-center overflow-y-auto">
              {state.success ? (
                // Success state
                <div className="text-center py-8">
                  <div className="w-20 h-20 rounded-full bg-[#6BBF59]/10 flex items-center justify-center mx-auto mb-5">
                    <svg className="w-10 h-10 text-[#6BBF59]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-[#1A1A1A] mb-2">
                    You&apos;re Booked! 🎉
                  </h3>
                  <p className="font-hindi text-[#6B7280] text-base leading-relaxed">
                    धन्यवाद! हमारी टीम जल्द ही आपसे संपर्क करेगी।
                  </p>
                  <p className="text-[#6B7280] text-sm mt-1">
                    Our team will reach out to you shortly.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <span className="inline-flex items-center gap-1.5 bg-[#6BBF59]/10 text-[#2F6B3A] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6BBF59] animate-pulse" />
                      Limited Spots Available
                    </span>
                    <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1A1A1A] leading-tight">
                      Interested?{" "}
                      <span className="text-gradient">Book Now</span>
                    </h2>
                    <p className="text-[#6B7280] text-sm mt-2 leading-relaxed">
                      Leave your details and our health expert will get in touch
                      to help you pick the right Ras for your goals.
                    </p>
                  </div>

                  <form action={formAction} className="space-y-4">
                    {/* Honeypot — hidden from humans, filled by bots */}
                    <input
                      type="text"
                      name="website"
                      defaultValue=""
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      style={{ position: "absolute", left: "-9999px", opacity: 0, pointerEvents: "none" }}
                    />
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1.5" htmlFor="popup-name">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280]">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </span>
                        <input
                          id="popup-name"
                          name="name"
                          type="text"
                          required
                          minLength={2}
                          placeholder="Your full name"
                          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm text-[#1A1A1A] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#6BBF59] focus:ring-2 focus:ring-[#6BBF59]/15 transition-all bg-[#F7F9F6]"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1.5" htmlFor="popup-phone">
                        Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        {/* Country code */}
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280] text-sm font-medium flex items-center gap-1.5">
                          🇮🇳 <span className="text-gray-300">|</span>
                        </span>
                        <input
                          id="popup-phone"
                          name="phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={handlePhoneChange}
                          placeholder="10-digit mobile number"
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
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          {phoneError}
                        </p>
                      )}
                    </div>

                    {/* City */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A] mb-1.5" htmlFor="popup-city">
                        City <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280]">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </span>
                        <input
                          id="popup-city"
                          name="city"
                          type="text"
                          required
                          minLength={2}
                          placeholder="Your city"
                          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm text-[#1A1A1A] placeholder:text-[#6B7280]/60 focus:outline-none focus:border-[#6BBF59] focus:ring-2 focus:ring-[#6BBF59]/15 transition-all bg-[#F7F9F6]"
                        />
                      </div>
                    </div>

                    {/* Server error */}
                    {state.error && (
                      <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                        <svg className="w-4 h-4 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        <p className="text-red-600 text-xs">{state.error}</p>
                      </div>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={pending || !!phoneError}
                      className="w-full py-3.5 rounded-xl font-heading font-bold text-white text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
                      style={{
                        background: pending
                          ? "#9CA3AF"
                          : "linear-gradient(135deg, #6BBF59 0%, #2F6B3A 100%)",
                        boxShadow: pending ? "none" : "0 6px 20px rgba(107,191,89,0.4)",
                      }}
                    >
                      {pending ? (
                        <>
                          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Booking...
                        </>
                      ) : (
                        <>
                          🌿 Book My Consultation
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={dismiss}
                      className="w-full text-center text-xs text-[#6B7280] hover:text-[#1A1A1A] transition-colors py-1"
                    >
                      Maybe later, I&apos;ll decide on my own
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
