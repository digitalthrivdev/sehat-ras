import Image from "next/image";

const benefits = [
  {
    emoji: "⚖️",
    title: "Weight Loss",
    desc: "Natural metabolism support for healthy, sustainable fat loss",
    color: "#6BBF59",
  },
  {
    emoji: "🌿",
    title: "Full Body Detox",
    desc: "Flushes toxins and supports a clean, efficient digestive system",
    color: "#2F6B3A",
  },
  {
    emoji: "🫁",
    title: "Better Digestion",
    desc: "Natural fiber and enzymes improve gut health and nutrient absorption",
    color: "#A4D65E",
  },
  {
    emoji: "✨",
    title: "Natural Glow",
    desc: "Vitamins and antioxidants for radiant skin and healthy hair",
    color: "#6BBF59",
  },
  {
    emoji: "⚡",
    title: "Energy Boost",
    desc: "Clean natural energy without the crash of caffeine or sugar",
    color: "#2F6B3A",
  },
];

export default function Benefits() {
  return (
    <section className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div>
            <span className="inline-block bg-[#F7F9F6] border border-[#A4D65E] text-[#2F6B3A] text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
              Real Results
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1A1A] mb-4">
              What Sehat Ras{" "}
              <span className="text-gradient">Does For You</span>
            </h2>
            <p className="text-[#6B7280] text-base leading-relaxed mb-8">
              Every glass of Sehat Ras is your daily investment in yourself.
              Here&apos;s what consistent use can do for your body and life.
            </p>

            <div className="space-y-4">
              {benefits.map((b, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-4 rounded-2xl hover:bg-[#F7F9F6] transition-colors group"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl"
                    style={{ backgroundColor: `${b.color}15` }}
                  >
                    {b.emoji}
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-[#1A1A1A] text-base mb-0.5">
                      {b.title}
                    </h3>
                    <p className="text-[#6B7280] text-sm leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-52 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="https://images.pexels.com/photos/31660109/pexels-photo-31660109.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Healthy juice"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-36 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="https://images.pexels.com/photos/5946070/pexels-photo-5946070.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Green smoothie"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="relative h-36 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="https://images.pexels.com/photos/4239/restaurant-drink-colorful-colourful.jpg?auto=compress&cs=tinysrgb&w=400"
                    alt="Fresh vegetables"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-52 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="https://images.pexels.com/photos/29766063/pexels-photo-29766063.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Health transformation"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#2F6B3A] text-white rounded-2xl px-6 py-3 shadow-xl text-center">
              <p className="font-heading font-bold text-base">
                500+ Happy Customers
              </p>
              <div className="flex justify-center mt-1">
                {"★★★★★".split("").map((s, i) => (
                  <span key={i} className="text-[#A4D65E] text-sm">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
