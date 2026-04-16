import Link from "next/link";
import { Github, Linkedin, Instagram } from "lucide-react";

const social = [
  { href: "https://github.com/dimas", icon: Github, label: "GitHub" },
  { href: "https://linkedin.com/in/dimas", icon: Linkedin, label: "LinkedIn" },
  { href: "https://instagram.com/dimzchandra", icon: Instagram, label: "Instagram" },
];

export function SimpleFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#050505]/80 backdrop-blur-md px-6 py-12 sm:px-8">
      <div className="mx-auto max-w-6xl flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm md:text-base font-medium text-center sm:text-left bg-gradient-to-r from-zinc-400 via-white to-zinc-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
          © 2026 Dimas Chandra. All rights reserved.
        </div>
        
        <ul className="flex items-center gap-6">
          {social.map(({ href, icon: Icon, label }) => (
            <li key={label}>
              <Link
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group p-3 rounded-full border border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10 transition-all duration-300 hover:scale-110"
              >
                <Icon className="w-5 h-5 text-zinc-400 group-hover:text-white" strokeWidth={1.5} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
