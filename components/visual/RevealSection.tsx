"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

export function RevealSection(props: HTMLMotionProps<"section">) {
  return (
    <motion.section
      {...props}
      initial={false}
      whileInView={{ y: [12, 0] }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      data-reveal=""
    />
  );
}
