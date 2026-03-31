const steps = [
  {
    step: "01",
    icon: "🥤",
    title: "Choose Your Ras",
    desc: "Pick the juice that matches your health goal — fat loss, glow, or daily hydration.",
    color: "#6BBF59",
  },
  {
    step: "02",
    icon: "🌅",
    title: "Drink Daily",
    desc: "Take one glass every morning on an empty stomach for best absorption and results.",
    color: "#2F6B3A",
  },
  {
    step: "03",
    icon: "💪",
    title: "Feel the Change",
    desc: "Within 15–20 days, experience real, visible changes in energy, body, and confidence.",
    color: "#A4D65E",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-[#F7F9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-white border border-[#A4D65E] text-[#2F6B3A] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Simple Process
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1A1A] mb-4">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-[#6B7280] max-w-lg mx-auto text-base">
            Getting healthier with Sehat Ras is simple, natural, and effective.
            Three easy steps to transform your health.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-14 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-[#6BBF59] via-[#2F6B3A] to-[#A4D65E] z-0" />

          <div className="grid lg:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                {/* Number circle */}
                <div
                  className="w-28 h-28 rounded-full flex flex-col items-center justify-center mb-6 shadow-lg relative"
                  style={{ backgroundColor: `${step.color}15`, border: `2px solid ${step.color}40` }}
                >
                  {/* Step number */}
                  <span
                    className="absolute -top-2 -right-2 w-7 h-7 rounded-full text-white text-xs font-bold flex items-center justify-center font-heading"
                    style={{ backgroundColor: step.color }}
                  >
                    {step.step}
                  </span>
                  <span className="text-5xl">{step.icon}</span>
                </div>

                <h3 className="font-heading font-bold text-xl text-[#1A1A1A] mb-3">
                  {step.title}
                </h3>
                <p className="text-[#6B7280] text-base leading-relaxed max-w-xs">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#products"
            className="btn-gradient text-white font-heading font-semibold px-8 py-4 rounded-full inline-flex items-center gap-2 shadow-lg text-base"
          >
            Start Today
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
