"use client";
import { useRef, useEffect } from "react";
import Image from "next/image";

const PRICING_DATA = {
  tiers: [
    {
      id: "starter",
      name: "Starter",
      baseUSD: 49,
      features: [
        "5 automation pipelines",
        "1,000 node executions/mo",
        "Community support",
        "Basic analytics dashboard",
      ],
    },
    {
      id: "pro",
      name: "Professional",
      baseUSD: 99,
      features: [
        "Unlimited pipelines",
        "50,000 node executions/mo",
        "Priority 24/7 support",
        "Advanced telemetry suite",
      ],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      baseUSD: 249,
      features: [
        "Unlimited everything",
        "Multi-cloud burst scaling",
        "Dedicated account manager",
        "Custom SLA & compliance",
      ],
    },
  ],
  exchangeRates: {
    USD: 1.0,
    EUR: 0.92,
    INR: 83.5,
  },
  regionalTariffs: {
    USD: 1.0,
    EUR: 1.05,
    INR: 1.1,
  },
  annualDiscount: 0.8,
};

const SYMBOLS = {
  USD: "$",
  EUR: "€",
  INR: "₹",
};

export default function PricingMatrix() {
  const priceRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const currencyRef = useRef<HTMLSelectElement>(null);
  const billingRef = useRef<HTMLInputElement>(null);

  const updatePrices = () => {
    if (!currencyRef.current || !billingRef.current) return;

    const currency = currencyRef.current.value as keyof typeof PRICING_DATA.exchangeRates;
    const isAnnual = billingRef.current.checked;

    const rate = PRICING_DATA.exchangeRates[currency];
    const tariff = PRICING_DATA.regionalTariffs[currency];
    const symbol = SYMBOLS[currency];

    PRICING_DATA.tiers.forEach((tier, index) => {
      const node = priceRefs.current[index];
      if (node) {
        let finalPrice = tier.baseUSD * rate * tariff;
        if (isAnnual) {
          finalPrice = finalPrice * PRICING_DATA.annualDiscount;
        }

        const formattedPrice =
          currency === "INR"
            ? Math.round(finalPrice).toLocaleString("en-IN")
            : finalPrice.toFixed(0);

        node.textContent = `${symbol}${formattedPrice}`;
      }
    });
  };

  useEffect(() => {
    updatePrices();
  }, []);

  return (
    <section
      id="pricing"
      className="py-24 md:py-32 bg-[var(--color-arctic)] relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-forsythia)] opacity-[0.04] rounded-full blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[var(--color-saffron)] opacity-[0.04] rounded-full blur-[80px]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-mystic)] glass text-[var(--color-nocturnal)] text-sm font-semibold mb-6">
            <Image src="/assets/chart-pie.svg" alt="Pricing" width={16} height={16} className="opacity-60" />
            Simple Pricing
          </div>
          <h2 className="reveal reveal-delay-1 text-4xl md:text-6xl font-bold font-mono text-[var(--color-oceanic)] mb-6 tracking-tight">
            Predictable Pricing
          </h2>
          <p className="reveal reveal-delay-2 text-xl text-[var(--color-nocturnal)] max-w-2xl mx-auto">
            Scale your AI operations globally without unpredictable API costs.
          </p>
        </div>

        {/* Controls */}
        <div className="reveal reveal-delay-3 flex flex-col sm:flex-row items-center justify-center gap-6 mb-16 glass p-5 rounded-2xl shadow-lg max-w-fit mx-auto">
          <div className="flex items-center gap-3">
            <span className="text-[var(--color-oceanic)] font-medium text-sm">
              Monthly
            </span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                ref={billingRef}
                onChange={updatePrices}
                defaultChecked
              />
              <div className="w-14 h-7 bg-[var(--color-mystic)] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-[var(--color-oceanic)] after:rounded-full after:h-6 after:w-6 after:transition-all after:duration-[200ms] after:ease-out peer-checked:bg-[var(--color-saffron)]"></div>
            </label>
            <span className="text-[var(--color-oceanic)] font-medium text-sm">
              Annual{" "}
              <span className="text-[10px] font-bold text-[var(--color-forsythia)] ml-1 bg-[var(--color-oceanic)] px-2 py-0.5 rounded-full">
                SAVE 20%
              </span>
            </span>
          </div>

          <div className="w-px h-8 bg-[var(--color-mystic)] hidden sm:block"></div>

          <div className="relative">
            <select
              ref={currencyRef}
              onChange={updatePrices}
              className="appearance-none bg-[var(--color-arctic)] border border-[var(--color-mystic)] text-[var(--color-oceanic)] text-sm rounded-lg focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] block w-full p-2.5 pr-8 font-mono font-bold cursor-pointer outline-none transition-colors duration-[150ms] ease-out"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="INR">INR (₹)</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
              <Image
                src="/assets/chevron-down.svg"
                alt="Dropdown"
                width={16}
                height={16}
                className="opacity-60"
              />
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto items-stretch">
          {PRICING_DATA.tiers.map((tier, index) => (
            <div
              key={tier.id}
              className={`reveal ${index === 0 ? "reveal-delay-1" : index === 1 ? "reveal-delay-2" : "reveal-delay-3"} relative rounded-3xl p-8 flex flex-col transition-all duration-[200ms] ease-out hover:-translate-y-1 ${
                index === 1
                  ? "bg-[var(--color-oceanic)] text-white shadow-2xl shadow-[var(--color-oceanic)]/30 scale-[1.03] z-10"
                  : "bg-white border border-[var(--color-mystic)] shadow-sm hover:shadow-lg gradient-border"
              }`}
            >
              {/* Popular badge */}
              {index === 1 && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-forsythia)] text-[var(--color-oceanic)] text-xs font-bold font-mono px-4 py-1.5 rounded-full shadow-lg">
                  MOST POPULAR
                </div>
              )}

              <h3
                className={`text-2xl font-bold font-mono mb-2 ${
                  index === 1 ? "text-white" : "text-[var(--color-oceanic)]"
                }`}
              >
                {tier.name}
              </h3>
              <p
                className={`mb-6 text-sm ${
                  index === 1
                    ? "text-white/60"
                    : "text-[var(--color-nocturnal)]"
                }`}
              >
                Perfect for {tier.name.toLowerCase()} operations.
              </p>

              <div className="mb-6 flex items-baseline gap-2">
                <span
                  ref={(el) => {
                    priceRefs.current[index] = el;
                  }}
                  className={`text-5xl font-extrabold font-mono tracking-tight ${
                    index === 1
                      ? "text-[var(--color-forsythia)]"
                      : "text-[var(--color-oceanic)]"
                  }`}
                >
                  $0
                </span>
                <span
                  className={`font-medium ${
                    index === 1
                      ? "text-white/50"
                      : "text-[var(--color-nocturnal)]"
                  }`}
                >
                  /mo
                </span>
              </div>

              <div
                className={`h-px w-full mb-6 ${
                  index === 1 ? "bg-white/10" : "bg-[var(--color-mystic)]"
                }`}
              ></div>

              <ul className="space-y-4 mb-8 flex-1">
                {tier.features.map((feature, fi) => (
                  <li key={fi} className="flex items-start gap-3">
                    <Image
                      src="/assets/arrow-trending-up.svg"
                      alt="Check"
                      width={18}
                      height={18}
                      className={`shrink-0 mt-0.5 ${
                        index === 1 ? "invert" : ""
                      }`}
                    />
                    <span
                      className={`text-sm font-medium ${
                        index === 1
                          ? "text-white/80"
                          : "text-[var(--color-oceanic)]"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-xl font-bold transition-all duration-[150ms] ease-out hover:-translate-y-0.5 ${
                  index === 1
                    ? "bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-forsythia)] text-[var(--color-oceanic)] shadow-lg shadow-[var(--color-saffron)]/30 hover:shadow-xl hover:shadow-[var(--color-saffron)]/40"
                    : "bg-[var(--color-arctic)] text-[var(--color-oceanic)] border border-[var(--color-mystic)] hover:bg-[var(--color-mystic)] hover:border-[var(--color-nocturnal)]/20"
                }`}
              >
                {index === 2 ? "Contact Sales" : `Get ${tier.name}`}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
