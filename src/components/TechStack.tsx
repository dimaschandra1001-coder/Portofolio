import { Braces, Frame, Paintbrush } from "lucide-react";

const stack = [
  { label: "Next.js", icon: Frame },
  { label: "Tailwind CSS", icon: Paintbrush },
  { label: "TypeScript", icon: Braces },
];

export function TechStack() {
  return (
    <section
      className="border-t border-white/[0.06] px-5 py-16 sm:px-8"
      aria-label="Stack teknologi situs ini"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-zinc-500">
          Dibangun dengan
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-8 sm:justify-end">
          {stack.map(({ label, icon: Icon }) => (
            <li key={label} className="flex items-center gap-2 text-zinc-400">
              <Icon className="size-4" strokeWidth={1.5} aria-hidden />
              <span className="text-sm font-medium text-zinc-300">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
