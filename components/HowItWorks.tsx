"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { steps } from "@/lib/data";

export default function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-[1200px] px-6 py-24">
      <Reveal className="max-w-[640px]">
        <div className="eyebrow">How it works</div>
        <h2 className="h2">Three steps to a study partner</h2>
      </Reveal>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.12}>
            <motion.div
              whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
              transition={{ type: "spring", stiffness: 200, damping: 16 }}
              style={{ transformPerspective: 900 }}
              className={`h-full rounded-[28px] p-8 ${s.tint}`}
            >
              <motion.div
                whileHover={{ rotateY: 360 }}
                transition={{ duration: 0.8 }}
                className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-white text-xl font-extrabold text-brand"
              >
                {s.n}
              </motion.div>
              <h3 className="mt-6 text-[22px] font-extrabold leading-tight">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
