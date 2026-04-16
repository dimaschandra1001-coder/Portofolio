import Link from "next/link";

const nav = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#050505]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="text-sm font-bold tracking-tight text-white sm:text-base"
        >
          Dimas
        </Link>
        <nav className="flex items-center gap-4 sm:gap-6 lg:gap-8" aria-label="Utama">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              scroll={true}
              className="scroll-mt-24 text-xs font-medium tracking-wide text-zinc-400 transition-colors hover:text-white sm:text-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
