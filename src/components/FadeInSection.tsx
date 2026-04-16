"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type FadeInSectionProps = {
  children: ReactNode;
  className?: string;
} & Omit<HTMLMotionProps<"div">, "children" | "initial" | "whileInView">;

export function FadeInSection({
  children,
  className,
  transition,
  viewport,
  ...rest
}: FadeInSectionProps) {
  return (
    <motion.div
initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -8% 0px", ...viewport }}
      transition={{
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        ...transition,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
