"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Github, Linkedin, Mail, Instagram } from "lucide-react";
import Link from "next/link";
import { FadeInSection } from "@/components/FadeInSection";

function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8.5a4 4 0 0 1-4-4v9.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M15.5 4.5V13a5 5 0 1 0 5 5" />
    </svg>
  );
}

const social = [
  { href: "https://github.com/dimas", label: "GitHub", icon: Github },
  { href: "https://linkedin.com/in/dimas", label: "LinkedIn", icon: Linkedin },
  { href: "mailto:kontenyt1014@gmail.com", label: "Email", icon: Mail },
  { href: "https://www.tiktok.com/@dchan_asmoro", label: "TikTok", icon: TikTokIcon },
  { href: "https://www.instagram.com/dimzchandra/", label: "Instagram", icon: Instagram },
];

type ContactFormState = {
  name: string;
  email: string;
  message: string;
};

const initialFormState: ContactFormState = {
  name: "",
  email: "",
  message: "",
};

export function Footer() {
  const [formData, setFormData] = useState<ContactFormState>(initialFormState);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const web3formsKey =
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ??
      "83ac2af3-9781-456b-b299-110fd44886f2";
    const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
    const useWeb3forms = Boolean(web3formsKey);
    const useFormspree = !useWeb3forms && Boolean(formspreeEndpoint);

    if (!useWeb3forms && !useFormspree) {
      setStatus("error");
      setErrorMessage("Form belum dikonfigurasi. Tambahkan Web3Forms API key atau Formspree endpoint.");
      return;
    }

    const payload = useWeb3forms
      ? {
          access_key: web3formsKey,
          subject: "New contact from portfolio site",
          name: formData.name,
          email: formData.email,
          message: formData.message,
          redirect: "",
        }
      : {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: "New contact from portfolio site",
        };

    const endpoint = useWeb3forms ? "https://api.web3forms.com/submit" : formspreeEndpoint!;
    const headers = {
      "Content-Type": "application/json",
      ...(useFormspree ? { Accept: "application/json" } : {}),
    };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      const success = useWeb3forms ? result.success : response.ok;

      if (success) {
        setStatus("success");
        setFormData(initialFormState);
      } else {
        setStatus("error");
        setErrorMessage(
          result.error || result.message || "Gagal mengirim pesan. Coba lagi nanti."
        );
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage("Gagal mengirim pesan. Coba lagi nanti.");
    }
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t border-white/[0.06] px-5 py-28 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-4xl">
            <FadeInSection>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-zinc-500">
                  Contact
                </p>
                <h2 className="mt-4 text-[clamp(2.2rem,8.8vw,6.4rem)] font-extrabold uppercase leading-[0.9] tracking-tight text-white">
                  Let&apos;s build the future.
                </h2>
                <p className="mt-6 max-w-xl text-sm leading-7 text-zinc-400">
                  Kirim pesan singkat kamu, dan saya akan kembali secepat mungkin.
                </p>
              </div>
            </FadeInSection>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid gap-6 rounded-3xl border border-white/[0.08] bg-white/[0.03] p-6 shadow-[0_30px_80px_-60px_rgba(255,255,255,0.18)]"
          >
            <label className="grid gap-2 text-sm text-zinc-400">
              <span className="text-xs uppercase tracking-[0.35em] text-zinc-500">Nama</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Masukkan nama kamu"
                className="w-full bg-transparent border-b border-white/[0.10] px-0 py-3 text-white placeholder:text-zinc-600 focus:border-white focus:outline-none"
                required
              />
            </label>

            <label className="grid gap-2 text-sm text-zinc-400">
              <span className="text-xs uppercase tracking-[0.35em] text-zinc-500">Email</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                className="w-full bg-transparent border-b border-white/[0.10] px-0 py-3 text-white placeholder:text-zinc-600 focus:border-white focus:outline-none"
                required
              />
            </label>

            <label className="grid gap-2 text-sm text-zinc-400">
              <span className="text-xs uppercase tracking-[0.35em] text-zinc-500">Pesan</span>
              <textarea
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tulis pesan atau ide kamu di sini..."
                className="w-full resize-none bg-transparent border-b border-white/[0.10] px-0 py-3 text-white placeholder:text-zinc-600 focus:border-white focus:outline-none"
                required
              />
            </label>

            {status === "success" && (
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                Terima kasih, pesan sudah terkirim!
              </div>
            )}

            {status === "error" && (
              <div className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:border-white/20 hover:bg-white/[0.12] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === "sending" ? "Mengirim..." : "Kirim"}
            </button>
          </form>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap items-center gap-5 sm:gap-6">
            {social.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition hover:text-white"
                >
                  <span className="rounded-full border border-white/10 p-2.5 transition group-hover:border-white/30 group-hover:bg-white/[0.04]">
                    <Icon
                      className={`size-4 ${label === "TikTok" ? "text-[#69C9D0]" : ""}`}
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="text-xs text-zinc-600">
            © 2026 Asmara Dimas Chandra — AI Automation Architect
          </div>
        </div>
      </div>
    </footer>
  );
}
