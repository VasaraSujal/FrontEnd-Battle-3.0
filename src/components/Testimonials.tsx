"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

const TESTIMONIALS = [
  {
    name: "Sarah Chen",
    role: "VP of Engineering, DataScale",
    quote:
      "Armory cut our pipeline deployment time from hours to minutes. The self-healing node architecture is genuinely revolutionary.",
    rating: 5,
  },
  {
    name: "Marcus Rivera",
    role: "CTO, NeuralOps Inc.",
    quote:
      "We migrated 3,000+ workflows to Armory in under a week. The automation engine handles edge cases we never even considered.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Head of Data, FinCore",
    quote:
      "The multi-cloud burst scaling alone saved us $240K in infrastructure costs last quarter. Armory pays for itself.",
    rating: 5,
  },
  {
    name: "James Mitchell",
    role: "Lead Architect, CloudSync",
    quote:
      "Sub-millisecond latency at scale isn't marketing fluff — we've measured it. Armory is the real deal for enterprise AI pipelines.",
    rating: 4,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-play carousel
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const triggerAnimation = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 500); // match duration
  };

  const handlePrev = () => {
    if (isAnimating) return;
    triggerAnimation();
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (isAnimating) return;
    triggerAnimation();
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const setIndex = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    triggerAnimation();
    setCurrentIndex(index);
  };

  return (
    <section
      id="testimonials"
      className="py-24 md:py-32 bg-[var(--color-oceanic)] relative overflow-hidden"
    >
      {/* Dynamic Backgrounds */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[var(--color-nocturnal)] opacity-40 rounded-full blur-[120px] mix-blend-screen animate-float"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#1a3a45] opacity-50 rounded-full blur-[150px] mix-blend-screen" style={{ animation: "float 8s ease-in-out infinite reverse" }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <div className="reveal inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 glass-dark text-[var(--color-mystic)] text-sm font-semibold mb-6 shadow-[0_0_20px_rgba(255,255,255,0.05)]">
            <span className="text-[var(--color-saffron)]">★</span> Social Proof
          </div>
          <h2 className="reveal reveal-delay-1 text-4xl md:text-5xl lg:text-6xl font-bold font-mono text-white mb-6 tracking-tight">
            Trusted by Leaders
          </h2>
          <p className="reveal reveal-delay-2 text-xl text-[var(--color-mystic)]/80 max-w-2xl mx-auto font-light leading-relaxed">
            See why elite engineering teams worldwide choose Armory for mission-critical pipelines.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="reveal-scale max-w-4xl mx-auto relative">
          
          {/* Main Card */}
          <div className="relative z-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 md:p-14 min-h-[340px] flex flex-col justify-between shadow-2xl overflow-hidden">
            
            {/* Inner Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px]"></div>
            
            <div 
              key={currentIndex} 
              className="relative z-10 flex-1 flex flex-col"
              style={{ animation: "revealScale 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards" }}
            >
              <style>{`
                @keyframes revealScale {
                  from { opacity: 0; transform: translateY(10px) scale(0.98); }
                  to { opacity: 1; transform: translateY(0) scale(1); }
                }
              `}</style>
              
              {/* Stars & Quote */}
              <div className="flex-1">
                <div className="flex gap-1.5 mb-8">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`text-2xl drop-shadow-md ${
                        i < TESTIMONIALS[currentIndex].rating
                          ? "text-[var(--color-forsythia)]"
                          : "text-white/10"
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>

                <blockquote className="text-white/90 text-2xl md:text-3xl leading-snug font-medium mb-12 max-w-3xl">
                  &ldquo;{TESTIMONIALS[currentIndex].quote}&rdquo;
                </blockquote>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-5 mt-auto">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-saffron)] to-[var(--color-forsythia)] rounded-full blur-md opacity-50"></div>
                  <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[var(--color-saffron)] to-[var(--color-forsythia)] flex items-center justify-center text-[var(--color-oceanic)] font-bold font-mono text-2xl border-2 border-white/20 shadow-xl">
                    {TESTIMONIALS[currentIndex].name.charAt(0)}
                  </div>
                </div>
                <div>
                  <div className="text-white font-bold font-mono text-lg tracking-wide">
                    {TESTIMONIALS[currentIndex].name}
                  </div>
                  <div className="text-white/60 text-sm font-medium">
                    {TESTIMONIALS[currentIndex].role}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls (Absolute positioned on desktop, below on mobile) */}
          <div className="flex items-center justify-between md:absolute md:top-1/2 md:left-[-24px] md:right-[-24px] md:-translate-y-1/2 z-20 mt-8 md:mt-0">
            <button
              onClick={handlePrev}
              className="w-14 h-14 rounded-full bg-[var(--color-oceanic)]/80 backdrop-blur border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/40 hover:scale-110 transition-all duration-[200ms] ease-out group shadow-xl cursor-pointer"
              aria-label="Previous testimonial"
            >
              <Image
                src="/assets/chevron-left.svg"
                alt="Previous"
                width={24}
                height={24}
                className="invert opacity-80 group-hover:opacity-100 group-hover:-translate-x-0.5 transition-all duration-[200ms] ease-out cursor-pointer"
              />
            </button>
            <button
              onClick={handleNext}
              className="w-14 h-14 rounded-full bg-[var(--color-oceanic)]/80 backdrop-blur border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/40 hover:scale-110 transition-all duration-[200ms] ease-out group shadow-xl cursor-pointer"
              aria-label="Next testimonial"
            >
              <Image
                src="/assets/chevron-right.svg"
                alt="Next"
                width={24}
                height={24}
                className="invert opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-[200ms] ease-out cursor-pointer"
              />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all duration-[300ms] ease-out shadow-inner ${
                  i === currentIndex
                    ? "w-10 bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-forsythia)] opacity-100"
                    : "w-2.5 bg-white/20 hover:bg-white/40 hover:scale-125 opacity-60"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
