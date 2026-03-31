"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4"
      style={{ backgroundColor: "#F7F9F6" }}
    >
      {/* Background blobs */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #6BBF59 0%, #A4D65E 40%, transparent 70%)",
          borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[350px] h-[350px] opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #2F6B3A 0%, transparent 70%)",
          borderRadius: "40% 60% 70% 30% / 40% 70% 30% 60%",
        }}
      />

      {/* Floating emojis */}
      <span className="absolute top-16 left-12 text-5xl opacity-20 animate-float select-none">🌿</span>
      <span className="absolute top-28 right-16 text-4xl opacity-20 animate-float-delay select-none">🍋</span>
      <span className="absolute bottom-20 right-12 text-4xl opacity-20 animate-float-slow select-none">💚</span>

      {/* Card */}
      <div className="relative z-10 text-center max-w-lg w-full">
        {/* Logo */}
        <Link href="/" className="inline-flex items-center gap-2 mb-10">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6BBF59] to-[#2F6B3A] flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-sm">SR</span>
          </div>
          <div className="text-left leading-none">
            <p className="font-heading font-bold text-lg text-[#1A1A1A] tracking-wide">SEHAT RAS</p>
            <p className="text-[10px] text-[#6B7280] font-hindi">सेहत का रस</p>
          </div>
        </Link>

        {/* Error icon */}
        <div className="relative mb-6 flex items-center justify-center">
          {/* Outer ring */}
          <div
            className="w-36 h-36 rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #6BBF5920 0%, #2F6B3A10 100%)",
              border: "2px solid #6BBF5930",
            }}
          >
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #6BBF5930 0%, #2F6B3A20 100%)",
              }}
            >
              <span className="text-5xl animate-float">⚠️</span>
            </div>
          </div>
        </div>

        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1A1A1A] mb-3">
          Something Went Wrong
        </h1>

        <p className="font-hindi text-[#6B7280] text-lg mb-2">
          कुछ गलत हो गया। कृपया दोबारा कोशिश करें।
        </p>
        <p className="text-[#6B7280] text-base leading-relaxed mb-8">
          Our ras spilled somewhere it shouldn&apos;t have.
          Don&apos;t worry — try refreshing or head back home.
        </p>

        {/* Error digest (dev helper) */}
        {error.digest && (
          <div className="bg-white border border-gray-100 rounded-xl px-4 py-2.5 mb-6 inline-block">
            <p className="text-[#6B7280] text-xs font-mono">
              Error ID: <span className="text-[#1A1A1A] font-medium">{error.digest}</span>
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="btn-gradient text-white font-heading font-semibold px-7 py-3.5 rounded-full inline-flex items-center justify-center gap-2 shadow-lg"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Try Again
          </button>
          <Link
            href="/"
            className="btn-outline font-heading font-semibold px-7 py-3.5 rounded-full inline-flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
