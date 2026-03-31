import Image from "next/image";

const products = [
  {
    id: 1,
    badge: "Daily Essential",
    badgeColor: "#6BBF59",
    name: "Alkaline Water",
    tagline: "Hydration & Balance",
    desc: "Rich in natural minerals to support digestion, energy levels, and overall internal balance throughout your day.",
    benefits: ["Daily hydration", "Internal balance", "Energy support"],
    image:
      "https://images.pexels.com/photos/2372530/pexels-photo-2372530.jpeg?auto=compress&cs=tinysrgb&w=600",
    liquidColor: "from-sky-200 to-blue-300",
    emoji: "💧",
  },
  {
    id: 2,
    badge: "Best Seller",
    badgeColor: "#2F6B3A",
    name: "Fat Loss Ras",
    tagline: "Metabolism + Fat Loss",
    desc: "A powerful natural blend to boost metabolism, reduce cravings, and support healthy weight management.",
    benefits: ["Boosts metabolism", "Controls appetite", "Reduces bloating"],
    image:
      "https://images.pexels.com/photos/9335216/pexels-photo-9335216.jpeg?auto=compress&cs=tinysrgb&w=600",
    liquidColor: "from-green-300 to-emerald-500",
    emoji: "🔥",
    featured: true,
  },
  {
    id: 3,
    badge: "Glow",
    badgeColor: "#E07E2A",
    name: "Beauty Care Juice",
    tagline: "Skin Glow & Natural Beauty",
    desc: "Packed with vitamins, antioxidants & hydration support to improve skin glow and nourish healthy hair from within.",
    benefits: ["Skin radiance", "Reduces dullness", "Hair nourishment"],
    image:
      "https://images.pexels.com/photos/36276614/pexels-photo-36276614.jpeg?auto=compress&cs=tinysrgb&w=600",
    liquidColor: "from-orange-200 to-rose-300",
    emoji: "✨",
  },
];

export default function Products() {
  return (
    <section id="products" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-[#F7F9F6] border border-[#A4D65E] text-[#2F6B3A] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Our Products
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1A1A] mb-4">
            Choose Your <span className="text-gradient">Health Ras</span>
          </h2>
          <p className="text-[#6B7280] max-w-xl mx-auto text-base leading-relaxed">
            Three purposeful juices, each designed to support a specific health
            goal. Start with one, embrace them all.
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className={`card-hover rounded-3xl overflow-hidden border ${
                product.featured
                  ? "border-[#6BBF59] shadow-xl ring-2 ring-[#6BBF59]/20"
                  : "border-gray-100 shadow-sm"
              } bg-white flex flex-col`}
            >
              {/* Image area */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Badge */}
                <div
                  className="absolute top-3 left-3 text-white text-xs font-semibold px-3 py-1 rounded-full shadow"
                  style={{ backgroundColor: product.badgeColor }}
                >
                  {product.badge}
                </div>
                {/* Emoji */}
                <div className="absolute bottom-3 right-3 text-3xl filter drop-shadow-md">
                  {product.emoji}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs font-semibold text-[#6BBF59] uppercase tracking-wider mb-1">
                  {product.tagline}
                </p>
                <h3 className="font-heading font-bold text-xl text-[#1A1A1A] mb-2">
                  {product.name}
                </h3>
                <p className="text-[#6B7280] text-sm leading-relaxed mb-4 flex-1">
                  {product.desc}
                </p>

                {/* Benefits */}
                <ul className="space-y-1.5 mb-5">
                  {product.benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2 text-sm text-[#1A1A1A]"
                    >
                      <span className="w-4 h-4 rounded-full bg-[#6BBF59]/15 flex items-center justify-center flex-shrink-0">
                        <svg
                          className="w-2.5 h-2.5 text-[#2F6B3A]"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>

                <a
                  href="#fat-loss"
                  className={`w-full py-3 rounded-full font-heading font-semibold text-sm text-center transition-all ${
                    product.featured
                      ? "btn-gradient text-white shadow-md"
                      : "btn-outline"
                  }`}
                >
                  {product.featured ? "🔥 Order Now" : "Learn More"}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
