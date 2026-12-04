import Reveal from "./Reveal";
import { alone, together } from "@/lib/data";

function Col({ title, items, dark }: { title: string; items: string[]; dark?: boolean }) {
  return (
    <div className={`h-full rounded-[28px] p-8 ${dark ? "bg-brand text-white" : "bg-[#F3F2F7]"}`}>
      <h3 className="text-2xl font-extrabold">{title}</h3>
      <ul className="mt-5 space-y-3.5">
        {items.map((t) => (
          <li key={t} className="flex gap-3 font-semibold">
            <span className={`mt-2 h-2 w-2 flex-none rounded-full ${dark ? "bg-white" : "bg-[#9A97B0]"}`} />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Compare() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-24">
      <Reveal className="max-w-[640px]">
        <div className="eyebrow">Why a partner</div>
        <h2 className="h2">Studying alone vs. studying together</h2>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Reveal from="left"><Col title="On your own" items={alone} /></Reveal>
        <Reveal from="right"><Col title="With Learnopeer" items={together} dark /></Reveal>
      </div>
    </section>
  );
}
