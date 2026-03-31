import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="text-center mb-16">
          <span className="inline-block bg-[#F7F9F6] border border-[#A4D65E] text-[#2F6B3A] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Our Story
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1A1A]">
            About <span className="text-gradient">Sehat Ras</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div className="relative h-[450px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.pexels.com/photos/8852022/pexels-photo-8852022.jpeg"
                alt="Healthy natural juice preparation"
                fill
                className="object-cover"
              />
              {/* Green overlay strip */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#2F6B3A]/80 to-transparent p-6">
                <p className="text-white font-hindi font-medium text-lg">
                  प्रकृति की शक्ति, आपकी सेहत में
                </p>
                <p className="text-[#A4D65E] text-sm">
                  The power of nature, in your health
                </p>
              </div>
            </div>
            {/* Decorative dot pattern */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 opacity-20">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #6BBF59 1.5px, transparent 1.5px)",
                  backgroundSize: "12px 12px",
                }}
              />
            </div>
          </div>

          {/* Right: Text */}
          <div className="space-y-6">
            <p className="font-hindi text-lg text-[#6B7280] leading-loose">
              आज की तेज़ भागदौड़ भरी ज़िंदगी में सब कुछ फास्ट हो गया है —
              <br />
              <span className="text-[#1A1A1A] font-medium">
                फास्ट फूड, फास्ट लाइफ, फास्ट स्ट्रेस।
              </span>
            </p>

            <p className="font-hindi text-base text-[#6B7280] leading-loose">
              लेकिन इस दौड़ में हम सबसे ज़रूरी चीज़ को पीछे छोड़ बैठे हैं —
              <span className="highlight-green"> अपनी सेहत।</span>
            </p>

            <p className="font-hindi text-base text-[#6B7280] leading-loose">
              यही सोच लेकर शुरू हुआ{" "}
              <span className="highlight-green">सेहत रस।</span> हम मानते हैं
              कि{" "}
              <span className="highlight-green">स्वस्थ रहना मुश्किल</span>{" "}
              नहीं होना चाहिए। यह आसान, प्राकृतिक और रोज़मर्रा की ज़िंदगी का
              हिस्सा होना चाहिए।
            </p>

            <div className="bg-[#F7F9F6] rounded-2xl p-5 border-l-4 border-[#6BBF59]">
              <p className="font-hindi text-[#1A1A1A] font-medium leading-relaxed">
                हमारा मिशन सीधा है:
              </p>
              <p className="font-hindi text-[#2F6B3A] font-bold text-lg mt-1">
                👉 हर इंसान और हर परिवार तक रोज़ की सेहत पहुँचाना।
              </p>
            </div>

            <p className="text-[#6B7280] text-base leading-relaxed">
              We're not just making products — we're building a{" "}
              <strong className="text-[#2F6B3A]">healthy lifestyle</strong>.
              With Sehat Ras, you're not just drinking juice — you're{" "}
              <strong className="text-[#2F6B3A]">investing in your health</strong>.
            </p>

            <a
              href="#products"
              className="btn-gradient text-white font-heading font-semibold px-7 py-3.5 rounded-full inline-flex items-center gap-2 shadow-md"
            >
              Explore Our Products
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
