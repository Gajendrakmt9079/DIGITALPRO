"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger } from "@/lib/gsap";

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
];

export default function CasesSection({
  preview = false,
}: {
  preview?: boolean;
}) {
  const displayedCases = preview ? cases.slice(0, 2) : cases;
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  // Vertical (mobile) card refs
  const verticalCardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    // Title: shared across all sizes
    mm.add("all", () => {
      gsap.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: titleRef.current, start: "top 85%" },
        },
      );
    });

    // ── Mobile / Tablet (< 1024px): vertical stacked, simple fade-up ──
    mm.add("(max-width: 1023px)", () => {
      const cards =
        verticalCardsRef.current?.querySelectorAll(".case-card-vert");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: verticalCardsRef.current,
              start: "top 80%",
            },
          },
        );
      }
    });

    // ── Desktop (≥ 1024px): horizontal pinned scroll ──
    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const cards = track?.querySelectorAll(".case-card");
      if (track && cards && cards.length > 0) {
        const totalWidth =
          (cards[0] as HTMLElement).offsetWidth * cards.length +
          24 * (cards.length - 1);
        const scrollDistance =
          totalWidth - (containerRef.current?.offsetWidth || 0) + 48;

        gsap.to(track, {
          x: -scrollDistance,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: `+=${scrollDistance + 400}`,
            scrub: 1.5,
            pin: true,
            anticipatePin: 1,
          },
        });
      }
    });

    return () => mm.revert();
  }, []);

  // ── Shared card inner ───────────────────────────────────────────
  function CaseCard({ c, index }: { c: (typeof cases)[0]; index: number }) {
    return (
      <div
        className="rounded-2xl p-6 md:p-8 h-full relative overflow-hidden transition-all duration-500"
        style={{
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.06)",
          minHeight: "420px",
        }}
      >
        {/* Hover glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
          style={{
            background: `radial-gradient(circle at 30% 0%, ${c.color}12, transparent 60%)`,
          }}
        />
        {/* Case number */}
        <div
          className="text-white/10 font-black text-5xl md:text-6xl absolute top-4 right-5 pointer-events-none"
          style={{ fontFamily: "Outfit, sans-serif" }}
        >
          {c.id}
        </div>
        {/* Client */}
        <div className="flex items-center gap-4 mb-6 relative">
          <div
            className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0 rounded-full flex items-center justify-center font-black text-sm text-white"
            style={{
              background: `linear-gradient(135deg, ${c.color}, rgba(236,72,153,0.6))`,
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
        <p className="text-white/40 text-sm leading-relaxed mb-6 relative">
          {c.desc}
        </p>
        <div className="space-y-3 relative">
          <div className="text-white/20 text-[10px] uppercase tracking-[0.3em] mb-3">
            Before → After
          </div>
          {c.metrics.map((m, j) => (
            <div key={j} className="flex items-center justify-between">
              <span className="text-white/40 text-xs">{m.label}</span>
              <div className="flex items-center gap-2 md:gap-3">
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
                    background: "rgba(74,222,128,0.1)",
                    border: "1px solid rgba(74,222,128,0.2)",
                  }}
                >
                  {m.change}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-2 text-purple-400/50 text-xs uppercase tracking-wider group-hover:text-purple-400 transition-colors relative">
          <span>View case study</span>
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
        </div>
      </div>
    );
  }

  function CTACard() {
    return (
      <div
        className="rounded-2xl p-8 h-full flex flex-col items-center justify-center text-center"
        style={{
          background:
            "linear-gradient(135deg, rgba(124,58,237,0.1), rgba(236,72,153,0.06))",
          border: "1px dashed rgba(124,58,237,0.25)",
          minHeight: "420px",
        }}
      >
        <div
          className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mb-6"
          style={{
            background: "rgba(124,58,237,0.15)",
            border: "1px solid rgba(124,58,237,0.3)",
          }}
        >
          <svg
            className="w-5 h-5 md:w-6 md:h-6 text-purple-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 4v16m8-8H4"
            />
          </svg>
        </div>
        <h3
          className="font-bold text-white text-sm uppercase tracking-wider mb-3"
          style={{ fontFamily: "Outfit, sans-serif" }}
        >
          Your Brand Next
        </h3>
        <p className="text-white/30 text-xs leading-relaxed mb-6">
          Join our growing portfolio of success stories.
        </p>
        <Link
          href="/contact"
          className="btn-outline text-xs"
          style={{ cursor: "none" }}
        >
          <span>Start Project</span>
        </Link>
      </div>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="cases"
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0B0B0F 0%, #08080c 100%)",
      }}
    >
      <div className="py-20 md:py-32">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-600/20 to-transparent" />

        {/* Header */}
        <div ref={titleRef} className="container-responsive mb-12 md:mb-16">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-white/30 text-xs uppercase tracking-[0.3em] mb-3 md:mb-4">
                Results that speak
              </p>
              <h2
                className="section-title text-white"
                style={{ fontSize: "clamp(2.5rem, 7vw, 5.625rem)" }}
              >
                CASES
              </h2>
            </div>
            {/* Desktop hint */}
            <div className="hidden lg:flex items-center gap-3">
              <span className="text-white/30 text-xs uppercase tracking-wider">
                Scroll to explore
              </span>
              <svg
                className="w-8 h-8 text-purple-400/40"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* ── Mobile/Tablet: Vertical grid (< 1024px) ── */}
        <div ref={verticalCardsRef} className="lg:hidden container-responsive">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {displayedCases.map((c, i) => (
              <div key={i} className="case-card-vert group cursor-none">
                <CaseCard c={c} index={i} />
              </div>
            ))}
            <div className="group cursor-none sm:col-span-1">
              <CTACard />
            </div>
          </div>
        </div>

        {/* ── Desktop: Horizontal pinned scroll (≥ 1024px) ── */}
        <div
          ref={containerRef}
          className="hidden lg:block container-responsive scroll-container"
        >
          <div ref={trackRef} className="flex gap-6 w-max">
            {displayedCases.map((c, i) => (
              <div
                key={i}
                className="case-card group cursor-none"
                style={{ width: "clamp(320px, 35vw, 500px)" }}
              >
                <CaseCard c={c} index={i} />
              </div>
            ))}
            <div
              className="group cursor-none"
              style={{ width: "clamp(280px, 25vw, 360px)" }}
            >
              <CTACard />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
