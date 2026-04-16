"use client";

import Link from "next/link";
import { Mail, Instagram, MessageCircle } from "lucide-react";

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

export function UltimateFooter() {
  return (
    <footer id="contact" className="scroll-mt-32 border-t border-white/[0.06] px-6 py-32 sm:px-8">

      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-6">
            <div className="size-2 rounded-full bg-emerald-400 animate-ping [animation-duration:2s]"></div>
            <span className="text-sm uppercase tracking-wider text-zinc-500 font-medium">
              Available for Freelance
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white mb-8">
            Punya ide gila? 
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
              Mari kita bangun bersama.
            </span>
          </h2>

          <div className="flex flex-col sm:flex-row gap-6 mb-20">
            <button onClick={() => {
              window.dispatchEvent(new CustomEvent('openContactModal'));
            }} className="group flex items-center gap-3 text-lg font-semibold text-zinc-400 hover:text-white hover:shadow-[0_0_16px_rgba(255,255,255,0.3)] transition-all duration-300">
              <Mail className="size-6 group-hover:-translate-y-0.5 group-hover:shadow-emerald-400/50 transition-all" />
              Email Me
            </button>
            <Link href="https://wa.me/6281319130574" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-lg font-semibold text-zinc-400 hover:text-white hover:shadow-[0_0_16px_rgba(255,255,255,0.3)] transition-all duration-300">
              <MessageCircle className="size-6 group-hover:-translate-y-0.5 group-hover:shadow-green-400/50 transition-all" />
              +62 813 1913 0574
            </Link>
            <Link href="https://www.instagram.com/dimzchandra/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-lg font-semibold text-zinc-400 hover:text-white transition-colors">
              <Instagram className="size-6 group-hover:-translate-y-0.5 transition-transform" />
              Instagram
            </Link>
            <Link href="https://www.tiktok.com/@dchan_asmoro" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-lg font-semibold text-zinc-400 hover:text-white transition-colors">
              <TikTokIcon className="size-6 group-hover:-translate-y-0.5 transition-transform" />
              TikTok
            </Link>
          </div>
        </div>

        <div className="pt-16 border-t border-white/[0.06]">
          <div className="text-center mb-4">
            <p className="text-xs text-zinc-600 tracking-wide uppercase">
              © 2024 Dimas Chandra. All rights reserved.
            </p>
          </div>
          <div className="flex justify-center">
            <a 
              href="https://hits.seeyoufarm.com/api/count/incr?slug=portofolio-iota-plum-35.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-xs text-zinc-500 bg-[#22C55E]/20 backdrop-blur-sm border border-[#22C55E]/30 px-4 py-2 rounded-lg hover:bg-[#22C55E]/30 transition-all duration-300 text-center max-w-[180px]"
            >
              <img 
                src="https://hits.seeyoufarm.com/api/count/incr/badge.svg?url=https%3A%2F%2Fportofolio-iota-plum-35.vercel.app&count_bg=%2322C55E&title_bg=%23111111&icon=&iconColor=%23ffffff&title=hits&edge_flat=false" 
                alt="Hits"
                height="20"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

