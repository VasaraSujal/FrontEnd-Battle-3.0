"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function LoaderOrchestrator() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Start fade out at 150ms
    const timer1 = setTimeout(() => {
      setFadeOut(true);
    }, 150);

    // Fully remove at 450ms (well within the 500ms budget)
    const timer2 = setTimeout(() => {
      setVisible(false);
    }, 450);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[var(--color-oceanic)] flex items-center justify-center transition-opacity duration-300 ease-in-out pointer-events-none ${fadeOut ? "opacity-0" : "opacity-100"}`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-4">
        <Image
          src="/assets/cube-16-solid.svg"
          alt=""
          width={48}
          height={48}
          priority
          className="animate-spin invert brightness-0"
          style={{ animationDuration: "2s" }}
        />
        <div className="text-[var(--color-saffron)] font-mono font-bold tracking-widest text-sm">
          INITIALIZING
        </div>
      </div>
    </div>
  );
}
