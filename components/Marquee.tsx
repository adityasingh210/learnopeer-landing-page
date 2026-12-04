import { subjects } from "@/lib/data";

export default function Marquee() {
  const items = Array.from({ length: 8 }, () => subjects).flat();

  return (
    <div aria-hidden="true" className="overflow-hidden bg-ink py-5 text-white">
      <div className="flex w-max whitespace-nowrap text-[22px] font-extrabold motion-safe:animate-marquee">
        {items.map((s, i) => (
          <span key={i} className="flex items-center gap-10 pr-10">
            {s}
            <span className="h-2 w-2 rounded-full bg-[#8B6DFF]" />
          </span>
        ))}
      </div>
    </div>
  );
}
