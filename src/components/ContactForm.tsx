"use client";

import { motion } from "framer-motion";
import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  message: string;
};

const ACCESS_KEY = "83ac2af3-9781-456b-b299-110fd44886f2";

export function ContactForm() {
  const [formData, setFormData] = useState<FormState>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name as keyof FormState]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const data = {
      access_key: ACCESS_KEY,
      subject: "New Message from Portfolio",
      ...formData
    };

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      const result = await res.json();
      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setError(result.message || "Submission failed");
      }
    } catch (err) {
      setStatus("error");
      setError("Network error. Try again.");
    }
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="scroll-mt-24 py-32"
    >
      <div className="mx-auto max-w-2xl">
        <div className="bg-zinc-900/50 backdrop-blur-xl rounded-3xl border border-white/10 p-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Nama
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full h-14 px-4 bg-transparent border-b-2 border-white/20 text-lg text-white placeholder-zinc-500 focus:border-emerald-400 focus:outline-none transition-all duration-300 peer"
                placeholder="Nama lengkap"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full h-14 px-4 bg-transparent border-b-2 border-white/20 text-lg text-white placeholder-zinc-500 focus:border-emerald-400 focus:outline-none transition-all duration-300 peer"
                placeholder="email@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Pesan
              </label>
              <textarea
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full px-4 py-4 bg-transparent border-b-2 border-white/20 text-lg text-white placeholder-zinc-500 focus:border-emerald-400 focus:outline-none transition-all duration-300 resize-none peer"
                placeholder="Ceritakan ide gila kamu..."
              />
            </div>

            {status === "success" && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl bg-emerald-500/20 border border-emerald-400/30 p-6 text-emerald-100"
              >
                Pesan terkirim! Saya akan balas secepatnya.
              </motion.div>
            )}

            {status === "error" && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl bg-rose-500/20 border border-rose-400/30 p-6 text-rose-100"
              >
                {error || "Gagal mengirim. Coba lagi."}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="group relative inline-flex items-center gap-3 px-8 py-4 text-lg font-bold uppercase tracking-wider text-white border-2 border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 backdrop-blur-md rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
            >
              <span className="relative z-10">
                {status === "sending" ? "Mengirim..." : "Kirim Pesan"}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-blue-400/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </button>
          </form>
        </div>
      </div>
    </motion.section>
  );
}

