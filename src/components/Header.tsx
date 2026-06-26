import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--color-mystic)] bg-[var(--color-arctic)]/80 backdrop-blur">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/assets/cube-16-solid.svg"
            alt="Armory Logo"
            width={32}
            height={32}
          />
          <span className="font-mono font-bold text-xl text-[var(--color-oceanic)]">
            ARMORY
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-[var(--color-oceanic)] font-medium">
          <Link
            href="#features"
            className="hover:text-[var(--color-saffron)] transition-colors duration-[150ms] ease-out cursor-pointer"
          >
            Features
          </Link>
          <Link
            href="#pricing"
            className="hover:text-[var(--color-saffron)] transition-colors duration-[150ms] ease-out cursor-pointer"
          >
            Pricing
          </Link>
          <Link
            href="#testimonials"
            className="hover:text-[var(--color-saffron)] transition-colors duration-[150ms] ease-out cursor-pointer"
          >
            Testimonials
          </Link>
          <Link
            href="#faq"
            className="hover:text-[var(--color-saffron)] transition-colors duration-[150ms] ease-out cursor-pointer"
          >
            FAQ
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <button className="text-[var(--color-oceanic)] font-medium hover:text-[var(--color-saffron)] transition-colors duration-[150ms] ease-out hidden md:block cursor-pointer">
            Sign In
          </button>
          <button className="bg-[var(--color-forsythia)] text-[var(--color-oceanic)] px-4 py-2 rounded-md font-bold hover:bg-[var(--color-saffron)] transition-colors duration-[150ms] ease-out hidden md:block cursor-pointer">
            Get Started
          </button>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
