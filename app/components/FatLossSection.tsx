import Image from "next/image";

const benefits = [
  {
    icon: "⚡",
    title: "Boosts Metabolism",
    desc: "Helps your body burn calories faster throughout the day",
  },
  {
    icon: "🏃",
    title: "Reduces Belly Fat",
    desc: "Supports fat breakdown and reduces bloating effectively",
  },
  {
    icon: "🍽️",
    title: "Controls Appetite",
    desc: "Keeps you full and reduces unnecessary cravings",
  },
  {
    icon: "🌿",
    title: "Full Body Detox",
    desc: "Flushes out toxins and improves digestion naturally",
  },
];

const ingredients = [
  { name: "Lauki", desc: "Detox & hydration", emoji: "🥒" },
  { name: "Ginger", desc: "Metabolism booster", emoji: "🫚" },
  { name: "Turmeric", desc: "Fat inflammation control", emoji: "🌿" },
  { name: "Spinach", desc: "Fiber & appetite control", emoji: "🥬" },
  { name: "Lemon", desc: "Refreshing detox", emoji: "🍋" },
  { name: "Mint", desc: "Cooling & digestive", emoji: "🌱" },
];

export default function FatLossSection() {
  return (
    <section
      id="fat-loss"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1e4a27 0%, #2F6B3A 50%, #1a3d22 100%)",
      }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle, #A4D65E 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      {/* Decorative blobs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 opacity-10"
        style={{
          background: "radial-gradient(circle, #A4D65E 0%, transparent 70%)",
          borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-[#A4D65E]/20 border border-[#A4D65E]/40 text-[#A4D65E] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            🧪 Doctor Inspired • Advanced Formula
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white mb-4 leading-tight">
            Burn Fat. Clean Body.{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #A4D65E 0%, #6BBF59 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Stay Light.
            </span>
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto text-base leading-relaxed">
            A powerful blend of natural ingredients designed to support fat
            loss, boost metabolism, and detox your body — all in one daily ras.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left: Benefits */}
          <div className="grid sm:grid-cols-2 gap-5">
            {benefits.map((b, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 hover:bg-white/15 transition-colors"
              >
                <div className="text-3xl mb-3">{b.icon}</div>
                <h3 className="font-heading font-semibold text-white text-base mb-1">
                  {b.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>

          {/* Right: Product spotlight */}
          <div className="flex flex-col items-center gap-6">
            <div className="relative w-64 h-72 animate-float">
              <div
                className="absolute inset-0 rounded-3xl opacity-30"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, #A4D65E 0%, transparent 70%)",
                  filter: "blur(30px)",
                }}
              />
              <Image
                src="https://images.pexels.com/photos/5924554/pexels-photo-5924554.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Thermo Detox Fat Loss Ras"
                fill
                sizes="256px"
                className="object-cover rounded-3xl shadow-2xl"
              />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-[#A4D65E]/40" />
            </div>

            {/* Usage box */}
            <div className="bg-white/10 border border-white/20 rounded-2xl p-5 w-full max-w-sm backdrop-blur-sm">
              <p className="text-[#A4D65E] font-semibold text-sm mb-3 font-heading">
                ⏰ How to Use
              </p>
              <ul className="space-y-2">
                {[
                  "Drink 1 glass daily",
                  "Best time: Morning (empty stomach)",
                  "Use for 15–20 days for visible results",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-white/80 text-sm">
                    <span className="w-5 h-5 rounded-full bg-[#A4D65E]/20 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-[#A4D65E]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Ingredients */}
        <div className="mb-12">
          <h3 className="font-heading font-semibold text-white text-center text-xl mb-6">
            🧬 What&apos;s Inside This Powerful Ras?
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {ingredients.map((ing) => (
              <div
                key={ing.name}
                className="bg-white/10 border border-white/20 rounded-2xl p-3 text-center hover:bg-white/15 transition-colors"
              >
                <div className="text-3xl mb-1.5">{ing.emoji}</div>
                <p className="text-white font-semibold text-xs">{ing.name}</p>
                <p className="text-white/50 text-[10px] leading-snug mt-0.5">{ing.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Honest note + CTA */}
        <div className="text-center">
          <div className="inline-block bg-white/10 border border-white/20 rounded-2xl px-6 py-4 mb-8 max-w-md">
            <p className="text-white/60 text-sm">
              ⚠️ <strong className="text-white/80">Honest Note:</strong> This
              is not a magic drink. For best results, combine with a healthy
              diet and active lifestyle.
            </p>
          </div>

          <div>
            <a
              href="#email-capture"
              className="inline-flex items-center gap-3 font-heading font-bold text-[#1A1A1A] px-10 py-4 rounded-full text-lg shadow-2xl transition-all hover:-translate-y-1 hover:shadow-[#A4D65E]/40"
              style={{
                background: "linear-gradient(135deg, #A4D65E 0%, #6BBF59 100%)",
                boxShadow: "0 8px 30px rgba(164, 214, 94, 0.3)",
              }}
            >
              🔥 Start Your Fat Loss Journey
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
