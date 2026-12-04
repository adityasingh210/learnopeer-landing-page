"use client";

import { MouseEvent } from "react";
import { useMotionValue, useSpring, useTransform } from "framer-motion";

export function useTilt(maxX = 8, maxY = 12) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 120, damping: 18, mass: 0.6 };
  const rotateY = useSpring(useTransform(x, [-1, 1], [-maxY, maxY]), spring);
  const rotateX = useSpring(useTransform(y, [-1, 1], [maxX, -maxX]), spring);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - box.left) / box.width - 0.5) * 2);
    y.set(((e.clientY - box.top) / box.height - 0.5) * 2);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { x, y, rotateX, rotateY, onMove, onLeave };
}
