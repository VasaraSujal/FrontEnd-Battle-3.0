"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const FEATURES = [
  {
    id: 0,
    title: "Secure Guard",
    desc: "Enterprise-grade security natively embedded into every data pipeline node.",
  },
  {
    id: 1,
    title: "Cloud Scale",
    desc: "Instantly burst capacity across multi-cloud environments seamlessly.",
  },
  {
    id: 2,
    title: "Neural Mesh",
    desc: "Self-healing network architecture that reroutes around failing nodes.",
  },
  {
    id: 3,
    title: "Zero Latency",
    desc: "Edge-optimized deployment ensures sub-millisecond response times globally.",
  },
];

export default function BentoAccordion() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const accordionRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Context Lock: programmatically transfer active index on breakpoint crossing
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 768px)");

    const handleBreakpointChange = (e: MediaQueryListEvent | MediaQueryList) => {
      setActiveIndex((prev) => {
        return prev < 0 ? 0 : prev;
      });
    };

    mql.addEventListener("change", handleBreakpointChange);
    return () => mql.removeEventListener("change", handleBreakpointChange);
  }, []);

  return (
    <section id="features" className="py-24 md:py-32 bg-[var(--color-arctic)] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#114C5A08_1px,transparent_1px),linear-gradient(to_bottom,#114C5A08_1px,transparent_1px)] bg-[size:48px_48px]"></div>
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[var(--color-saffron)] opacity-5 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <div className="reveal inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-mystic)] bg-white text-[var(--color-nocturnal)] text-sm font-semibold mb-6 shadow-sm">
            <Image src="/assets/cog-8-tooth.svg" alt="Features" width={16} height={16} className="opacity-60" />
            Platform Features
          </div>
          <h2 className="reveal reveal-delay-1 text-4xl md:text-6xl font-bold font-mono text-[var(--color-oceanic)] mb-6 tracking-tight">
            Core Architecture
          </h2>
          <p className="reveal reveal-delay-2 text-xl text-[var(--color-nocturnal)] max-w-2xl mx-auto leading-relaxed">
            Built from the ground up to handle the most demanding workloads with unprecedented scale and security.
          </p>
        </div>

        {/* Mobile Accordion (Hidden on md+) */}
        <div className="reveal md:hidden flex flex-col gap-4 max-w-xl mx-auto">
          {FEATURES.map((feat) => (
            <div
              key={feat.id}
              ref={(el) => {
                accordionRefs.current[feat.id] = el;
              }}
              className={`border rounded-2xl overflow-hidden transition-all duration-[300ms] ease-in-out ${
                activeIndex === feat.id
                  ? "border-[var(--color-nocturnal)] bg-white shadow-xl scale-[1.02]"
                  : "border-[var(--color-mystic)] bg-white/50"
              }`}
            >
              <button
                onClick={() =>
                  setActiveIndex(activeIndex === feat.id ? -1 : feat.id)
                }
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full transition-colors duration-[300ms] ${activeIndex === feat.id ? "bg-[var(--color-saffron)] shadow-[0_0_8px_var(--color-saffron)]" : "bg-transparent"}`}></div>
                  <span className="font-bold font-mono text-lg text-[var(--color-oceanic)]">
                    {feat.title}
                  </span>
                </div>
                <Image
                  src="/assets/chevron-down.svg"
                  alt="Toggle"
                  width={20}
                  height={20}
                  className={`transition-transform duration-[300ms] ease-in-out ${
                    activeIndex === feat.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-[350ms] ease-in-out ${
                  activeIndex === feat.id
                    ? "grid-rows-[1fr]"
                    : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="p-6 pt-0 text-[var(--color-nocturnal)] text-sm leading-relaxed">
                    {feat.desc}
                    <div className="mt-6 h-32 rounded-xl bg-[var(--color-arctic)] flex items-center justify-center border border-[var(--color-mystic)] relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-saffron)]/10 to-transparent"></div>
                      <Image
                        src="/assets/cog-8-tooth.svg"
                        alt="Settings icon"
                        width={40}
                        height={40}
                        className={`opacity-40 transition-all duration-700 ${
                          activeIndex === feat.id ? "animate-spin scale-110" : "scale-100"
                        }`}
                        style={{ animationDuration: "4s" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Bento Grid (Hidden on sm-) */}
        <div className="reveal-scale hidden md:grid grid-cols-3 grid-rows-2 gap-6 max-w-6xl mx-auto h-[550px]">
          
          {/* Item 0: Secure Guard - Spans 2 rows */}
          <div
            onMouseEnter={() => setActiveIndex(0)}
            className={`relative overflow-hidden col-span-1 row-span-2 rounded-[2rem] p-8 lg:p-10 transition-all duration-[300ms] ease-out border cursor-pointer group ${
              activeIndex === 0
                ? "bg-[var(--color-oceanic)] text-white border-[var(--color-oceanic)] shadow-2xl scale-[1.02]"
                : "bg-white text-[var(--color-oceanic)] border-[var(--color-mystic)] hover:border-[var(--color-nocturnal)]/30"
            }`}
          >
            {activeIndex === 0 && (
              <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-50"></div>
            )}
            <div className="relative z-10 h-full flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-3 h-3 rounded-full transition-colors duration-[300ms] ${activeIndex === 0 ? "bg-[var(--color-saffron)] shadow-[0_0_12px_var(--color-saffron)]" : "bg-[var(--color-mystic)]"}`}></div>
                <h3 className="text-3xl font-bold font-mono tracking-tight">
                  {FEATURES[0].title}
                </h3>
              </div>
              <p className={`text-base leading-relaxed flex-1 ${activeIndex === 0 ? "text-white/80" : "text-[var(--color-nocturnal)]"}`}>
                {FEATURES[0].desc}
              </p>
              
              <div className={`mt-8 h-64 w-full rounded-2xl flex items-center justify-center relative overflow-hidden transition-all duration-500 ${activeIndex === 0 ? "bg-white/10" : "bg-[var(--color-arctic)]"}`}>
                <div className={`absolute inset-0 border-2 rounded-2xl transition-all duration-500 ${activeIndex === 0 ? "border-[var(--color-saffron)]/30 scale-95" : "border-transparent scale-100"}`}></div>
                <Image
                  src="/assets/cube-16-solid.svg"
                  alt="Security icon"
                  width={80}
                  height={80}
                  className={`transition-all duration-[500ms] ease-out ${
                    activeIndex === 0
                      ? "invert brightness-0 opacity-100 scale-125 drop-shadow-[0_0_15px_rgba(255,153,50,0.5)]"
                      : "opacity-20 grayscale"
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Item 1: Cloud Scale - Spans 2 cols */}
          <div
            onMouseEnter={() => setActiveIndex(1)}
            className={`relative overflow-hidden col-span-2 row-span-1 rounded-[2rem] p-8 lg:p-10 transition-all duration-[300ms] ease-out border flex flex-row items-center gap-8 cursor-pointer group ${
              activeIndex === 1
                ? "bg-gradient-to-br from-[var(--color-saffron)] to-[var(--color-forsythia)] text-[var(--color-oceanic)] border-transparent shadow-2xl scale-[1.02]"
                : "bg-white text-[var(--color-oceanic)] border-[var(--color-mystic)] hover:border-[var(--color-nocturnal)]/30"
            }`}
          >
            <div className="relative z-10 flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-3 h-3 rounded-full transition-colors duration-[300ms] ${activeIndex === 1 ? "bg-white shadow-[0_0_12px_white]" : "bg-[var(--color-mystic)]"}`}></div>
                <h3 className="text-3xl font-bold font-mono tracking-tight">
                  {FEATURES[1].title}
                </h3>
              </div>
              <p className={`text-base leading-relaxed max-w-md ${activeIndex === 1 ? "text-[var(--color-oceanic)]/80 font-medium" : "text-[var(--color-nocturnal)]"}`}>
                {FEATURES[1].desc}
              </p>
            </div>
            
            <div className={`w-40 h-40 rounded-full flex items-center justify-center shrink-0 relative transition-all duration-500 ${activeIndex === 1 ? "bg-white/30 backdrop-blur-sm shadow-inner" : "bg-[var(--color-arctic)]"}`}>
              {activeIndex === 1 && (
                <div className="absolute inset-[-10px] border border-white/40 rounded-full animate-ping" style={{ animationDuration: "3s" }}></div>
              )}
              <Image
                src="/assets/arrow-path.svg"
                alt="Cloud scaling icon"
                width={56}
                height={56}
                className={`transition-all duration-[500ms] ease-out ${
                  activeIndex === 1 ? "animate-spin opacity-100" : "opacity-20 grayscale"
                }`}
                style={{ animationDuration: "6s" }}
              />
            </div>
          </div>

          {/* Item 2: Neural Mesh */}
          <div
            onMouseEnter={() => setActiveIndex(2)}
            className={`relative overflow-hidden col-span-1 row-span-1 rounded-[2rem] p-8 transition-all duration-[300ms] ease-out border flex flex-col justify-between cursor-pointer group ${
              activeIndex === 2
                ? "bg-white text-[var(--color-oceanic)] border-[var(--color-nocturnal)] shadow-2xl scale-[1.03] z-10 gradient-border"
                : "bg-white text-[var(--color-oceanic)] border-[var(--color-mystic)] hover:border-[var(--color-nocturnal)]/30"
            }`}
          >
            <div className="relative z-10 mb-4">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-3 h-3 rounded-full transition-colors duration-[300ms] ${activeIndex === 2 ? "bg-[var(--color-forsythia)] shadow-[0_0_12px_var(--color-forsythia)]" : "bg-[var(--color-mystic)]"}`}></div>
                <h3 className="text-2xl font-bold font-mono tracking-tight">
                  {FEATURES[2].title}
                </h3>
              </div>
              <p className="text-sm text-[var(--color-nocturnal)] leading-relaxed">
                {FEATURES[2].desc}
              </p>
            </div>
            
            {/* Visual element for Neural Mesh */}
            <div className={`flex-1 w-full rounded-xl flex items-center justify-center relative overflow-hidden transition-colors duration-500 ${activeIndex === 2 ? "bg-[var(--color-oceanic)]/5" : "bg-transparent"}`}>
              <div className="relative w-24 h-24">
                <div className={`absolute top-2 left-1/2 w-3 h-3 rounded-full -translate-x-1/2 transition-colors duration-500 z-10 ${activeIndex === 2 ? "bg-[var(--color-forsythia)] shadow-[0_0_8px_var(--color-forsythia)] animate-pulse" : "bg-[var(--color-mystic)]"}`}></div>
                <div className={`absolute bottom-4 left-2 w-3 h-3 rounded-full transition-colors duration-500 z-10 ${activeIndex === 2 ? "bg-[var(--color-oceanic)] shadow-[0_0_8px_var(--color-oceanic)]" : "bg-[var(--color-mystic)]"}`}></div>
                <div className={`absolute bottom-4 right-2 w-3 h-3 rounded-full transition-colors duration-500 z-10 ${activeIndex === 2 ? "bg-[var(--color-oceanic)] shadow-[0_0_8px_var(--color-oceanic)]" : "bg-[var(--color-mystic)]"}`}></div>
                
                {/* Connecting lines */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                  <line x1="50" y1="15" x2="20" y2="80" stroke="currentColor" strokeWidth="2" className={`transition-all duration-500 ${activeIndex === 2 ? "text-[var(--color-oceanic)]/30" : "text-[var(--color-mystic)]"}`} />
                  <line x1="50" y1="15" x2="80" y2="80" stroke="currentColor" strokeWidth="2" className={`transition-all duration-500 ${activeIndex === 2 ? "text-[var(--color-oceanic)]/30" : "text-[var(--color-mystic)]"}`} />
                  <line x1="20" y1="80" x2="80" y2="80" stroke="currentColor" strokeWidth="2" className={`transition-all duration-500 ${activeIndex === 2 ? "text-[var(--color-oceanic)]/30" : "text-[var(--color-mystic)]"}`} />
                </svg>
                
                {/* Active link animation */}
                {activeIndex === 2 && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <Image src="/assets/link.svg" alt="Mesh" width={24} height={24} className="opacity-40 animate-pulse" />
                  </div>
                )}
              </div>
            </div>
            
            {activeIndex === 2 && (
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[var(--color-forsythia)]/10 rounded-full blur-2xl"></div>
            )}
          </div>

          {/* Item 3: Zero Latency */}
          <div
            onMouseEnter={() => setActiveIndex(3)}
            className={`relative overflow-hidden col-span-1 row-span-1 rounded-[2rem] p-8 transition-all duration-[300ms] ease-out border flex flex-col justify-between cursor-pointer group ${
              activeIndex === 3
                ? "bg-[var(--color-nocturnal)] text-white border-[var(--color-oceanic)] shadow-2xl scale-[1.03] z-10"
                : "bg-white text-[var(--color-oceanic)] border-[var(--color-mystic)] hover:border-[var(--color-nocturnal)]/30"
            }`}
          >
            {activeIndex === 3 && (
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:16px_16px]"></div>
            )}
            <div className="relative z-10 mb-4">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-3 h-3 rounded-full transition-colors duration-[300ms] ${activeIndex === 3 ? "bg-green-400 shadow-[0_0_12px_#4ade80]" : "bg-[var(--color-mystic)]"}`}></div>
                <h3 className="text-2xl font-bold font-mono tracking-tight">
                  {FEATURES[3].title}
                </h3>
              </div>
              <p className={`text-sm leading-relaxed ${activeIndex === 3 ? "text-white/80" : "text-[var(--color-nocturnal)]"}`}>
                {FEATURES[3].desc}
              </p>
            </div>
            
            {/* Visual element for Zero Latency */}
            <div className={`flex-1 w-full rounded-xl flex items-end justify-center gap-1.5 p-4 relative overflow-hidden transition-colors duration-500 ${activeIndex === 3 ? "bg-white/5" : "bg-transparent"}`}>
              {[35, 60, 40, 85, 30, 95, 50, 75].map((h, i) => (
                <div
                  key={i}
                  className="w-4 rounded-t-sm transition-all duration-300"
                  style={{
                    height: activeIndex === 3 ? `${h}%` : "10%",
                    backgroundColor: activeIndex === 3 
                      ? (h > 80 ? "var(--color-saffron)" : "var(--color-forsythia)") 
                      : "var(--color-mystic)",
                    opacity: activeIndex === 3 ? 1 : 0.4,
                    transitionDelay: activeIndex === 3 ? `${i * 0.05}s` : "0s"
                  }}
                ></div>
              ))}
              
              {activeIndex === 3 && (
                <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-black/30 rounded px-2 py-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
                  <span className="text-[10px] font-mono font-bold text-green-400">12ms</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
