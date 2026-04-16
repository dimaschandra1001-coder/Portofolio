import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[100svh] flex-col items-center justify-center px-5 text-center">
      <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-zinc-500">
        404
      </p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
        URL ini belum punya halaman di situs ini. Portofolio hanya mendefinisikan
        beranda di <span className="font-mono text-zinc-300">/</span> — rute
        lain perlu Anda tambahkan sebagai file di{" "}
        <span className="font-mono text-zinc-300">src/app/</span>.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex rounded-full border border-white/15 bg-white px-8 py-3.5 text-sm font-bold tracking-wide text-[#050505] transition hover:bg-zinc-200"
      >
        Kembali ke beranda
      </Link>
    </div>
  );
}
