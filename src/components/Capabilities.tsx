import {
  Bot,
  Cable,
  Gauge,
  Layers,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { FadeInSection } from "@/components/FadeInSection";

const items = [
  {
    title: "Orkestrasi alur",
    description:
      "Desain pipeline end-to-end: trigger, branching, retry, dan observabilitas.",
    icon: Workflow,
  },
  {
    title: "Agen & integrasi AI",
    description:
      "LLM, tool-calling, dan RAG yang terpasang aman pada infrastruktur Anda.",
    icon: Bot,
  },
  {
    title: "API & sistem legacy",
    description:
      "Menjembatani REST, webhook, dan layanan internal tanpa mengorbankan stabilitas.",
    icon: Cable,
  },
  {
    title: "Data & konteks",
    description:
      "Normalisasi sumber data, caching, dan kontrak schema agar otomasi konsisten.",
    icon: Layers,
  },
  {
    title: "Keamanan & kepatuhan",
    description:
      "Secrets, least-privilege, audit trail — bukan sekadar opsi tambahan.",
    icon: ShieldCheck,
  },
  {
    title: "Performa & SLA",
    description:
      "Latency, throughput, dan alerting yang dipetakan ke ekspektasi bisnis.",
    icon: Gauge,
  },
];

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="scroll-mt-24 border-t border-white/[0.06] px-5 py-24 sm:px-8"
      aria-labelledby="capabilities-heading"
    >
      <div className="mx-auto max-w-6xl">
        <FadeInSection>
          <div className="mb-16 max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-zinc-500">
              Kemampuan
            </p>
            <h2
              id="capabilities-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
            >
              Yang saya bangun
            </h2>
            <p className="mt-4 text-zinc-400">
              Grid yang sama rapinya dengan sistem di balik layar — setiap blok
              adalah disiplin yang bisa diukur.
            </p>
          </div>
        </FadeInSection>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.title}
                className="group border border-white/[0.08] bg-white/[0.02] p-6 transition duration-300 hover:border-white/[0.14] hover:bg-white/[0.04]"
              >
                <div className="mb-4 inline-flex rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-zinc-300 transition group-hover:border-white/20 group-hover:text-white">
                  <Icon className="size-5" strokeWidth={1.5} aria-hidden />
                </div>
                <h3 className="text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
