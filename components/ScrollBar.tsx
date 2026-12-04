"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  return (
    <div className="sticky top-0 z-[60] h-1">
      <motion.div className="h-full origin-left bg-brand" style={{ scaleX }} />
    </div>
  );
}
