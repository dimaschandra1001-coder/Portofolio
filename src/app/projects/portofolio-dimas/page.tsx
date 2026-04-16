import Link from "next/link";

export default function PortofolioDimasPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-5 py-28 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm text-zinc-400 transition hover:text-white">
          ← Back to home
        </Link>

        <section className="mt-10 rounded-3xl border border-white/[0.08] bg-white/[0.03] p-8 shadow-[0_30px_90px_-60px_rgba(255,255,255,0.2)]">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-zinc-500">
            Project Detail
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Portofolio Dimas
          </h1>
          <p className="mt-6 max-w-3xl text-sm leading-7 text-zinc-400">
            Website portofolio minimalis yang dibangun dengan Next.js, Tailwind, dan Framer Motion. Fokus pada interaksi halus dan tipografi bersih.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <div className="rounded-3xl bg-zinc-950/70 p-6">
                <h2 className="text-xl font-semibold text-white">Highlights</h2>
                <ul className="mt-4 space-y-3 text-sm text-zinc-400">
                  <li>• Layout responsif dengan dua kolom bersih.</li>
                  <li>• Hover effect halus pada gallery dan CTA.</li>
                  <li>• Integrasi Web3Forms untuk form kontak langsung ke email.</li>
                  <li>• Tipografi modern dan minimalis ala Sean O’Brien.</li>
                </ul>
              </div>
              <div className="rounded-3xl bg-zinc-950/70 p-6">
                <h2 className="text-xl font-semibold text-white">Tech stack</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {[
                    "Next.js",
                    "Tailwind",
                    "Framer Motion",
                    "Web3Forms",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.08] px-4 py-2 text-xs uppercase tracking-[0.25em] text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-zinc-950/70 p-6">
              <h2 className="text-xl font-semibold text-white">Summary</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">
                Portofolio Dimas adalah showcase minimalis yang didesain untuk mempresentasikan kemampuan front-end dan produk digital dengan cara yang elegan dan ringan.
              </p>
              <div className="mt-8 space-y-4 text-sm text-zinc-400">
                <div>
                  <p className="font-semibold text-white">Role</p>
                  <p>Design & development</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Deliverables</p>
                  <p>Website portfolio, interaction design, newsletter-style contact form.</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Status</p>
                  <p>Live demo soon</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
