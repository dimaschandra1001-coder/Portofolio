"use client";

import { motion, AnimatePresence, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const texts = ["Halo", "Selamat Datang", "Dimas Chandra"];

export function WelcomeIntro({ onComplete }: { onComplete: () => void }) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 1 });

  useEffect(() => {
    const timeout1 = setTimeout(() => setCurrentTextIndex(1), 900);
    const timeout2 = setTimeout(() => setCurrentTextIndex(2), 1800);
    const timeout3 = setTimeout(() => {
      setTimeout(onComplete, 900);
    }, 2700);

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
      clearTimeout(timeout3);
    };
  }, [onComplete]);


  return (
    <div 
      ref={ref}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black overflow-hidden"
      style={{ scrollSnapAlign: "start" }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentTextIndex}
          initial={{ opacity: 0, scaleX: 0, y: 50, letterSpacing: "-0.05em", filter: "blur(10px)" }}
          animate={{ 
            opacity: 1, 
            scaleX: 1, 
            y: 0, 
            letterSpacing: "0.25em",
            filter: "blur(0px)",
            textShadow: [
              "0 0 5px rgba(255,255,255,0.8)",
              "0 0 15px rgba(255,255,255,0.6)",
              "0 0 30px rgba(255,255,255,0.4)",
              "0 0 50px rgba(255,255,255,0.2)",
              "0 0 80px rgba(59,130,246,0.15)",
            ],

          }}
          exit={{ 
            opacity: 0, 
            scaleX: 0.9, 
            y: -100, 
            filter: "blur(8px)"
          }}
          transition={{
            duration: 1.0,
            ease: [0.22, 1, 0.36, 1],
            times: [0, 0.6, 1],
          }}

          className="text-center font-extrabold uppercase text-[clamp(3rem,12vw,10rem)] tracking-[0.2em] text-white [filter:drop-shadow(0_0_40px_rgba(255,255,255,0.6))]"
          style={{ letterSpacing: "0.25em" }}

        >
          {texts[currentTextIndex]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

