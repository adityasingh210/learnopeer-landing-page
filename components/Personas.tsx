import Reveal from "./Reveal";
import { personas, subjects } from "@/lib/data";

export default function Personas() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-24">
      <Reveal className="max-w-[680px]">
        <div className="eyebrow">Who it is for</div>
        <h2 className="h2">Made for students who are serious about CS</h2>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {personas.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1} from="scale">
            <div className={`h-full rounded-[28px] p-8 transition duration-300 hover:-translate-y-1.5 ${p.tint}`}>
              <h3 className="text-xl font-extrabold">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10 flex flex-wrap gap-3">
        {subjects.map((s) => (
          <span key={s} className="rounded-full border-[1.5px] border-[#E3DEF7] px-5 py-2.5 font-bold transition hover:border-brand hover:text-brand">
            {s}
          </span>
        ))}
      </Reveal>
    </section>
  );
}
