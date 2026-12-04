import { Logo } from "./Navbar";

export default function Footer() {
  return (
    <footer className="border-t border-[#ECE8FA]">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-10">
        <Logo />
        <div className="text-sm font-semibold text-muted">© {new Date().getFullYear()} Learnopeer</div>
      </div>
    </footer>
  );
}
