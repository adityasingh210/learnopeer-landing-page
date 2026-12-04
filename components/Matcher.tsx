"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Cube from "./Cube";
import Reveal from "./Reveal";
import { useTilt } from "@/lib/useTilt";
import { matches, subjects } from "@/lib/data";

export default function Matcher() {
  const [pick, setPick] = useState<string>("DSA");
  const { rotateX, rotateY, onMove, onLeave } = useTilt(5, 7);

  return (
    <section id="try" onMouseMove={onMove} onMouseLeave={onLeave} className="relative isolate overflow-hidden bg-lilac">
      <Cube size={52} colors={["rgba(108,71,245,.5)", "rgba(160,130,255,.4)"]} duration={18} className="-z-10 left-[3%] top-[12%]" />
      <Cube size={66} colors={["rgba(255,150,100,.55)", "rgba(255,195,155,.45)"]} duration={22} className="-z-10 left-[92%] top-[72%]" />
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 py-24">
        <Reveal className="min-w-0 flex-[1_1_380px]" from="left">
          <div className="eyebrow">Try it</div>
          <h2 className="h2">See who you could study with</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">Pick a subject and see the kind of matches you would get. These are sample profiles, not real people.</p>
          <div className="mt-7 flex flex-wrap gap-2.5" role="group" aria-label="Subject">
            {subjects.map((s) => (
              <button
                key={s}
                onClick={() => setPick(s)}
                aria-pressed={pick === s}
                className={`min-h-11 rounded-full px-5 font-bold transition ${pick === s ? "bg-brand text-white" : "bg-white hover:bg-brand-soft"}`}
              >
                {s}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal className="min-w-0 flex-[1_1_420px]" from="right">
          <motion.div
            style={{ rotateX, rotateY, transformPerspective: 1200 }}
            className="rounded-[28px] bg-white p-7 shadow-[0_30px_60px_rgba(60,30,160,0.14)]"
          >
            <div className="text-sm font-bold text-muted">Sample matches for {pick}</div>
            <AnimatePresence mode="wait">
              <motion.div
                key={pick}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mt-4 space-y-3"
              >
                {(matches[pick] ?? []).map((m) => (
                  <div key={m.name} className="flex items-center gap-3.5 rounded-[18px] border-[1.5px] border-[#ECE8FA] p-3.5">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full text-lg font-extrabold ${m.tint}`}>{m.initial}</div>
                    <div className="min-w-0 flex-1">
                      <div className="font-extrabold">{m.name}</div>
                      <div className="text-sm font-semibold text-muted">{m.when}</div>
                    </div>
                    <div className="rounded-[10px] bg-brand-soft px-3 py-2 text-sm font-bold text-brand-dark">{m.score}% match</div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
