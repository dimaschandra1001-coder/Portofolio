"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const ACCESS_KEY = "83ac2af3-9781-456b-b299-110fd44886f2";

export function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    const data = {
      access_key: ACCESS_KEY,
      subject: "Portfolio Contact",
      ...formData
    };
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {

        setStatus("success");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("error");
        setError(result.message || "Failed to send");
      }
    } catch {
      setStatus("error");
      setError("Network error");
    }
  };

  const closeModal = () => setIsModalOpen(false);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) closeModal();
  };

  useEffect(() => {
    const handleOpenModal = () => setIsModalOpen(true);
    window.addEventListener('openContactModal', handleOpenModal);
    return () => window.removeEventListener('openContactModal', handleOpenModal);
  }, []);

  return (
    <>
      <section
        className="relative isolate overflow-hidden bg-black px-5 pt-36 pb-32 text-center sm:px-8 sm:pt-44 sm:pb-40"
        aria-labelledby="hero-heading"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.14),transparent_52%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[34%] -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-white/10 blur-3xl sm:h-80 sm:w-80"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mx-auto max-w-6xl"
        >
          <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.38em] text-zinc-500 sm:text-xs">
            AI Automation Architect
          </p>
          <h1
            id="hero-heading"
            className="font-extrabold uppercase leading-[0.9] tracking-tighter text-white"
          >
          <motion.span 
              className="block text-[clamp(2.5rem,10vw,8rem)] hyphens-auto break-words"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Architecting
            </motion.span>
            <motion.span 
              className="block text-[clamp(2.8rem,11vw,9rem)] bg-gradient-to-r from-white via-cyan-300 to-blue-500 bg-clip-text text-transparent [text-shadow:0_0_24px_rgba(59,130,246,0.45)] hyphens-auto break-words"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.4 }}
            >
              Intelligence
            </motion.span>
          </h1>
        </motion.div>

        <motion.p
          className="mx-auto mt-10 max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg"
          initial={{ opacity: 0, pathLength: 0 }}
          animate={{ 
            opacity: 1, 
            pathLength: 1,
            transition: {
              staggerChildren: 0.015,
              delayChildren: 0.3,
              duration: 0.6
            }
          }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.015,
                delayChildren: 0.3
              }
            }
          }}
        >
          Selamat datang di web portofolio Dimas Chandra! Specializing in
          autonomous systems, AI workflows, and high-performance digital
          solutions.
        </motion.p>
      </section>


      {isModalOpen && (
        <>
          <motion.div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[1000] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleOverlayClick}
          />
          <motion.div 
            initial={{ y: 50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 50, opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-lg w-full max-w-md mx-4 z-[1001] max-h-[90vh] overflow-y-auto"
          >
            <div className="bg-zinc-900/95 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-8 shadow-2xl">
              <button 
                onClick={closeModal}
                className="ml-auto mb-6 block w-8 h-8 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                    Nama
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="w-full px-4 py-3 bg-transparent border-b-2 border-zinc-600 focus:border-emerald-400 focus:outline-none text-lg transition-all text-white placeholder-zinc-500"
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
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    className="w-full px-4 py-3 bg-transparent border-b-2 border-zinc-600 focus:border-emerald-400 focus:outline-none text-lg transition-all text-white placeholder-zinc-500"
                    placeholder="email@domain.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                    Telepon
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 bg-transparent border-b-2 border-zinc-600 focus:border-emerald-400 focus:outline-none text-lg transition-all text-white placeholder-zinc-500"
                    placeholder="Nomor WhatsApp aktif..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                    Pesan
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                    className="w-full px-4 py-3 bg-transparent border-b-2 border-zinc-600 focus:border-emerald-400 focus:outline-none text-lg transition-all resize-vertical text-white placeholder-zinc-500"
                    placeholder="Ceritakan project impian kamu..."
                  />
                </div>
                {status === "success" && (
                  <motion.div 
                    className="rounded-xl bg-emerald-500/20 border border-emerald-400/50 p-6 text-emerald-100 text-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    Pesan terkirim! Saya akan balas dalam 24 jam.
                  </motion.div>
                )}
                {status === "error" && (
                  <motion.div 
                    className="rounded-xl bg-rose-500/20 border border-rose-400/50 p-6 text-rose-100 text-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    {error}
                  </motion.div>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-4 px-8 font-bold uppercase tracking-wider text-white bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 rounded-xl transition-all duration-300 shadow-lg hover:shadow-emerald-500/25 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                >
                  <span className="relative z-10">
                    {status === "sending" ? "Mengirim..." : "Kirim Pesan"}
                  </span>
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </>
  );
}

