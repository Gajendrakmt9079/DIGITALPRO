"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { ComponentType } from "react";

type BlobProps = { variant?: "hero" | "about" | "cta"; isMobile?: boolean };
const BlobCanvas = dynamic(() => import("@/components/BlobCanvas"), {
  ssr: false,
  // No loading placeholder — avoids hydration removeChild conflict with R3F
}) as ComponentType<BlobProps>;

type FormState = {
  name: string;
  email: string;
  company: string;
  message: string;
};
type FormErrors = Partial<Record<keyof FormState, string>>;

export default function ContactPageContent() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  // Mount guard: Three.js canvas only renders after client hydration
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
    const ctx = gsap.context(() => {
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

      if (formRef.current) {
        gsap.fromTo(
          formRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: formRef.current, start: "top 80%" },
          },
        );
      }
    }, pageRef);

    return () => {
      try {
        ctx.revert();
      } catch (_) {}
    };
  }, []);

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    )
      errs.email = "Valid email is required";
    if (!formData.message.trim()) errs.message = "Message is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      gsap.fromTo(
        ".success-msg",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      );
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState])
      setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  return (
    <div ref={pageRef}>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg, #050507 0%, #0e080f 50%, #0B0B0F 100%)",
        }}
      >
        {/* Three.js canvas — only after mount */}
        <div className="absolute inset-0 opacity-25 pointer-events-none z-0">
          {mounted && <BlobCanvas variant="cta" isMobile={isMobile} />}
        </div>
        <div
          className="absolute top-1/3 left-1/3 w-[500px] h-[500px] rounded-full blur-3xl opacity-8 pointer-events-none"
          style={{
            background: "radial-gradient(circle, #7C3AED, transparent)",
          }}
        />
        <div className="container-responsive relative z-10">
          <p className="text-white/30 text-xs uppercase tracking-[0.4em] mb-8">
            Let&apos;s work together
          </p>
          <div ref={heroRef}>
            <div className="hero-line overflow-hidden">
              <h1
                className="section-title text-white leading-none"
                style={{ fontSize: "clamp(2.5rem, 10vw, 8.125rem)" }}
              >
                START A
              </h1>
            </div>
            <div className="hero-line overflow-hidden">
              <h1
                className="section-title gradient-text-animate leading-none"
                style={{ fontSize: "clamp(2.5rem, 10vw, 8.125rem)" }}
              >
                PROJECT
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="py-24 relative" style={{ background: "#0B0B0F" }}>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-600/20 to-transparent" />
        <div className="container-responsive max-w-[900px]">
          {submitted ? (
            <div className="success-msg text-center py-24">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{
                  background: "rgba(124, 58, 237, 0.15)",
                  border: "1px solid rgba(124, 58, 237, 0.3)",
                }}
              >
                <svg
                  className="w-7 h-7 text-purple-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2
                className="section-title text-white mb-4"
                style={{ fontSize: "clamp(32px, 5vw, 56px)" }}
              >
                Message Sent!
              </h2>
              <p className="text-white/40 text-sm">
                We&apos;ll be in touch within 24 hours.
              </p>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label className="block text-white/30 text-[10px] uppercase tracking-[0.3em] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Smith"
                    className="w-full px-5 py-4 rounded-xl text-white text-sm placeholder-white/20 outline-none transition-all duration-300 cursor-none"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: `1px solid ${errors.name ? "rgba(239,68,68,0.4)" : "rgba(255,255,255,0.08)"}`,
                    }}
                    onFocus={(e) =>
                      !errors.name &&
                      (e.target.style.borderColor = "rgba(124,58,237,0.5)")
                    }
                    onBlur={(e) =>
                      !errors.name &&
                      (e.target.style.borderColor = "rgba(255,255,255,0.08)")
                    }
                  />
                  {errors.name && (
                    <p className="text-red-400/70 text-[10px] mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-white/30 text-[10px] uppercase tracking-[0.3em] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-5 py-4 rounded-xl text-white text-sm placeholder-white/20 outline-none transition-all duration-300 cursor-none"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: `1px solid ${errors.email ? "rgba(239,68,68,0.4)" : "rgba(255,255,255,0.08)"}`,
                    }}
                    onFocus={(e) =>
                      !errors.email &&
                      (e.target.style.borderColor = "rgba(124,58,237,0.5)")
                    }
                    onBlur={(e) =>
                      !errors.email &&
                      (e.target.style.borderColor = "rgba(255,255,255,0.08)")
                    }
                  />
                  {errors.email && (
                    <p className="text-red-400/70 text-[10px] mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Company */}
              <div>
                <label className="block text-white/30 text-[10px] uppercase tracking-[0.3em] mb-2">
                  Company (optional)
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your company"
                  className="w-full px-5 py-4 rounded-xl text-white text-sm placeholder-white/20 outline-none transition-all duration-300 cursor-none"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "rgba(124,58,237,0.5)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "rgba(255,255,255,0.08)")
                  }
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-white/30 text-[10px] uppercase tracking-[0.3em] mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Tell us about your project..."
                  className="w-full px-5 py-4 rounded-xl text-white text-sm placeholder-white/20 outline-none transition-all duration-300 cursor-none resize-none"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: `1px solid ${errors.message ? "rgba(239,68,68,0.4)" : "rgba(255,255,255,0.08)"}`,
                  }}
                  onFocus={(e) =>
                    !errors.message &&
                    (e.target.style.borderColor = "rgba(124,58,237,0.5)")
                  }
                  onBlur={(e) =>
                    !errors.message &&
                    (e.target.style.borderColor = "rgba(255,255,255,0.08)")
                  }
                />
                {errors.message && (
                  <p className="text-red-400/70 text-[10px] mt-1">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="btn-outline w-full md:w-auto"
                style={{ cursor: "none" }}
              >
                <span>Send Message →</span>
              </button>
            </form>
          )}

          {/* Contact info */}
          <div className="mt-16 pt-16 border-t border-white/5 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { label: "Email", value: "Gajendrakmt491@gmail.com" },
              { label: "Location", value: "Remote — Worldwide" },
              { label: "Response", value: "Within 24 hours" },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-white/20 text-[10px] uppercase tracking-[0.3em] mb-2">
                  {item.label}
                </div>
                <div className="text-white/60 text-sm">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
