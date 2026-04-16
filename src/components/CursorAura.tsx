"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CursorAura() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovering, setIsHovering] = useState(false);
  const x = useSpring(mouseX, { damping: 20, stiffness: 200 }); // Slower delay
  const y = useSpring(mouseY, { damping: 20, stiffness: 200 });
  const scale = useSpring(isHovering ? 1.3 : 1, { damping: 20, stiffness: 250 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      
      const target = e.target as Element | null;
      if (target && 'closest' in target && target.closest('a, button, [role="button"]')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="fixed -translate-x-1/2 -translate-y-1/2 z-[9998] pointer-events-none rounded-full border-2 border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl"
      style={{
        left: x,
        top: y,
        scale,
        width: '36px',
        height: '36px',
        opacity: isHovering ? 0.5 : 0.2,
      }}
      transition={{ type: "spring", duration: 0.4 }}
    />
  );
}

