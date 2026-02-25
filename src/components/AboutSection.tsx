"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const BlobCanvas = dynamic(() => import("./BlobCanvas"), { ssr: false });

const features = [
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    title: "EXPERTISE",
    desc: "Our team consists of professionals who have many years of experience in digital marketing and understand complex strategies needed to elevate your brand.",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 6h16M4 10h16M4 14h16M4 18h16"
        />
      </svg>
    ),
    title: "RANGE OF SERVICES",
    desc: "Offering a comprehensive suite of services from SEO to paid ads, social media management to content creation – everything to serve your marketing needs.",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
    title: "EFFECTIVENESS",
    desc: "We are goal-oriented; we dig deep into analytics, optimizing every campaign to achieve maximum possible results for your business growth.",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    title: "COMMUNITY OF CLIENTS",
    desc: "Join a growing network of successful brands who trust our expertise. Our client community spans 15+ industries with measurable growth stories.",
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Title reveal
      gsap.fromTo(
        titleRef.current,
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        },
      );

      // Feature rows stagger
      const featureItems =
        featuresRef.current?.querySelectorAll(".feature-item");
      if (featureItems) {
        gsap.fromTo(
          featureItems,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: featuresRef.current,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          },
        );
      }

      // 3D blob
      gsap.fromTo(
        blobRef.current,
        { x: 80, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: blobRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-32 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #050507 0%, #0B0B0F 100%)",
      }}
    >
      {/* Background accent */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-5 pointer-events-none"
        style={{ background: "radial-gradient(circle, #7C3AED, transparent)" }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            {/* Title */}
            <div ref={titleRef} className="mb-16">
              <h2
                className="section-title text-white leading-none"
                style={{ fontSize: "clamp(54px, 7vw, 96px)" }}
              >
                DIGITAL
              </h2>
              <h2
                className="section-title gradient-text leading-none"
                style={{ fontSize: "clamp(54px, 7vw, 96px)" }}
              >
                PRO
              </h2>
            </div>

            {/* Features */}
            <div ref={featuresRef} className="space-y-8">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="feature-item flex gap-5 group cursor-none"
                >
                  {/* Icon */}
                  <div className="flex-shrink-0 mt-1">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: "rgba(124, 58, 237, 0.15)",
                        border: "1px solid rgba(124, 58, 237, 0.3)",
                        color: "#7C3AED",
                      }}
                    >
                      {feature.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3
                      className="font-display font-bold text-xs tracking-[0.2em] text-white/80 mb-2 transition-colors group-hover:text-white"
                      style={{ fontFamily: "Outfit, sans-serif" }}
                    >
                      {feature.title}
                    </h3>
                    <p className="text-white/40 text-sm leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 3D Blob */}
          <div
            ref={blobRef}
            className="relative h-[500px] lg:h-[600px] hidden lg:block"
          >
            <BlobCanvas variant="about" />
          </div>
        </div>
      </div>
    </section>
  );
}
