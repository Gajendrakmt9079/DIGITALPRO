"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/cases", label: "Cases" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 2 },
      );
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      ctx.revert();
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Animate mobile menu open/close
  useEffect(() => {
    const menu = mobileMenuRef.current;
    if (!menu) return;
    gsap.to(menu, {
      height: mobileOpen ? "auto" : 0,
      opacity: mobileOpen ? 1 : 0,
      duration: 0.4,
      ease: "power3.inOut",
    });
  }, [mobileOpen]);

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled ? "glass border-b border-white/5 py-3" : "py-5 bg-transparent"
      }`}
    >
      <div className="container-responsive">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="cursor-none" aria-label="Home">
            <span
              className="font-bold text-lg tracking-[0.2em] uppercase"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              DIGITAL<span className="gradient-text">PRO</span>
              <sup className="text-[8px] text-white/40 ml-0.5">®</sup>
            </span>
          </Link>

          {/* Desktop nav links */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-xs uppercase tracking-[0.2em] transition-colors duration-300 group cursor-none ${
                    isActive ? "text-white" : "text-white/40 hover:text-white"
                  }`}
                >
                  {link.label}
                  {/* Animated underline */}
                  <span
                    className={`absolute -bottom-1 left-0 h-px transition-all duration-300 ${
                      isActive
                        ? "w-full bg-purple-500"
                        : "w-0 group-hover:w-full bg-purple-500/60"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="btn-outline text-xs py-2.5 px-6 hidden md:block"
              style={{ cursor: "none" }}
            >
              <span>Get Started</span>
            </Link>

            {/* Mobile hamburger — 44×44px minimum tap target */}
            <button
              className="md:hidden flex flex-col justify-center items-center gap-1.5 cursor-none"
              style={{
                minWidth: 44,
                minHeight: 44,
                touchAction: "manipulation",
              }}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span
                className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`w-4 h-0.5 bg-white/60 transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Mobile menu — full-width slide-down with 48px link tap targets */}
        <div
          ref={mobileMenuRef}
          className="md:hidden overflow-hidden"
          style={{ height: 0, opacity: 0 }}
        >
          <nav
            className="pb-4 flex flex-col border-t border-white/5 mt-4"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center text-sm uppercase tracking-[0.2em] transition-colors cursor-none ${
                    isActive ? "text-white" : "text-white/40"
                  }`}
                  style={{ minHeight: 48, touchAction: "manipulation" }}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="btn-outline text-xs text-center mt-4 self-start px-6"
              style={{ cursor: "none" }}
            >
              <span>Get Started</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
