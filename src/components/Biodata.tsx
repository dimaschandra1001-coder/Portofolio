import { FadeInSection } from "@/components/FadeInSection";

export function Biodata() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-white/[0.06] px-5 py-24 sm:px-8"
      aria-labelledby="biodata-heading"
    >
      <div className="mx-auto max-w-6xl">
        <FadeInSection>
          <div className="mb-12 max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-zinc-500">
              Biodata
            </p>
            <h2
              id="biodata-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
            >
              Tentang diri saya
            </h2>
            <p className="mt-4 text-zinc-400">
              Berikut profil singkat yang menggambarkan latar belakang saya.
            </p>
          </div>
        </FadeInSection>

        <div className="grid gap-4 sm:grid-cols-2">
          <article className="border border-white/[0.08] bg-white/[0.02] p-6 transition duration-300 hover:border-white/[0.14] hover:bg-white/[0.04]">
            <p className="text-xs uppercase tracking-widest text-zinc-500">Nama</p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
              Asmara Dimas Chandra Bima Putra
            </h3>
          </article>

          <article className="border border-white/[0.08] bg-white/[0.02] p-6 transition duration-300 hover:border-white/[0.14] hover:bg-white/[0.04]">
            <p className="text-xs uppercase tracking-widest text-zinc-500">Lulusan</p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
              S1 Teknik Informatika
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Universitas Dharma Persada
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
