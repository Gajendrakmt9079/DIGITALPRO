"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import dynamic from "next/dynamic";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Link from "next/link";

type BlobCanvasProps = {
  variant?: "hero" | "about" | "cta";
  isMobile?: boolean;
};

const BlobCanvas = dynamic(() => import("./BlobCanvas"), {
  ssr: false,
}) as ComponentType<BlobCanvasProps>;

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    setMounted(true);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(max-width: 767px)", () => {
      // Mobile: smaller distance, no skew
      const lines = headingRef.current?.querySelectorAll(".hero-line");
      if (lines && lines.length > 0) {
        gsap.fromTo(
          lines,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            delay: 0.3,
          },
        );
      }
      gsap.fromTo(
        statsRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.9 },
      );
      gsap.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 1.1 },
      );
    });

    mm.add("(min-width: 768px)", () => {
      // Desktop: full effect
      const lines = headingRef.current?.querySelectorAll(".hero-line");
      if (lines && lines.length > 0) {
        gsap.fromTo(
          lines,
          { y: 120, opacity: 0, skewY: 3 },
          {
            y: 0,
            opacity: 1,
            skewY: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "power4.out",
            delay: 0.8,
          },
        );
      }
      gsap.fromTo(
        subRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 1.5 },
      );
      gsap.fromTo(
        statsRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 1.7 },
      );
      gsap.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 1.9 },
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #0B0B0F 0%, #0d0510 50%, #050507 100%)",
      }}
    >
      {/* Glow spots */}
      <div
        className="absolute top-1/4 left-1/4 w-48 h-48 md:w-96 md:h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #7C3AED, transparent)" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-32 h-32 md:w-64 md:h-64 rounded-full blur-3xl opacity-8 pointer-events-none"
        style={{ background: "radial-gradient(circle, #EC4899, transparent)" }}
      />

      {/* 3D Blob — hidden on small mobile, visible from sm+ */}
      {mounted && (
        <div
          className={`absolute top-0 right-0 pointer-events-none z-0 transition-opacity duration-700
          ${isMobile ? "w-full h-full opacity-20" : "w-[45vw] h-[90vh] opacity-100"}`}
        >
          <BlobCanvas variant="hero" isMobile={isMobile} />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 w-full container-responsive pt-28 pb-20 md:pt-32 md:pb-24">
        {/* Heading */}
        <div ref={headingRef} className="overflow-hidden mb-6 md:mb-8">
          {["EFFICIENT", "MARKETING", "SOLUTIONS"].map((word, i) => (
            <div key={word} className="hero-line overflow-hidden">
              <h1
                className={`section-title leading-none ${i === 2 ? "gradient-text-animate" : "text-white"}`}
                style={{
                  fontSize: "clamp(2.5rem, 10vw, 8.125rem)",
                  letterSpacing: "-0.03em",
                }}
              >
                {word}
              </h1>
            </div>
          ))}
        </div>

        {/* Bottom row — stacks on mobile */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-6 sm:gap-0 sm:justify-between max-w-5xl">
          <div ref={statsRef} className="flex items-center gap-4 sm:gap-6">
            <div>
              <div
                className="gradient-text font-display font-black text-3xl md:text-4xl"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                45
              </div>
              <div className="text-white/40 text-[10px] md:text-xs uppercase tracking-widest mt-1">
                Successful
                <br />
                Projects
              </div>
            </div>
            <div className="w-px h-10 md:h-12 bg-white/10" />
            <div className="max-w-[180px] md:max-w-[200px]">
              <p className="text-white/50 text-[11px] md:text-xs leading-relaxed">
                We help brands find their way in the digital world and make
                their presence more efficient.
              </p>
            </div>
          </div>

          <div ref={ctaRef} className="flex gap-4">
            <Link
              href="/contact"
              className="btn-outline group"
              style={{ cursor: "none" }}
            >
              <span className="flex items-center gap-2">
                Contact us
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>

        {/* Scroll indicator — hidden on mobile */}
        <div
          ref={subRef}
          className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 opacity-40"
        >
          <div className="w-px h-12 bg-white/40 animate-pulse" />
          <span className="text-white/40 text-[10px] uppercase tracking-[0.3em]">
            Scroll
          </span>
        </div>
      </div>
    </section>
  );
}
