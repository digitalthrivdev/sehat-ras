"use client";

export default function NotFound() {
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
      <span className="absolute bottom-32 left-16 text-3xl opacity-20 animate-float select-none">🫚</span>

      {/* Card */}
      <div className="relative z-10 text-center max-w-lg">
        {/* Logo — not linked */}
        <div className="inline-flex items-center gap-2 mb-10" aria-label="Sehat Ras">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6BBF59] to-[#2F6B3A] flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-sm">SR</span>
          </div>
          <div className="text-left leading-none">
            <p className="font-heading font-bold text-lg text-[#1A1A1A] tracking-wide">SEHAT RAS</p>
            <p className="text-[10px] text-[#6B7280] font-hindi">सेहत का रस</p>
          </div>
        </div>

        {/* 404 display */}
        <div className="relative mb-6">
          <p
            className="font-heading font-extrabold select-none"
            style={{
              fontSize: "clamp(100px, 20vw, 160px)",
              lineHeight: 1,
              background: "linear-gradient(135deg, #6BBF59 0%, #2F6B3A 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              opacity: 0.2,
            }}
          >
            404
          </p>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-7xl animate-float">🥤</span>
          </div>
        </div>

        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1A1A1A] mb-3">Page Not Found</h1>

        <p className="font-hindi text-[#6B7280] text-lg mb-2">यह पेज उपलब्ध नहीं है।</p>
        <p className="text-[#6B7280] text-base leading-relaxed mb-8">
          Looks like this ras hasn&apos;t been brewed yet.
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <button
          type="button"
          onClick={() => window.history.back()}
          className="btn-gradient text-white font-heading font-semibold px-7 py-3.5 rounded-full inline-flex items-center justify-center gap-2 shadow-lg"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Go back
        </button>
      </div>
    </div>
  );
}
