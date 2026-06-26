"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      {/* Hamburger button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex flex-col gap-1.5 p-2"
        aria-label="Open menu"
      >
        <span className="block w-6 h-0.5 bg-[var(--color-oceanic)]"></span>
        <span className="block w-6 h-0.5 bg-[var(--color-oceanic)]"></span>
        <span className="block w-4 h-0.5 bg-[var(--color-oceanic)]"></span>
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-sm transition-opacity duration-[200ms] ease-out"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Slide-out panel */}
      <div
        className={`fixed top-0 right-0 z-[95] h-full w-72 bg-[var(--color-arctic)] border-l border-[var(--color-mystic)] shadow-2xl transition-transform duration-[350ms] ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-[var(--color-mystic)]">
          <span className="font-mono font-bold text-lg text-[var(--color-oceanic)]">
            Menu
          </span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-lg hover:bg-[var(--color-mystic)] transition-colors duration-[150ms] ease-out cursor-pointer"
            aria-label="Close menu"
          >
            <Image
              src="/assets/x-mark.svg"
              alt="Close"
              width={24}
              height={24}
            />
          </button>
        </div>

        <nav className="flex flex-col p-5 gap-1">
          <Link
            href="#features"
            onClick={() => setIsOpen(false)}
            className="px-4 py-3 rounded-lg text-[var(--color-oceanic)] font-medium hover:bg-[var(--color-mystic)] transition-colors duration-[150ms] ease-out cursor-pointer"
          >
            Features
          </Link>
          <Link
            href="#pricing"
            onClick={() => setIsOpen(false)}
            className="px-4 py-3 rounded-lg text-[var(--color-oceanic)] font-medium hover:bg-[var(--color-mystic)] transition-colors duration-[150ms] ease-out cursor-pointer"
          >
            Pricing
          </Link>
          <Link
            href="#testimonials"
            onClick={() => setIsOpen(false)}
            className="px-4 py-3 rounded-lg text-[var(--color-oceanic)] font-medium hover:bg-[var(--color-mystic)] transition-colors duration-[150ms] ease-out cursor-pointer"
          >
            Testimonials
          </Link>
          <Link
            href="#blog"
            onClick={() => setIsOpen(false)}
            className="px-4 py-3 rounded-lg text-[var(--color-oceanic)] font-medium hover:bg-[var(--color-mystic)] transition-colors duration-[150ms] ease-out cursor-pointer"
          >
            Blog
          </Link>
          <Link
            href="#faq"
            onClick={() => setIsOpen(false)}
            className="px-4 py-3 rounded-lg text-[var(--color-oceanic)] font-medium hover:bg-[var(--color-mystic)] transition-colors duration-[150ms] ease-out cursor-pointer"
          >
            FAQ
          </Link>
        </nav>

        <div className="p-5 mt-auto">
          <button className="w-full bg-[var(--color-forsythia)] text-[var(--color-oceanic)] py-3 rounded-lg font-bold hover:bg-[var(--color-saffron)] transition-colors duration-[150ms] ease-out cursor-pointer">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
