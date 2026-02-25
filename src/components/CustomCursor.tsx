"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    let mouseX = 0,
      mouseY = 0;
    let followerX = 0,
      followerY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = `${mouseX - 4}px`;
      cursor.style.top = `${mouseY - 4}px`;
    };

    const animate = () => {
      followerX += (mouseX - followerX) * 0.1;
      followerY += (mouseY - followerY) * 0.1;
      follower.style.left = `${followerX - 16}px`;
      follower.style.top = `${followerY - 16}px`;
      requestAnimationFrame(animate);
    };

    const onEnterInteractive = () => {
      cursor.style.transform = "scale(3)";
      follower.style.transform = "scale(2)";
      follower.style.borderColor = "rgba(236, 72, 153, 0.6)";
    };

    const onLeaveInteractive = () => {
      cursor.style.transform = "scale(1)";
      follower.style.transform = "scale(1)";
      follower.style.borderColor = "rgba(124, 58, 237, 0.5)";
    };

    window.addEventListener("mousemove", onMouseMove);
    animate();

    const interactiveEls = document.querySelectorAll(
      "a, button, .glass-card, .case-card, .service-card",
    );
    interactiveEls.forEach((el) => {
      el.addEventListener("mouseenter", onEnterInteractive);
      el.addEventListener("mouseleave", onLeaveInteractive);
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      interactiveEls.forEach((el) => {
        el.removeEventListener("mouseenter", onEnterInteractive);
        el.removeEventListener("mouseleave", onLeaveInteractive);
      });
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={followerRef} className="cursor-follower" />
    </>
  );
}
