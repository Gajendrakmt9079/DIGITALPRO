"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function CTASectionMini() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const lines = titleRef.current?.querySelectorAll(".cta-line");
      if (lines) {
        gsap.fromTo(
          lines,
          { y: 80, opacity: 0, skewY: 2 },
          {
            y: 0,
            opacity: 1,
            skewY: 0,
            duration: 1.2,
            stagger: 0.2,
            ease: "power4.out",
            scrollTrigger: { trigger: titleRef.current, start: "top 75%" },
          },
        );
      }
      gsap.fromTo(
        btnRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: btnRef.current, start: "top 85%" },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-40 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #050507 0%, #0e080f 50%, #050507 100%)",
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-600/20 to-transparent" />
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #7C3AED, transparent 60%)",
        }}
      />

      <div className="relative z-10 container-responsive text-center">
        <p className="text-white/30 text-xs uppercase tracking-[0.4em] mb-8 md:mb-10">
          Let&apos;s work together
        </p>

        <div ref={titleRef} className="mb-10">
          <div className="cta-line overflow-hidden">
            <h2
              className="section-title text-white leading-none"
              style={{ fontSize: "clamp(2.5rem, 10vw, 8.75rem)" }}
            >
              LET&apos;S BEGIN
            </h2>
          </div>
          <div className="cta-line overflow-hidden">
            <h2
              className="section-title gradient-text-animate leading-none"
              style={{ fontSize: "clamp(2.5rem, 10vw, 8.75rem)" }}
            >
              COOPERATION
            </h2>
          </div>
        </div>

        <p className="text-white/40 text-sm max-w-md mx-auto leading-relaxed mb-12">
          Contact us for consultation and service details. Our team is ready to
          craft your digital transformation strategy.
        </p>

        <div
          ref={btnRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/contact"
            className="btn-outline group"
            style={{ cursor: "none" }}
          >
            <span className="flex items-center gap-3">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              Contact Us
            </span>
          </Link>
          <Link
            href="/services"
            className="text-white/30 text-xs uppercase tracking-wider hover:text-white transition-colors flex items-center gap-2 group cursor-none"
          >
            View Services
            <svg
              className="w-3 h-3 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
