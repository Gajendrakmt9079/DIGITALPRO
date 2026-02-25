"use client";

import Link from "next/link";

const footerLinks = {
  Pages: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/cases", label: "Cases" },
    { href: "/contact", label: "Contact" },
  ],
  Services: [
    { href: "/services", label: "Brand Strategy" },
    { href: "/services", label: "Social Media" },
    { href: "/services", label: "Google Ads" },
    { href: "/services", label: "SEO" },
    { href: "/services", label: "Content Creation" },
  ],
};

export default function Footer() {
  return (
    <footer
      className="relative border-t border-white/5 py-16"
      style={{ background: "#050507" }}
    >
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-600/30 to-transparent" />

      <div className="container-responsive">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="cursor-none inline-block mb-4">
              <span
                className="font-bold text-xl tracking-[0.2em] uppercase"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                DIGITAL<span className="gradient-text">PRO</span>
                <sup className="text-[8px] text-white/40 ml-0.5">®</sup>
              </span>
            </Link>
            <p className="text-white/30 text-sm leading-relaxed max-w-xs">
              Premium digital marketing agency crafting unforgettable brand
              stories with data-driven strategies.
            </p>
            <div className="flex flex-wrap gap-4 md:gap-6 mt-6">
              {["Twitter", "LinkedIn", "Instagram"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-white/20 text-xs uppercase tracking-wider hover:text-white/60 transition-colors cursor-none"
                  style={{
                    minHeight: 44,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4
                className="text-white/20 text-[10px] uppercase tracking-[0.3em] mb-5"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                {group}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/40 text-sm hover:text-white transition-colors cursor-none"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 gap-4">
          <span className="text-white/20 text-xs">
            © 2025 DigitalPro. All rights reserved.
          </span>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/20 text-xs hover:text-white/50 transition-colors cursor-none"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
