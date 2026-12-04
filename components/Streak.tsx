"use client";

import { useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Cube from "./Cube";
import Reveal from "./Reveal";
import { useTilt } from "@/lib/useTilt";
import { heatmapSeed } from "@/lib/data";

const shades = ["bg-[#2D2A5C]", "bg-[#4B3FA8]", "bg-[#7A5CFF]", "bg-[#B9A8FF]"];

export default function Streak() {
  const [cells, setCells] = useState<number[]>(heatmapSeed.slice(0, 98));
  const { rotateX, rotateY, onMove, onLeave } = useTilt(5, 7);
  const sx = useSpring(useMotionValue(300), { stiffness: 80, damping: 20 });
  const sy = useSpring(useMotionValue(200), { stiffness: 80, damping: 20 });

  const days = cells.filter((c) => c > 0).length;

  const follow = (e: React.MouseEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    sx.set(e.clientX - box.left);
    sy.set(e.clientY - box.top);
    onMove(e);
  };

  const bump = (i: number) =>
    setCells((prev) => prev.map((v, j) => (j === i ? (v + 1) % 4 : v)));

  return (
    <section
      id="streaks"
      onMouseMove={follow}
      onMouseLeave={onLeave}
      className="relative isolate overflow-hidden bg-ink text-white"
    >
      <motion.div
        aria-hidden="true"
        style={{ left: sx, top: sy, x: "-50%", y: "-50%" }}
        className="pointer-events-none absolute -z-10 h-[520px] w-[520px] rounded-full bg-[rgba(139,109,255,0.32)] blur-[70px]"
      />
      <Cube size={60} colors={["rgba(139,109,255,.55)", "rgba(201,187,255,.35)"]} duration={20} className="-z-10 left-[6%] top-[70%]" />
      <Cube size={50} colors={["rgba(110,220,175,.5)", "rgba(160,235,205,.35)"]} duration={16} className="-z-10 left-[92%] top-[8%]" />
      <Cube size={36} colors={["rgba(255,150,100,.5)", "rgba(255,195,155,.35)"]} duration={14} className="-z-10 left-[48%] top-[90%]" />

      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 py-24">
        <Reveal className="min-w-0 flex-[1_1_380px]" from="left">
          <div className="eyebrow !text-[#B9A8FF]">Streaks</div>
          <h2 className="h2">A streak you do not want to break</h2>
          <p className="mt-4 text-lg leading-relaxed text-[#C9C5E6]">
            Every check-in adds to your heatmap. Tap a square to try it out and watch the count move.
          </p>
          <div className="mt-8 flex items-baseline gap-3">
            <motion.span key={days} initial={{ scale: 1.3, opacity: 0.4 }} animate={{ scale: 1, opacity: 1 }} className="text-6xl font-extrabold">
              {days}
            </motion.span>
            <span className="text-lg font-semibold text-[#C9C5E6]">active days in 14 weeks</span>
          </div>
        </Reveal>

        <Reveal className="min-w-0 flex-[1_1_440px]" from="right">
          <motion.div
            style={{ rotateX, rotateY, transformPerspective: 1200 }}
            className="rounded-[28px] bg-[#1F1C45] p-7 shadow-[0_40px_80px_rgba(0,0,0,0.4)]"
          >
            <div className="grid grid-flow-col grid-rows-7 gap-1.5">
              {cells.map((v, i) => (
                <button
                  key={i}
                  onClick={() => bump(i)}
                  aria-label={`Day ${i + 1}, level ${v}`}
                  className={`aspect-square rounded-[5px] transition hover:scale-125 ${shades[v]}`}
                />
              ))}
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
