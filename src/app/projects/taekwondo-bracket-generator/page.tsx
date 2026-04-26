import Link from "next/link";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

export default function TaekwondoBracketPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-5 py-28 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="group flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white">
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
          Back to home
        </Link>

        <section className="mt-10 rounded-3xl border border-white/[0.08] bg-white/[0.03] p-8 shadow-[0_30px_90px_-60px_rgba(255,255,255,0.2)]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-zinc-500">
                Project Detail
              </p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Taekwondo Bracket Generator v2
              </h1>
            </div>
            <div className="flex gap-4">
              <Link
                href="#"
                className="flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-zinc-200"
              >
                View Demo <ExternalLink size={14} />
              </Link>
              <Link
                href="#"
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white/10"
              >
                Source <Github size={14} />
              </Link>
            </div>
          </div>

          <p className="mt-8 max-w-4xl text-base leading-7 text-zinc-400">
            Sistem Manajemen Turnamen Taekwondo (T-TMS) adalah aplikasi berbasis web yang dirancang untuk mendigitalisasi dan mengotomatisasi pengelolaan bagan pertandingan (tournament bracket). Masalah utama yang diselesaikan adalah efisiensi pengundian atlet dan akurasi dokumen pertandingan.
          </p>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-8">
              <div className="rounded-3xl bg-zinc-950/70 p-8 border border-white/[0.05]">
                <h2 className="text-xl font-semibold text-white">Key Features</h2>
                <ul className="mt-6 space-y-4">
                  <li className="flex gap-3 text-sm text-zinc-400 leading-relaxed">
                    <span className="text-emerald-400 font-bold">01</span>
                    <div>
                      <strong className="text-white block mb-1">Dynamic Bracket Scaling</strong>
                      Bagan otomatis berekspansi dari 8 ke 16 besar tanpa memerlukan pengaturan manual saat jumlah peserta bertambah.
                    </div>
                  </li>
                  <li className="flex gap-3 text-sm text-zinc-400 leading-relaxed">
                    <span className="text-emerald-400 font-bold">02</span>
                    <div>
                      <strong className="text-white block mb-1">Official Sorting & Numbering</strong>
                      Penomoran partai otomatis (A-001, dst.) yang terintegrasi berdasarkan hierarki: Kategori Umur {">"} Gender {">"} Kelas Berat.
                    </div>
                  </li>
                  <li className="flex gap-3 text-sm text-zinc-400 leading-relaxed">
                    <span className="text-emerald-400 font-bold">03</span>
                    <div>
                      <strong className="text-white block mb-1">Zero Re-shuffle Logic</strong>
                      Menjamin posisi atlet yang sudah terdaftar tidak akan berubah saat ada penambahan peserta baru, menghindari kekacauan jadwal.
                    </div>
                  </li>
                  <li className="flex gap-3 text-sm text-zinc-400 leading-relaxed">
                    <span className="text-emerald-400 font-bold">04</span>
                    <div>
                      <strong className="text-white block mb-1">Print-Ready Export</strong>
                      Optimasi CSS Paged Media (@media print) menggunakan unit fisik (pt/mm) untuk output PDF yang presisi dan simetris.
                    </div>
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl bg-zinc-950/70 p-8 border border-white/[0.05]">
                <h2 className="text-xl font-semibold text-white">Core Architecture</h2>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Framework</h3>
                    <p className="text-sm text-zinc-300">Next.js (App Router)</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Styling</h3>
                    <p className="text-sm text-zinc-300">Tailwind CSS</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Logic Engine</h3>
                    <p className="text-sm text-zinc-300">Custom log2 Algorithm</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Document Engine</h3>
                    <p className="text-sm text-zinc-300">CSS Paged Media (pt/mm)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="rounded-3xl bg-zinc-950/70 p-8 border border-white/[0.05]">
                <h2 className="text-xl font-semibold text-white">Portfolio Caption</h2>
                <p className="mt-6 text-sm italic leading-relaxed text-zinc-400">
                  &quot;🚀 Digitalisasi Turnamen: Dari Logika Algoritma ke Presisi Cetak. Gue baru aja nyelesain proyek Sistem Manajemen Turnamen Taekwondo yang fokus pada solusi otomatisasi bagan. Tantangan terbesarnya? Memastikan setiap garis bagan di PDF lurus sempurna sampai hitungan milimeter.&quot;
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["#Nextjs", "#WebDevelopment", "#Taekwondo", "#Automation"].map((tag) => (
                    <span key={tag} className="text-xs text-emerald-400/80">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-zinc-950/70 p-8 border border-white/[0.05]">
                <h2 className="text-xl font-semibold text-white">Project Summary</h2>
                <div className="mt-6 space-y-6 text-sm text-zinc-400">
                  <div>
                    <p className="font-semibold text-white mb-1">Status</p>
                    <p>Production Ready</p>
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1">Industry</p>
                    <p>Sports Technology / Management</p>
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1">Focus</p>
                    <p>Automation & Data Integrity</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
