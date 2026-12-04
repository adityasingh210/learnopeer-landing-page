"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { useTilt } from "@/lib/useTilt";
import { agreementTerms } from "@/lib/data";

export default function Agreement() {
  const { rotateX, rotateY, onMove, onLeave } = useTilt(6, 8);

  return (
    <section onMouseMove={onMove} onMouseLeave={onLeave} className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 pb-24">
      <Reveal className="min-w-0 flex-[1_1_420px]" from="left">
        <motion.div
          style={{ rotateX, rotateY, transformPerspective: 1200 }}
          className="relative rounded-[32px] bg-mint p-8"
        >
          <motion.div
            initial={{ scale: 0.4, rotate: -30, opacity: 0 }}
            whileInView={{ scale: 1, rotate: -12, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.5, stiffness: 160, damping: 11 }}
            aria-hidden="true"
            className="absolute -right-3.5 -top-[18px] z-10 flex h-[84px] w-[84px] items-center justify-center rounded-full border-4 border-white bg-brand text-center text-[13px] font-extrabold leading-tight text-white shadow-[0_12px_28px_rgba(108,71,245,0.4)]"
          >
            Both<br />agreed
          </motion.div>
          <div className="rounded-3xl bg-white p-6">
            <div className="text-lg font-extrabold">Study agreement</div>
            <dl className="mt-4 divide-y divide-[#F0EDFA]">
              {agreementTerms.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-3">
                  <dt className="font-semibold text-muted">{k}</dt>
                  <dd className="font-extrabold">{v}</dd>
                </div>
              ))}
            </dl>
            <button className="btn btn-primary mt-4 w-full">Create agreement</button>
          </div>
        </motion.div>
      </Reveal>
      <Reveal className="min-w-0 flex-[1_1_380px]" from="right">
        <div className="eyebrow">Study agreements</div>
        <h2 className="h2">Agree on the plan before you begin</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Once your partner accepts your request, you create a short agreement together: what you are aiming for, when you study and how you check in.
        </p>
      </Reveal>
    </section>
  );
}
