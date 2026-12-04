const links = [
  ["How it works", "#how"],
  ["Features", "#features"],
  ["Streaks", "#streaks"],
  ["FAQ", "#faq"],
];

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`flex items-center gap-2.5 text-[22px] font-extrabold ${className}`}>
      <span className="flex h-9 w-9 items-center justify-center rounded-[11px] bg-brand">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 8l10-5 10 5-10 5z" />
          <path d="M6 10.5V16c3 2.5 9 2.5 12 0v-5.5" />
        </svg>
      </span>
      Learnopeer
    </a>
  );
}

export default function Navbar() {
  return (
    <header className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-5">
      <Logo />
      <nav className="flex flex-wrap gap-7 text-[15px] font-semibold text-muted">
        {links.map(([label, href]) => (
          <a key={href} href={href} className="transition hover:text-brand">
            {label}
          </a>
        ))}
      </nav>
      <div className="flex gap-2.5">
        <a href="#join" className="btn border-[1.5px] border-[#D9D5EE]">Log in</a>
        <a href="#join" className="btn btn-primary">Get started</a>
      </div>
    </header>
  );
}
