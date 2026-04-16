"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
const [isHovering, setIsHovering] = useState(false);
  const scale = useSpring(isHovering ? 1.5 : 1, { damping: 25, stiffness: 400 });
  const x = useSpring(mouseX, { damping: 30, stiffness: 400 });
  const y = useSpring(mouseY, { damping: 30, stiffness: 400 });


  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseEnter = (e: MouseEvent) => {
      if (e.target instanceof Element && (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('button') || e.target.closest('a'))) {
        ref.current?.classList.add('is-hovering');
      }
    };

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.target instanceof Element && (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('button') || e.target.closest('a'))) {
        ref.current?.classList.remove('is-hovering');
      }
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseenter", handleMouseEnter, true);
    window.addEventListener("mouseleave", handleMouseLeave, true);
    document.body.classList.add("cursor-none");

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseenter", handleMouseEnter, true);
      window.removeEventListener("mouseleave", handleMouseLeave, true);
      document.body.classList.remove("cursor-none");
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      ref={ref}
      className="fixed top-0 left-0 pointer-events-none z-[9999] size-6 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 mix-blend-difference"
style={{
        translateX: x,
        translateY: y,
        scale: scale,
      }}
      transition={{ type: "spring", damping: 25, stiffness: 400, duration: 0.2 }}
    />
  );
}

