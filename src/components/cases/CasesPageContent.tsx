"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Link from "next/link";

const cases = [
  {
    id: "01",
    logo: "EC",
    name: "EcoLine",
    industry: "Sustainability Brand",
    color: "#7C3AED",
    metrics: [
      {
        label: "Traffic growth",
        before: "2.1K",
        after: "18.5K",
        change: "+780%",
      },
      {
        label: "Conversion rate",
        before: "0.8%",
        after: "4.2%",
        change: "+425%",
      },
      { label: "Revenue", before: "$12K", after: "$89K", change: "+641%" },
    ],
    desc: "Complete digital transformation for eco-friendly product brand. Tripled organic reach through content strategy and targeted social campaigns.",
  },
  {
    id: "02",
    logo: "NX",
    name: "NexTech Solutions",
    industry: "B2B SaaS",
    color: "#EC4899",
    metrics: [
      {
        label: "Lead generation",
        before: "45/mo",
        after: "312/mo",
        change: "+593%",
      },
      {
        label: "Google Ads ROAS",
        before: "1.8×",
        after: "6.4×",
        change: "+255%",
      },
      {
        label: "Brand awareness",
        before: "12%",
        after: "67%",
        change: "+458%",
      },
    ],
    desc: "Rebuilt Google Ads strategy and LinkedIn presence for enterprise software company, resulting in record Q3 pipeline.",
  },
  {
    id: "03",
    logo: "LX",
    name: "Luxe Aesthetics",
    industry: "Premium Beauty",
    color: "#9333EA",
    metrics: [
      {
        label: "Instagram followers",
        before: "8.2K",
        after: "142K",
        change: "+1631%",
      },
      {
        label: "Online sales",
        before: "$8.5K",
        after: "$94K",
        change: "+1006%",
      },
      {
        label: "Engagement rate",
        before: "1.1%",
        after: "8.7%",
        change: "+690%",
      },
    ],
    desc: "Influencer-led campaign paired with precision retargeting drove viral moments and sustainable community growth.",
  },
  {
    id: "04",
    logo: "FT",
    name: "FinTrack Pro",
    industry: "Fintech Startup",
    color: "#7C3AED",
    metrics: [
      {
        label: "App downloads",
        before: "1.2K",
        after: "48K",
        change: "+3900%",
      },
      { label: "CPA reduction", before: "$48", after: "$11", change: "-77%" },
      { label: "User retention", before: "22%", after: "71%", change: "+223%" },
    ],
    desc: "Full-funnel digital strategy from zero to 48K downloads in 90 days through viral content and targeted app campaigns.",
  },
];

export default function CasesPageContent() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const lines = heroRef.current?.querySelectorAll(".hero-line");
      if (lines) {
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

      const cards = cardsRef.current?.querySelectorAll(".case-card-full");
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: { trigger: cardsRef.current, start: "top 75%" },
          },
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef}>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg, #050507 0%, #0d0510 60%, #0B0B0F 100%)",
        }}
      >
        <div
          className="absolute bottom-0 right-1/3 w-96 h-96 rounded-full blur-3xl opacity-8 pointer-events-none"
          style={{
            background: "radial-gradient(circle, #EC4899, transparent)",
          }}
        />
        <div className="container-responsive">
          <p className="text-white/30 text-xs uppercase tracking-[0.4em] mb-8">
            Results that speak
          </p>
          <div ref={heroRef}>
            <div className="hero-line overflow-hidden">
              <h1
                className="section-title text-white leading-none"
                style={{ fontSize: "clamp(2.5rem, 10vw, 8.125rem)" }}
              >
                CASE
              </h1>
            </div>
            <div className="hero-line overflow-hidden">
              <h1
                className="section-title gradient-text-animate leading-none"
                style={{ fontSize: "clamp(2.5rem, 10vw, 8.125rem)" }}
              >
                STUDIES
              </h1>
            </div>
          </div>
          <p className="text-white/40 text-sm max-w-md mt-8 leading-relaxed">
            Real numbers. Real transformations. See how we&apos;ve helped brands
            achieve extraordinary growth.
          </p>
        </div>
      </section>

      {/* Cases grid */}
      <section className="py-24 relative" style={{ background: "#0B0B0F" }}>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-600/20 to-transparent" />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div
            ref={cardsRef}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8"
          >
            {cases.map((c, i) => (
              <div
                key={i}
                className="case-card-full group cursor-none rounded-2xl p-6 md:p-8 relative overflow-hidden transition-all duration-500"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{
                    background: `radial-gradient(circle at 30% 0%, ${c.color}12, transparent 60%)`,
                  }}
                />
                <div
                  className="text-white/10 font-bold text-5xl absolute top-4 right-6 pointer-events-none"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  {c.id}
                </div>

                <div className="flex items-center gap-4 mb-6 relative">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm text-white"
                    style={{
                      background: `linear-gradient(135deg, ${c.color}, rgba(236, 72, 153, 0.6))`,
                      fontFamily: "Outfit, sans-serif",
                    }}
                  >
                    {c.logo}
                  </div>
                  <div>
                    <div
                      className="font-bold text-white text-sm"
                      style={{ fontFamily: "Outfit, sans-serif" }}
                    >
                      {c.name}
                    </div>
                    <div className="text-white/30 text-xs">{c.industry}</div>
                  </div>
                </div>

                <p className="text-white/40 text-sm leading-relaxed mb-8 relative">
                  {c.desc}
                </p>

                <div className="space-y-4 relative">
                  <div className="text-white/20 text-[10px] uppercase tracking-[0.3em] mb-3">
                    Before → After
                  </div>
                  {c.metrics.map((m, j) => (
                    <div key={j} className="flex items-center justify-between">
                      <span className="text-white/40 text-xs">{m.label}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-white/25 text-xs line-through">
                          {m.before}
                        </span>
                        <span className="text-white/80 text-xs font-semibold">
                          {m.after}
                        </span>
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                          style={{
                            color: "#4ade80",
                            background: "rgba(74, 222, 128, 0.1)",
                            border: "1px solid rgba(74, 222, 128, 0.2)",
                          }}
                        >
                          {m.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-white/30 text-sm mb-6">
              Want results like these?
            </p>
            <Link
              href="/contact"
              className="btn-outline"
              style={{ cursor: "none" }}
            >
              <span>Start Your Project</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
