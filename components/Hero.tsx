"use client";

import { motion, useTransform } from "framer-motion";
import Cube from "./Cube";
import { useTilt } from "@/lib/useTilt";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] as const },
});

const learners = [
  { initial: "R", name: "Riya Sharma", topic: "DSA · evenings", match: "92% match", tint: "bg-mint" },
  { initial: "K", name: "Kabir Mehta", topic: "Java · weekends", match: "88% match", tint: "bg-peach" },
];

export default function Hero() {
  const { x, y, rotateX, rotateY, onMove, onLeave } = useTilt(9, 14);
  const ax = useTransform(x, [-1, 1], [28, -28]);
  const ay = useTransform(y, [-1, 1], [18, -18]);
  const bx = useTransform(x, [-1, 1], [-32, 32]);
  const by = useTransform(y, [-1, 1], [-22, 22]);
  const cx = useTransform(x, [-1, 1], [20, -20]);
  const cy = useTransform(y, [-1, 1], [-26, 26]);
  const cubeShift = useTransform(x, [-1, 1], [-22, 22]);

  return (
    <section
      id="top"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative overflow-hidden bg-lilac"
    >
      <div aria-hidden="true" className="absolute -left-40 -top-32 h-[560px] w-[560px] rounded-full bg-brand/30 blur-[60px] motion-safe:animate-drift" />
      <div aria-hidden="true" className="absolute -right-32 top-28 h-[460px] w-[460px] rounded-full bg-[rgba(255,170,120,0.45)] blur-[60px] motion-safe:animate-drift [animation-delay:-5s]" />
      <div aria-hidden="true" className="absolute -bottom-52 left-[38%] h-[420px] w-[420px] rounded-full bg-[rgba(110,220,175,0.38)] blur-[60px] motion-safe:animate-drift [animation-delay:-9s]" />

      <motion.div style={{ x: cubeShift }} className="absolute inset-0">
        <Cube size={64} colors={["rgba(108,71,245,.55)", "rgba(140,110,255,.45)"]} duration={16} className="left-[5%] top-[16%]" />
        <Cube size={46} colors={["rgba(255,150,100,.6)", "rgba(255,190,150,.5)"]} duration={20} className="left-[90%] top-[10%]" />
        <Cube size={78} colors={["rgba(110,220,175,.55)", "rgba(160,235,205,.45)"]} duration={24} className="left-[84%] top-[64%]" />
        <Cube size={34} colors={["rgba(108,71,245,.5)", "rgba(255,150,100,.45)"]} duration={12} className="left-[47%] top-[4%]" />
      </motion.div>

      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-wrap items-end gap-12 px-6 pt-[72px]">
        <div className="min-w-0 flex-[1_1_480px] pb-[88px]">
          <motion.div {...rise(0)} className="inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-bold text-brand">
            Study partners, matched to you
          </motion.div>
          <motion.h1 {...rise(0.12)} className="mt-6 text-[clamp(2.6rem,6vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-0.03em]">
            Big ambitions.
            <br />
            <span className="gradient-text">Better together.</span>
          </motion.h1>
          <motion.p {...rise(0.24)} className="mt-6 max-w-[520px] text-xl leading-relaxed text-muted">
            Find a study partner who is learning what you are learning, agree on a plan, and keep each other showing up every single day.
          </motion.p>
          <motion.div {...rise(0.36)} className="mt-9 flex flex-wrap gap-3.5">
            <a href="#join" className="btn btn-primary min-h-14 text-[17px]">Get started</a>
            <a href="#how" className="btn min-h-14 bg-white text-[17px]">See how it works</a>
          </motion.div>
          <div className="mt-7 flex flex-wrap gap-5 text-sm font-semibold text-muted">
            <span>Email and phone verified</span>
            <span>Verified learners</span>
            <span>Web and mobile</span>
          </div>
        </div>

        <div className="flex flex-[1_1_360px] justify-center motion-safe:animate-float">
          <div className="relative h-[560px] w-[320px]">
            <motion.div
              style={{ rotateX, rotateY, transformPerspective: 1400 }}
              className="h-full w-full rounded-t-[44px] bg-ink px-2.5 pt-2.5 shadow-[0_40px_80px_rgba(60,30,160,0.35)]"
            >
              <div className="h-full overflow-hidden rounded-t-[34px] bg-white px-[18px] py-[22px]">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[#5B5873]">Welcome back</div>
                    <div className="text-lg font-extrabold">Hey, Aarav</div>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-peach text-sm font-extrabold">A</div>
                </div>
                <div className="mt-4 rounded-[20px] bg-brand p-[18px] text-white">
                  <div className="text-lg font-extrabold leading-tight">Find your<br />study person</div>
                  <div className="mt-3.5 inline-block rounded-[10px] bg-white px-3.5 py-2 text-[13px] font-bold text-brand">Find study partner</div>
                </div>
                <div className="mt-[18px] text-sm font-extrabold">What are we learning?</div>
                <div className="mt-2.5 flex gap-2">
                  {[["DSA", "bg-mint"], ["Java", "bg-peach"], ["DBMS", "bg-brand-soft"]].map(([t, c]) => (
                    <div key={t} className={`flex-1 rounded-[14px] px-2 py-3 text-center text-xs font-bold ${c}`}>{t}</div>
                  ))}
                </div>
                <div className="mt-[18px] text-sm font-extrabold">Your kind of learners</div>
                {learners.map((p) => (
                  <div key={p.name} className="mt-2.5 flex items-center gap-2.5 rounded-2xl border-[1.5px] border-[#ECE8FA] p-2.5">
                    <div className={`flex h-[38px] w-[38px] items-center justify-center rounded-full text-sm font-extrabold ${p.tint}`}>{p.initial}</div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-extrabold">{p.name}</div>
                      <div className="text-[11px] font-semibold text-[#5B5873]">{p.topic}</div>
                    </div>
                    <div className="rounded-lg bg-brand-soft px-2.5 py-1.5 text-[11px] font-bold text-brand-dark">{p.match}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div style={{ x: ax, y: ay }} className="absolute -left-[60px] top-[70px]">
              <div className="glass rounded-[18px] px-4 py-3 motion-safe:animate-bob">
                <div className="text-xs font-bold text-[#14693F]">Match found</div>
                <div className="text-[15px] font-extrabold">92% · DSA · evenings</div>
              </div>
            </motion.div>
            <motion.div style={{ x: bx, y: by }} className="absolute -right-[70px] top-[240px]">
              <div className="glass flex items-center gap-2.5 rounded-[18px] px-4 py-3 motion-safe:animate-bob [animation-delay:-1.6s]">
                <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-brand">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
                </span>
                <span className="text-sm font-extrabold">Riya accepted<br />your request</span>
              </div>
            </motion.div>
            <motion.div style={{ x: cx, y: cy }} className="absolute -left-10 bottom-[70px]">
              <div className="rounded-[18px] bg-ink px-[18px] py-3 text-white shadow-[0_18px_40px_rgba(20,18,46,0.35)] motion-safe:animate-bob [animation-delay:-3.2s]">
                <div className="text-xs font-bold text-[#B9A8FF]">Study streak</div>
                <div className="text-lg font-extrabold">12 days</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
