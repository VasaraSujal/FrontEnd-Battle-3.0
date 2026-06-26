import Image from "next/image";

export default function CTASection() {
  return (
    <section className="py-24 md:py-32 bg-[var(--color-oceanic)] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:48px_48px]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-saffron)] opacity-[0.06] rounded-full blur-[120px]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="reveal max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold font-mono text-white mb-8 tracking-tight leading-tight">
            Ready to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-forsythia)] animate-gradient">
              accelerate
            </span>
            ?
          </h2>
          <p className="reveal reveal-delay-1 text-xl text-[var(--color-mystic)] mb-12 max-w-2xl mx-auto">
            Join 3,400+ nodes already running on Armory. Deploy your first
            pipeline in under 15 minutes.
          </p>

          <div className="reveal reveal-delay-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-forsythia)] text-[var(--color-oceanic)] px-10 py-5 rounded-xl font-bold shadow-lg shadow-[var(--color-saffron)]/20 hover:shadow-xl hover:shadow-[var(--color-saffron)]/30 hover:-translate-y-0.5 transition-all duration-[150ms] ease-out flex items-center justify-center gap-3 group text-lg cursor-pointer">
              Start Building Free
              <Image
                src="/assets/arrow-path.svg"
                alt="Arrow"
                width={22}
                height={22}
                className="group-hover:rotate-180 transition-transform duration-[200ms] ease-out cursor-pointer"
              />
            </button>
            <button className="w-full sm:w-auto glass-dark text-white px-10 py-5 rounded-xl font-bold hover:bg-white/10 transition-all duration-[150ms] ease-out flex items-center justify-center gap-3 text-lg cursor-pointer">
              <Image
                src="/assets/link-solid.svg"
                alt="Contact"
                width={20}
                height={20}
                className="invert"
              />
              Talk to Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
