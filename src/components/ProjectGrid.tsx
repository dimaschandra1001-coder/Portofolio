import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { FadeInSection } from "@/components/FadeInSection";

const projects = [
  {
    title: "Portofolio Dimas",
    description: "Website portofolio minimalis dengan animasi halus dan desain premium. Dibuat dengan stack modern.",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    image: "/projects/projek1.png",
    badge: "Live Demo",
    href: "/projects/portofolio-dimas",
  },
  {
    title: "AI Tournament Manager",
    description: "Sistem turnamen real-time dengan AI bracket generator dan Google Sheets integration.",
    tags: ["Google Apps Script", "Google Sheets", "JavaScript", "AI"],
    image: "/projects/2.png",
    badge: "Live Demo",
    href: "/projects/digital-tournament-management",
  },
];

export function ProjectGrid() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-white/[0.06] px-6 py-24 sm:px-8 sm:py-32"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-4xl">
        <FadeInSection>
          <div className="mb-16 max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-zinc-500">
              Featured Projects
            </p>
            <h2
              id="projects-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              My Best Work
            </h2>
            <p className="mt-4 text-zinc-400">
              Dua proyek terbaik yang menunjukkan skill dan pengalaman saya.
            </p>
          </div>
        </FadeInSection>

        <ul className="grid gap-8 grid-cols-1 lg:grid-cols-2">
          {projects.map((project, index) => (
            <li key={project.title}>
              <article className="group overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] transition-all duration-500 hover:-translate-y-2 hover:border-white/[0.2] hover:bg-white/[0.06] hover:shadow-[0_35px_90px_-30px_rgba(255,255,255,0.25)] h-full">
                <div className="aspect-video overflow-hidden bg-zinc-950 rounded-t-3xl">
                  <div
                    className="h-full w-full bg-cover bg-center transition-all duration-700 group-hover:scale-[1.05]"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100 bg-black/30 backdrop-blur-sm">
                    <Link
                      href={project.href}
                      className="rounded-full border-2 border-white/20 bg-white/10 px-6 py-3 text-sm font-bold uppercase tracking-[0.3em] text-white backdrop-blur-md hover:border-white/40 hover:bg-white/20 transition-all duration-300 shadow-lg"
                    >
                      View Live
                    </Link>
                  </div>
                </div>
                <div className="p-4 lg:p-6 pt-4 flex flex-col">

                  <div>
                    <h3 className="text-2xl lg:text-2xl font-bold tracking-tight text-white mb-2">
                      {project.title}
                    </h3>
                    {project.badge && (
                      <span className="inline-flex rounded-full border border-emerald-400/50 bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-emerald-300 font-semibold mb-4">
                        {project.badge}
                      </span>
                    )}
                    <p className="text-zinc-400 leading-relaxed text-sm lg:text-base mb-6">
                      {project.description}
                    </p>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/[0.1] bg-white/[0.02] px-3 py-1.5 text-xs uppercase tracking-[0.25em] text-zinc-400 group-hover:text-white transition-colors"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
