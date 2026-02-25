"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Link from "next/link";

const allServices = [
  {
    letter: "A",
    title: "Personal Brand Promotion",
    desc: "We craft compelling personal brand narratives that authentically represent who you are, positioning you as a thought leader.",
    tags: ["Brand Strategy", "Content Creation", "Thought Leadership"],
  },
  {
    letter: "B",
    title: "Social Media Management",
    desc: "Strategic social media management across all platforms. From viral content to targeted ad campaigns, we build communities.",
    tags: ["Instagram", "TikTok", "LinkedIn", "X"],
  },
  {
    letter: "G",
    title: "Google Business Promotion",
    desc: "Dominate search rankings with precision-targeted Google Ads and SEO strategies that capture high-intent customers.",
    tags: ["Google Ads", "SEO", "SEM", "Analytics"],
  },
  {
    letter: "E",
    title: "Email Marketing",
    desc: "Data-driven email campaigns that nurture leads and convert subscribers into loyal customers with personalized messaging.",
    tags: ["Campaigns", "Automation", "Segmentation"],
  },
  {
    letter: "P",
    title: "Paid Media Strategy",
    desc: "End-to-end paid advertising strategy — from planning to optimization — across all major ad platforms for maximum ROI.",
    tags: ["Meta Ads", "TikTok Ads", "YouTube", "Programmatic"],
  },
  {
    letter: "C",
    title: "Content Creation",
    desc: "High-quality content that tells your brand story: photography, video, copywriting, and design built to convert.",
    tags: ["Video", "Photography", "Copy", "Design"],
  },
];

export default function ServicesPageContent() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Hero title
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

      // Grid cards stagger
      const cards = gridRef.current?.querySelectorAll(".service-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: gridRef.current, start: "top 75%" },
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
          className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
          style={{
            background: "radial-gradient(circle, #7C3AED, transparent)",
          }}
        />
        <div className="container-responsive">
          <p className="text-white/30 text-xs uppercase tracking-[0.4em] mb-8">
            What we offer
          </p>
          <div ref={heroRef}>
            <div className="hero-line overflow-hidden">
              <h1
                className="section-title text-white leading-none"
                style={{ fontSize: "clamp(2.5rem, 10vw, 8.125rem)" }}
              >
                OUR
              </h1>
            </div>
            <div className="hero-line overflow-hidden">
              <h1
                className="section-title gradient-text-animate leading-none"
                style={{ fontSize: "clamp(2.5rem, 10vw, 8.125rem)" }}
              >
                SERVICES
              </h1>
            </div>
          </div>
          <p className="text-white/40 text-sm max-w-md mt-8 leading-relaxed">
            A full-stack marketing ecosystem — from strategy to execution —
            designed to scale your brand to its fullest potential.
          </p>
        </div>
      </section>

      {/* Full services grid */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ background: "#0B0B0F" }}
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-600/20 to-transparent" />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div
            ref={gridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
          >
            {allServices.map((service, i) => (
              <div
                key={i}
                className="service-card glass-card rounded-2xl p-6 md:p-8 cursor-none relative overflow-hidden group"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 0%, rgba(124, 58, 237, 0.08), transparent 70%)",
                  }}
                />
                <div
                  className="font-bold mb-6 leading-none"
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: "clamp(48px, 5vw, 72px)",
                    background: "linear-gradient(135deg, #7C3AED, #EC4899)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {service.letter}
                </div>
                <h3
                  className="font-bold text-white text-sm uppercase tracking-[0.15em] mb-4"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  {service.title}
                </h3>
                <div className="w-12 h-px bg-purple-600/40 mb-5" />
                <p className="text-white/40 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-3 py-1 rounded-full uppercase tracking-wider text-purple-400/70"
                      style={{
                        background: "rgba(124, 58, 237, 0.1)",
                        border: "1px solid rgba(124, 58, 237, 0.2)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div
                  className="absolute top-6 right-6 text-white/10 font-bold text-4xl pointer-events-none"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  0{i + 1}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-white/30 text-sm mb-6">
              Ready to transform your brand?
            </p>
            <Link
              href="/contact"
              className="btn-outline"
              style={{ cursor: "none" }}
            >
              <span>Start a Project</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
