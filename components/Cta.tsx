"use client";

import { motion } from "framer-motion";
import Cube from "./Cube";
import { useTilt } from "@/lib/useTilt";

export default function Cta() {
  const { rotateX, rotateY, onMove, onLeave } = useTilt(2, 3);

  return (
    <section id="join" className="mx-auto max-w-[1200px] px-6 pb-24">
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformPerspective: 1400 }}
        className="relative isolate overflow-hidden rounded-[36px] bg-brand px-8 py-16 text-center text-white"
      >
        <Cube size={58} colors={["rgba(255,255,255,.35)", "rgba(255,255,255,.18)"]} duration={18} className="-z-10 left-[7%] top-[24%]" />
        <Cube size={72} colors={["rgba(255,190,150,.5)", "rgba(255,255,255,.22)"]} duration={24} className="-z-10 left-[90%] top-[56%]" />
        <Cube size={38} colors={["rgba(110,220,175,.5)", "rgba(255,255,255,.22)"]} duration={14} className="-z-10 left-[80%] top-[8%]" />
        <h2 className="mx-auto max-w-[680px] text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-[1.1] tracking-tight">
          Find the person who keeps you going
        </h2>
        <p className="mx-auto mt-4 max-w-[520px] text-lg text-white/85">Join Learnopeer and meet a study partner this week.</p>
        <a href="#top" className="btn relative mt-8 min-h-14 bg-white text-[17px] text-brand-dark after:absolute after:left-[-60%] after:top-0 after:h-full after:w-[40%] after:-skew-x-[20deg] after:bg-brand/20 motion-safe:after:animate-shine">
          Get started
        </a>
      </motion.div>
    </section>
  );
}
