"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type Dir = "up" | "down" | "left" | "right" | "none";

const offset: Record<Dir, { x: number; y: number }> = {
  up: { x: 0, y: 26 },
  down: { x: 0, y: -26 },
  left: { x: 32, y: 0 },
  right: { x: -32, y: 0 },
  none: { x: 0, y: 0 },
};

export default function Reveal({
  children,
  delay = 0,
  dir = "up",
  className,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  dir?: Dir;
  className?: string;
  once?: boolean;
}) {
  const o = offset[dir];
  const variants: Variants = {
    hidden: { opacity: 0, x: o.x, y: o.y },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
    },
  };
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.18 }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
  gap = 0.09,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      variants={{ show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}

export function Item({
  children,
  className,
  dir = "up",
}: {
  children: ReactNode;
  className?: string;
  dir?: Dir;
}) {
  const o = offset[dir];
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, x: o.x, y: o.y },
        show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      {children}
    </motion.div>
  );
}
