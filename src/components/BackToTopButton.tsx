"use client";

import { ArrowUp } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useState } from "react";

export function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsVisible(latest > 300);
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.button
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-40 size-12 rounded-full bg-white/10 border border-white/20 backdrop-blur-xl hover:bg-white/20 active:scale-95 flex items-center justify-center shadow-2xl text-white group hover:shadow-white/20"
      style={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0 }}
      animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="group-hover:text-white size-5"
        initial={{ opacity: 0.7 }}
        whileHover={{ opacity: 1, y: -1 }}
        transition={{ duration: 0.2 }}
      >
        <ArrowUp />
      </motion.div>
    </motion.button>
  );
}

