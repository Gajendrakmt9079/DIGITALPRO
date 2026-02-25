"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

export default function Preloader() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const loader = loaderRef.current;
    if (!loader) return;

    const tl = gsap.timeline();
    tl.fromTo(
      textRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
    )
      .to(barRef.current, {
        scaleX: 1,
        duration: 1.2,
        ease: "power2.inOut",
        transformOrigin: "left center",
      })
      .to(
        textRef.current,
        { opacity: 0, y: -20, duration: 0.4, ease: "power3.in" },
        "-=0.2",
      )
      .to(loader, {
        yPercent: -100,
        duration: 0.8,
        ease: "power4.inOut",
        onComplete: () => setDone(true),
      });
  }, []);

  if (done) return null;

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[500] flex flex-col items-center justify-center"
      style={{ background: "#050507" }}
    >
      <div ref={textRef} className="text-center mb-8">
        <span
          className="font-bold text-2xl tracking-[0.4em] uppercase text-white/80"
          style={{ fontFamily: "Outfit, sans-serif" }}
        >
          DIGITAL<span className="gradient-text">PRO</span>
        </span>
        <p className="text-white/30 text-xs tracking-[0.3em] mt-2 uppercase">
          Loading experience
        </p>
      </div>
      <div className="w-48 h-px bg-white/10 overflow-hidden rounded-full">
        <div
          ref={barRef}
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, #7C3AED, #EC4899)",
            transform: "scaleX(0)",
            transformOrigin: "left center",
          }}
        />
      </div>
    </div>
  );
}
