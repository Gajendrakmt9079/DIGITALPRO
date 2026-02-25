"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { ComponentType } from "react";

type BlobProps = { variant?: "hero" | "about" | "cta"; isMobile?: boolean };
const BlobCanvas = dynamic(() => import("@/components/BlobCanvas"), {
  ssr: false,
}) as ComponentType<BlobProps>;

const features = [
  {
    number: "01",
    title: "EXPERTISE",
    desc: "Our team consists of professionals with years of experience in digital marketing and complex brand strategy.",
  },
  {
    number: "02",
    title: "RANGE OF SERVICES",
    desc: "A comprehensive suite from SEO to paid ads, social media management to content creation.",
  },
  {
    number: "03",
    title: "EFFECTIVENESS",
    desc: "Goal-oriented analytics, optimizing every campaign to achieve maximum results for your business growth.",
  },
  {
    number: "04",
    title: "COMMUNITY",
    desc: "Join a growing network of successful brands trusting our expertise across 15+ industries.",
  },
];

const stats = [
  { value: "45+", label: "Projects" },
  { value: "98%", label: "Retention" },
  { value: "12×", label: "Avg. ROAS" },
  { value: "15+", label: "Industries" },
];

export default function AboutPageContent() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  /**
   * mounted guard:
   * BlobCanvas uses Three.js / React Three Fiber which creates Canvas DOM nodes
   * _after_ React hydration. Rendering it during SSR (or before mount) causes
   * "removeChild" errors because the server HTML and client reconciliation
   * disagree about which nodes exist. We simply wait for first client paint.
   */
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
    if (!mounted) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Hero title lines
      const lines = heroRef.current?.querySelectorAll(".hero-line");
      if (lines && lines.length > 0) {
        gsap.fromTo(
          lines,
          { y: 100, opacity: 0, skewY: 3 },
          {
            y: 0,
            opacity: 1,
            skewY: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "power4.out",
            delay: 0.3,
          },
        );
      }

      // Stats
      const statItems = statsRef.current?.querySelectorAll(".stat-item");
      if (statItems && statItems.length > 0) {
        gsap.fromTo(
          statItems,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: statsRef.current, start: "top 80%" },
          },
        );
      }

      // Feature cards
      const featureItems =
        featuresRef.current?.querySelectorAll(".feature-item");
      if (featureItems && featureItems.length > 0) {
        gsap.fromTo(
          featureItems,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: { trigger: featuresRef.current, start: "top 75%" },
          },
        );
      }
    }, pageRef);

    return () => {
      try {
        ctx.revert();
      } catch (_) {
        // Ignore cleanup errors that can occur during fast navigation
      }
    };
  }, [mounted]);

  return (
    <div ref={pageRef}>
      {/* Hero */}
      <section
        className="relative min-h-screen flex items-end pb-24 overflow-hidden pt-32"
        style={{
          background:
            "linear-gradient(160deg, #050507 0%, #0d0510 50%, #0B0B0F 100%)",
        }}
      >
        <div
          className="absolute top-1/3 right-0 w-[600px] h-[600px] rounded-full blur-3xl opacity-10 pointer-events-none"
          style={{
            background: "radial-gradient(circle, #7C3AED, transparent)",
          }}
        />
        {/* Blob — hidden on small mobile (below sm), reduced on tablet */}
        <div
          className="absolute top-0 right-0 hidden sm:block pointer-events-none"
          style={{
            width: isMobile ? "60vw" : "50vw",
            height: "100vh",
            opacity: isMobile ? 0.3 : 0.6,
          }}
        >
          {mounted && <BlobCanvas variant="about" isMobile={isMobile} />}
        </div>

        <div className="relative z-10 container-responsive w-full">
          <p className="text-white/30 text-xs uppercase tracking-[0.4em] mb-8">
            About us
          </p>
          <div ref={heroRef}>
            <div className="hero-line overflow-hidden">
              <h1
                className="section-title text-white leading-none"
                style={{ fontSize: "clamp(2.5rem, 10vw, 8.125rem)" }}
              >
                WHO
              </h1>
            </div>
            <div className="hero-line overflow-hidden">
              <h1
                className="section-title text-white leading-none"
                style={{ fontSize: "clamp(2.5rem, 10vw, 8.125rem)" }}
              >
                WE
              </h1>
            </div>
            <div className="hero-line overflow-hidden">
              <h1
                className="section-title gradient-text-animate leading-none"
                style={{ fontSize: "clamp(2.5rem, 10vw, 8.125rem)" }}
              >
                ARE
              </h1>
            </div>
          </div>
          <p className="text-white/40 text-sm max-w-md mt-8 leading-relaxed">
            DigitalPro is a premium digital marketing agency founded on the
            belief that every brand has a unique story worth telling
            exceptionally well.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24" style={{ background: "#0B0B0F" }}>
        <div className="container-responsive">
          <div
            ref={statsRef}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
          >
            {stats.map((s, i) => (
              <div key={i} className="stat-item text-center">
                <div
                  className="gradient-text font-bold leading-none mb-2"
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: "clamp(40px, 5vw, 72px)",
                  }}
                >
                  {s.value}
                </div>
                <div className="text-white/30 text-xs uppercase tracking-[0.3em]">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section
        className="py-32 relative overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #0B0B0F 0%, #050507 100%)",
        }}
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-600/20 to-transparent" />
        <div className="container-responsive">
          <p className="text-white/30 text-xs uppercase tracking-[0.4em] mb-16">
            What sets us apart
          </p>
          <div
            ref={featuresRef}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-8"
          >
            {features.map((f, i) => (
              <div
                key={i}
                className="feature-item glass-card rounded-2xl p-6 md:p-8 cursor-none"
              >
                <div
                  className="text-white/10 font-bold text-5xl mb-4 leading-none"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  {f.number}
                </div>
                <h3
                  className="text-white font-bold text-xs uppercase tracking-[0.2em] mb-3"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  {f.title}
                </h3>
                <div
                  className="w-8 h-px mb-4"
                  style={{
                    background: "linear-gradient(90deg, #7C3AED, #EC4899)",
                  }}
                />
                <p className="text-white/40 text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
