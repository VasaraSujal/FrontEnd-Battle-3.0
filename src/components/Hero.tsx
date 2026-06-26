import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-32 min-h-[100vh] flex flex-col justify-center">
      {/* Animated grid background */}
      <div className="absolute inset-0 z-0 animate-grid-pulse bg-[linear-gradient(to_right,#172B36_1px,transparent_1px),linear-gradient(to_bottom,#172B36_1px,transparent_1px)] bg-[size:48px_48px]">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-arctic)] via-transparent to-[var(--color-arctic)]"></div>
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 -z-10 h-[500px] w-[700px] rounded-[100%] bg-[var(--color-forsythia)] opacity-[0.08] blur-[100px] animate-float"></div>
      <div className="absolute bottom-0 right-0 -z-10 h-[300px] w-[400px] rounded-[100%] bg-[var(--color-saffron)] opacity-[0.06] blur-[80px]" style={{ animationDelay: "2s" }}></div>
      <div className="absolute top-1/3 left-0 -z-10 h-[250px] w-[300px] rounded-[100%] bg-[var(--color-nocturnal)] opacity-[0.05] blur-[60px]"></div>

      {/* Orbiting dots (desktop only) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 hidden lg:block">
        <div className="absolute" style={{ animation: "orbit 20s linear infinite" }}>
          <div className="w-2 h-2 rounded-full bg-[var(--color-saffron)] opacity-40"></div>
        </div>
        <div className="absolute" style={{ animation: "orbit-reverse 15s linear infinite" }}>
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-forsythia)] opacity-30"></div>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        {/* Badge */}
        <div className="reveal inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-mystic)] glass text-[var(--color-nocturnal)] text-sm font-semibold mb-8 shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-saffron)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-saffron)]"></span>
          </span>
          v2.0 Automation Engine Live
        </div>

        {/* Heading */}
        <h1 className="reveal reveal-delay-1 text-5xl md:text-7xl lg:text-[5.5rem] font-bold font-mono tracking-tight text-[var(--color-oceanic)] mb-8 max-w-5xl mx-auto leading-[1.05]">
          Accelerate data with{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-saffron)] via-[var(--color-forsythia)] to-[var(--color-saffron)] animate-gradient animate-text-glow">
            AI-driven
          </span>{" "}
          orchestration.
        </h1>

        {/* Subheading */}
        <p className="reveal reveal-delay-2 text-lg md:text-xl text-[var(--color-nocturnal)] mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
          Armory transforms raw data pipelines into intelligent, self-healing
          workflows. Build, scale, and secure your automation in minutes.
        </p>

        {/* CTA buttons */}
        <div className="reveal reveal-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto bg-[var(--color-oceanic)] text-[var(--color-arctic)] px-8 py-4 rounded-xl font-bold hover:bg-[var(--color-nocturnal)] transition-all duration-[150ms] ease-out flex items-center justify-center gap-3 group shadow-lg shadow-[var(--color-oceanic)]/20 hover:shadow-xl hover:shadow-[var(--color-oceanic)]/30 hover:-translate-y-0.5 cursor-pointer">
            Start Building Free
            <Image
              src="/assets/arrow-path.svg"
              alt="Arrow"
              width={20}
              height={20}
              className="group-hover:rotate-180 transition-transform duration-[200ms] ease-out invert cursor-pointer"
            />
          </button>
          <button className="w-full sm:w-auto glass text-[var(--color-oceanic)] px-8 py-4 rounded-xl font-bold hover:bg-white/80 transition-all duration-[150ms] ease-out flex items-center justify-center gap-3 shadow-sm hover:-translate-y-0.5 cursor-pointer">
            <Image
              src="/assets/link-solid.svg"
              alt="Play"
              width={18}
              height={18}
            />
            Watch Demo
          </button>
        </div>

        {/* Stats bar */}
        <div className="reveal reveal-delay-4 flex flex-wrap items-center justify-center gap-8 md:gap-16 mt-16 mb-20">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold font-mono text-[var(--color-oceanic)]">
              99.99%
            </div>
            <div className="text-sm text-[var(--color-nocturnal)] mt-1">
              Uptime SLA
            </div>
          </div>
          <div className="w-px h-12 bg-[var(--color-mystic)] hidden md:block"></div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold font-mono text-[var(--color-oceanic)]">
              12ms
            </div>
            <div className="text-sm text-[var(--color-nocturnal)] mt-1">
              P99 Latency
            </div>
          </div>
          <div className="w-px h-12 bg-[var(--color-mystic)] hidden md:block"></div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold font-mono text-[var(--color-oceanic)]">
              3,400+
            </div>
            <div className="text-sm text-[var(--color-nocturnal)] mt-1">
              Active Nodes
            </div>
          </div>
        </div>

        {/* Dashboard mockup */}
        <div className="reveal-scale max-w-5xl mx-auto relative">
          {/* Glow behind */}
          <div className="absolute -inset-4 bg-gradient-to-r from-[var(--color-saffron)]/20 via-[var(--color-forsythia)]/10 to-[var(--color-saffron)]/20 rounded-3xl blur-2xl animate-pulse-glow"></div>

          <div className="relative rounded-2xl glass shadow-2xl p-1.5">
            <div className="rounded-xl bg-[var(--color-oceanic)] h-[280px] md:h-[480px] w-full flex flex-col relative overflow-hidden ring-1 ring-white/10">
              {/* Browser bar */}
              <div className="h-11 border-b border-white/10 flex items-center px-4 gap-2 bg-[#0d1a21] shrink-0">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#febc2e]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#28c840]"></div>
                </div>
                <div className="mx-auto bg-black/30 rounded-lg px-4 py-1 flex items-center gap-2">
                  <Image
                    src="/assets/search.svg"
                    alt="Search"
                    width={12}
                    height={12}
                    className="opacity-40 invert"
                  />
                  <span className="text-[11px] text-white/40 font-mono">
                    telemetry.armory.ai/dashboard
                  </span>
                </div>
              </div>

              {/* Dashboard content */}
              <div className="flex-1 relative p-4 md:p-6">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:32px_32px]"></div>

                <div className="relative z-10 flex flex-col md:flex-row gap-4 h-full">
                  {/* Main chart area */}
                  <div className="flex-1 glass-dark rounded-xl p-5 flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="text-white/50 font-mono text-xs uppercase tracking-wider mb-1">
                          Node Throughput
                        </div>
                        <div className="text-white text-3xl md:text-4xl font-bold font-mono">
                          1.24M
                          <span className="text-xs text-green-400 ml-2 font-normal">
                            ↑ 12.4%
                          </span>
                        </div>
                      </div>
                      <Image
                        src="/assets/chart-pie.svg"
                        alt="Chart"
                        width={22}
                        height={22}
                        className="invert opacity-50"
                      />
                    </div>
                    <div className="h-20 md:h-28 flex items-end gap-1.5">
                      {[35, 55, 40, 75, 50, 85, 60, 95, 70, 100, 80, 65].map(
                        (h, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-t-sm origin-bottom"
                            style={{
                              height: `${h}%`,
                              background: `linear-gradient(to top, #114C5A, ${h > 70 ? "#FFC801" : "#D9E8E2"})`,
                              animation: `bar-grow 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.05}s both`,
                            }}
                          ></div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Side stats */}
                  <div className="w-full md:w-56 flex flex-row md:flex-col gap-4">
                    <div className="flex-1 glass-dark rounded-xl p-4 flex flex-col justify-center">
                      <div className="text-white/50 font-mono text-xs uppercase tracking-wider mb-2">
                        Latency P99
                      </div>
                      <div className="text-[var(--color-forsythia)] text-2xl md:text-3xl font-bold font-mono">
                        12ms
                      </div>
                      <div className="flex items-center gap-1 mt-2">
                        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-green-400 to-[var(--color-forsythia)] rounded-full"
                            style={{ width: "88%", animation: "counter-grow 1s ease-out 0.5s both" }}
                          ></div>
                        </div>
                      </div>
                      <div className="text-green-400 text-[10px] mt-1.5 font-mono">
                        ↓ 4% vs last week
                      </div>
                    </div>
                    <div className="flex-1 glass-dark rounded-xl p-4 flex flex-col justify-center">
                      <div className="text-white/50 font-mono text-xs uppercase tracking-wider mb-2">
                        Active Nodes
                      </div>
                      <div className="text-white text-2xl md:text-3xl font-bold font-mono">
                        3,492
                      </div>
                      <div className="flex items-center gap-1 mt-2">
                        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-forsythia)] rounded-full"
                            style={{ width: "76%", animation: "counter-grow 1s ease-out 0.7s both" }}
                          ></div>
                        </div>
                      </div>
                      <div className="text-green-400 text-[10px] mt-1.5 font-mono">
                        ↑ 124 provisioned
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
