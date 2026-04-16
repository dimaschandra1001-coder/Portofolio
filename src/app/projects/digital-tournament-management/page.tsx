import Link from "next/link";

export default function DigitalTournamentManagementPage() {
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
            AI-Powered Digital Tournament Management System
          </h1>
          <p className="mt-6 max-w-3xl text-sm leading-7 text-zinc-400">
            Sistem manajemen turnamen digital berbasis GAS Stack. Google Apps Script menjadi engine server-side yang menghubungkan antarmuka web dengan Google Sheets untuk data atlet, kategori, dan log partai secara real-time.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <div className="rounded-3xl bg-zinc-950/70 p-6">
                <h2 className="text-xl font-semibold text-white">Core Architecture</h2>
                <ul className="mt-4 space-y-3 text-sm text-zinc-400">
                  <li>• Core Engine: Google Apps Script (server-side) menghubungkan frontend dengan Google Sheets.</li>
                  <li>• Database: Google Sheets sebagai penyimpan data atlet, kategori, dan nomor partai real-time.</li>
                  <li>• Frontend: HTML5, CSS3, dan JavaScript untuk interface turnamen yang responsif dan dinamis.</li>
                  <li>• Integration: Google Apps Script Web App API untuk akses via browser seperti website biasa.</li>
                </ul>
              </div>
              <div className="rounded-3xl bg-zinc-950/70 p-6">
                <h2 className="text-xl font-semibold text-white">Key Features</h2>
                <ul className="mt-4 space-y-3 text-sm text-zinc-400">
                  <li>• Dynamic Bracket Generator: otomatis mengisi pool kiri dan kanan berdasarkan kategori, gender, dan kelas.</li>
                  <li>• Emergency Participant Injection: tombol darurat untuk menambah peserta susulan tanpa merusak nomor partai.</li>
                  <li>• Anti-Duplicate Logic: validasi ganda agar tidak ada atlet duplikat dalam kategori yang sama.</li>
                  <li>• Smart Match Counter: penomoran partai cerdas untuk lapangan A & B agar alur pertandingan tersusun rapi.</li>
                </ul>
              </div>
            </div>

            <div className="rounded-3xl bg-zinc-950/70 p-6">
              <h2 className="text-xl font-semibold text-white">Portfolio Caption</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">
                [Digital Bracket System: Prabu Cup 2026] 🏆
              </p>
              <p className="mt-4 text-sm leading-7 text-zinc-400">
                Menghadapi tantangan manajemen turnamen Taekwondo yang dinamis, saya mengembangkan sistem bagan digital berbasis Google Apps Script. Bukan sekadar bagan biasa, sistem ini dilengkapi algoritma Emergency Injection yang memungkinkan panitia menambah peserta susulan di hari-H tanpa mengganggu jalannya pertandingan yang sudah dimulai.
              </p>
              <p className="mt-4 text-sm leading-7 text-zinc-400">
                Integrasi Google Sheets sebagai database dan antarmuka web yang presisi memastikan sinkronisasi data terjadi secara real-time. Fokus utama proyek ini adalah efisiensi operasional dan integritas data di tengah situasi lapangan yang sibuk.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  "Google Apps Script",
                  "Google Sheets",
                  "HTML5",
                  "CSS3",
                  "JavaScript",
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
        </section>
      </div>
    </main>
  );
}
