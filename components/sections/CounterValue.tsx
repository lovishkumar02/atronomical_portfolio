"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function CounterValue({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true });
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(value);

  useEffect(() => {
    if (!visible || reducedMotion || value === 0) return;
    const controls = animate(0, value, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (current) => setCount(Math.round(current)),
    });
    return () => controls.stop();
  }, [visible, reducedMotion, value]);

  return (
    <span ref={ref}>
      <span className="sr-only">{value.toLocaleString("en-IN")} or more</span>
      <span aria-hidden="true">
        {(reducedMotion ? value : count).toLocaleString("en-IN")}+
      </span>
    </span>
  );
}
