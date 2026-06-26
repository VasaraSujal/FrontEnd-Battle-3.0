"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-[var(--color-oceanic)] shadow-lg shadow-[var(--color-oceanic)]/30 flex items-center justify-center hover:bg-[var(--color-nocturnal)] transition-all duration-[200ms] ease-out group ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-4 opacity-0 pointer-events-none"
      }`}
      aria-label="Scroll to top"
    >
      <Image
        src="/assets/chevron-up.svg"
        alt="Scroll to top"
        width={20}
        height={20}
        className="invert group-hover:-translate-y-0.5 transition-transform duration-[150ms] ease-out cursor-pointer"
      />
    </button>
  );
}
