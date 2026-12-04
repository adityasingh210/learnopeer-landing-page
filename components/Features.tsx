"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { features } from "@/lib/data";

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-[1200px] px-6 py-24">
      <Reveal className="max-w-[640px]">
        <div className="eyebrow">Features</div>
        <h2 className="h2">Everything you need to stay consistent</h2>
      </Reveal>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 0.1}>
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="group flex h-full gap-4 rounded-3xl border-[1.5px] border-[#ECE8FA] bg-white p-6 hover:shadow-[0_24px_48px_rgba(60,30,160,0.12)]"
            >
              <div className={`flex h-[52px] w-[52px] flex-none items-center justify-center rounded-2xl transition duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 ${f.tint}`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#14122E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={f.icon} />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-extrabold">{f.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{f.text}</p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
