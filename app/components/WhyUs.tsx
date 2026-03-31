const reasons = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 0c2.5 2.5 4 6 4 9s-1.5 6.5-4 9m0-18C9.5 5.5 8 9 8 12s1.5 6.5 4 9"
        />
      </svg>
    ),
    title: "100% Natural Ingredients",
    desc: "Every ras is crafted from pure, natural, farm-sourced ingredients. No artificial flavors, no preservatives — just nature.",
    color: "#6BBF59",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: "Functional & Goal-Based",
    desc: "Each juice is designed with a specific health goal — fat loss, detox, glow, or hydration. Not generic, but purposeful.",
    color: "#2F6B3A",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
        />
      </svg>
    ),
    title: "No Chemicals, No Shortcuts",
    desc: "We believe in honest health. No chemical additives, no misleading claims. What you see is what you get.",
    color: "#A4D65E",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
    title: "Daily Health Solution",
    desc: "Simple enough to make part of your daily routine. One glass a day keeps the health goals in play.",
    color: "#6BBF59",
  },
];

export default function WhyUs() {
  return (
    <section className="py-20 lg:py-28 bg-[#F7F9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-white border border-[#A4D65E] text-[#2F6B3A] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Why Choose Us
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1A1A] mb-4">
            Why <span className="text-gradient">Sehat Ras</span>?
          </h2>
          <p className="text-[#6B7280] max-w-xl mx-auto text-base leading-relaxed">
            We're not just another juice brand. We're a health system designed
            to fit seamlessly into your modern life.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, i) => (
            <div
              key={i}
              className="card-hover bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-4"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{
                  background: `${reason.color}20`,
                  color: reason.color,
                }}
              >
                {reason.icon}
              </div>
              <h3 className="font-heading font-semibold text-lg text-[#1A1A1A]">
                {reason.title}
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed">
                {reason.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
