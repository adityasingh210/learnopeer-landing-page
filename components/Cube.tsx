const turns = [
  "rotateY(0deg)",
  "rotateY(90deg)",
  "rotateY(180deg)",
  "rotateY(-90deg)",
  "rotateX(90deg)",
  "rotateX(-90deg)",
];

type Props = {
  size: number;
  colors: [string, string];
  duration?: number;
  className?: string;
};

export default function Cube({ size, colors, duration = 16, className = "" }: Props) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      style={{ width: size, height: size, perspective: 700 }}
    >
      <div
        className="relative h-full w-full motion-safe:animate-spin3d"
        style={{
          transformStyle: "preserve-3d",
          transform: "rotateX(-25deg) rotateY(25deg)",
          animationDuration: `${duration}s`,
        }}
      >
        {turns.map((t, i) => (
          <div
            key={t}
            className="absolute inset-0 rounded-[10px] border border-white/70"
            style={{ background: colors[i % 2], transform: `${t} translateZ(${size / 2}px)` }}
          />
        ))}
      </div>
    </div>
  );
}
