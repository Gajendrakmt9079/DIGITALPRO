"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    /**
     * IMPORTANT: We animate ONLY the overlay, never the content wrapper.
     * Animating a ref that wraps React children causes "removeChild" errors
     * because GSAP and React's reconciler race to modify the same DOM nodes.
     */
    const tl = gsap.timeline();
    tl.fromTo(
      overlay,
      { scaleX: 1, transformOrigin: "left center" },
      {
        scaleX: 0,
        duration: 0.75,
        ease: "power4.inOut",
        transformOrigin: "left center",
      },
    );

    return () => {
      tl.kill();
    };
  }, [pathname]);

  return (
    <>
      {/* Sweep overlay — animates on every route change */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[200] pointer-events-none"
        style={{
          background: "linear-gradient(135deg, #7C3AED, #EC4899)",
          transformOrigin: "left center",
          transform: "scaleX(0)",
        }}
        aria-hidden="true"
      />
      {children}
    </>
  );
}
