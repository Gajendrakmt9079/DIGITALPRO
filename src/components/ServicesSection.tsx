"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const services = [
  {
    letter: "A",
    title: "Promoting Your Personal Brand",
    desc: "We craft compelling personal brand narratives that authentically represent who you are, positioning you as a thought leader and driving meaningful connections with your target audience.",
    tags: ["Brand Strategy", "Content Creation", "Thought Leadership"],
  },
  {
    letter: "B",
    title: "Promotion on Social Media",
    desc: "Strategic social media management across all platforms. From viral content creation to targeted ad campaigns, we build communities and drive engagement that converts to real business results.",
    tags: ["Instagram", "TikTok", "LinkedIn", "X"],
  },
  {
    letter: "G",
    title: "Business Promotion on Google",
    desc: "Dominate search rankings with precision-targeted Google Ads and SEO strategies. We optimize every touchpoint of your Google presence to capture high-intent customers at peak decision moments.",
    tags: ["Google Ads", "SEO", "SEM", "Analytics"],
  },
];

export default function ServicesSection({
  preview = false,
}: {
  preview?: boolean;
}) {
  const displayedServices = preview ? services.slice(0, 3) : services;
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Title reveal
      gsap.fromTo(
        titleRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
          },
        },
      );

      // Cards stagger
      const cards = cardsRef.current?.querySelectorAll(".service-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 75%",
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-32 overflow-hidden"
      style={{ background: "#0B0B0F" }}
    >
      {/* Decorative line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-600/30 to-transparent" />

      <div className="container-responsive">
        {/* Header */}
        <div ref={titleRef} className="flex items-end justify-between mb-16">
          <div>
            <p className="text-white/30 text-xs uppercase tracking-[0.3em] mb-4">
              What we offer
            </p>
            <h2
              className="section-title text-white"
              style={{ fontSize: "clamp(2.5rem, 7vw, 5.625rem)" }}
            >
              SERVICES
            </h2>
          </div>
          <Link
            href="/services"
            className="hidden md:flex items-center gap-2 text-white/40 text-sm hover:text-white transition-colors group cursor-none"
          >
            View all services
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
          </Link>
        </div>

        {/* Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
        >
          {displayedServices.map((service, i) => (
            <div
              key={i}
              className="service-card glass-card rounded-2xl p-6 md:p-8 cursor-none relative overflow-hidden group"
            >
              {/* Gradient hover overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{
                  background:
                    "radial-gradient(circle at 50% 0%, rgba(124, 58, 237, 0.08), transparent 70%)",
                }}
              />

              {/* Large letter */}
              <div
                className="font-display font-black mb-6 leading-none"
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(56px, 6vw, 80px)",
                  background: "linear-gradient(135deg, #7C3AED, #EC4899)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {service.letter}
              </div>

              {/* Title */}
              <h3
                className="font-display font-bold text-white text-sm uppercase tracking-[0.15em] mb-4 leading-snug"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                {service.title}
              </h3>

              {/* Divider */}
              <div className="w-12 h-px bg-purple-600/40 mb-5" />

              {/* Description */}
              <p className="text-white/40 text-sm leading-relaxed mb-8">
                {service.desc}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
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

              {/* Learn more */}
              <div className="flex items-center gap-2 text-purple-400/60 text-xs uppercase tracking-wider group-hover:text-purple-400 transition-colors">
                <span>Learn more</span>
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

              {/* Bottom corner number */}
              <div
                className="absolute top-6 right-6 text-white/10 font-display font-black text-5xl pointer-events-none"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                0{i + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
