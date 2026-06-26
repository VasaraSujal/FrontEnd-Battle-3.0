"use client";
import { useState } from "react";
import Image from "next/image";

const FAQ_ITEMS = [
  {
    question: "How does the multi-dimensional pricing engine work?",
    answer:
      "Our pricing dynamically computes final values using a configuration matrix that factors in the base tier rate, regional exchange rates, a flat 20% annual discount multiplier, and regional tariff variables — all calculated in real-time without hardcoded values.",
  },
  {
    question: "Can Armory handle multi-cloud deployments?",
    answer:
      "Yes. Armory natively supports burst capacity across AWS, GCP, and Azure. Our Cloud Scale architecture seamlessly provisions nodes across environments based on real-time demand signals.",
  },
  {
    question: "What security certifications does Armory hold?",
    answer:
      "Armory is SOC 2 Type II certified, GDPR compliant, and holds ISO 27001 certification. Enterprise-grade security is embedded into every data pipeline node by default.",
  },
  {
    question: "How fast is the initial pipeline deployment?",
    answer:
      "Most teams deploy their first production pipeline within 15 minutes. Our edge-optimized architecture ensures sub-millisecond response times globally with P99 latency consistently under 15ms.",
  },
  {
    question: "Is there a free tier available?",
    answer:
      "Yes, our Starter plan includes generous free usage for development and testing. You can upgrade seamlessly to Professional or Enterprise as your workloads scale.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="py-24 md:py-32 bg-[var(--color-arctic)] relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-mystic)] glass text-[var(--color-nocturnal)] text-sm font-semibold mb-6">
            <Image src="/assets/search.svg" alt="FAQ" width={14} height={14} className="opacity-60" />
            Got Questions?
          </div>
          <h2 className="reveal reveal-delay-1 text-4xl md:text-6xl font-bold font-mono text-[var(--color-oceanic)] mb-6">
            Frequently Asked Questions
          </h2>
          <p className="reveal reveal-delay-2 text-xl text-[var(--color-nocturnal)] max-w-2xl mx-auto">
            Everything you need to know about Armory.
          </p>
        </div>

        <div className="reveal max-w-3xl mx-auto flex flex-col gap-4">
          {FAQ_ITEMS.map((item, index) => (
            <div
              key={index}
              className={`border rounded-2xl overflow-hidden transition-colors duration-[300ms] ease-in-out ${
                openIndex === index
                  ? "border-[var(--color-nocturnal)]/20 bg-white shadow-md"
                  : "border-[var(--color-mystic)] bg-white/50"
              }`}
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? -1 : index)
                }
                className="w-full flex items-center justify-between p-6 text-left group"
              >
                <span className="font-bold text-[var(--color-oceanic)] text-lg pr-4">
                  {item.question}
                </span>
                <Image
                  src={
                    openIndex === index
                      ? "/assets/chevron-up-solid.svg"
                      : "/assets/chevron-up.svg"
                  }
                  alt="Toggle"
                  width={20}
                  height={20}
                  className={`shrink-0 transition-transform duration-[200ms] ease-out ${
                    openIndex === index ? "" : "rotate-180"
                  }`}
                />
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-[350ms] ease-in-out ${
                  openIndex === index
                    ? "grid-rows-[1fr]"
                    : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 text-[var(--color-nocturnal)] leading-relaxed">
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
