"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  amount?: number;
  y?: number;
  mode?: "enter" | "view";
};

export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.5,
  amount = 0.2,
  y = 26,
  mode = "view",
}: RevealProps) {
  const sharedProps = {
    initial: { opacity: 0, y },
    transition: { duration, delay },
    className,
  };

  if (mode === "enter") {
    return (
      <motion.div {...sharedProps} animate={{ opacity: 1, y: 0 }}>
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      {...sharedProps}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

