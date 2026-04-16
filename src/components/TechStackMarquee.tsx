"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Play, Server, UploadCloud } from "lucide-react";

const tech = [
  { name: 'Next.js', icon: Play },
  { name: 'Tailwind CSS', icon: ArrowRight },
  { name: 'TypeScript', icon: ArrowRight },
  { name: 'Framer Motion', icon: ArrowRight },
  { name: 'Node.js', icon: Server },
  { name: 'GitHub', icon: Github },
  { name: 'Vercel', icon: UploadCloud },
];

export function TechStackMarquee() {
  return (
    <section className="py-12 overflow-hidden bg-gradient-to-r from-black/80 via-black to-black/80">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        <div className="[mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)] relative">
          <motion.div 
            className="flex whitespace-nowrap"
            animate={{ x: ["0%", "-100%"] }}
            transition={{ 
              duration: 40, 
              ease: "linear", 
              repeat: Infinity 
            }}
          >
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="flex items-center gap-8 mr-8">
                {tech.map(({ name, icon: Icon }) => (
                  <motion.div
                    key={name}
                    className="group flex items-center gap-2 p-4 cursor-pointer"
                    whileHover={{ color: '#ffffff' }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon className="size-6 text-zinc-500 group-hover:text-white" />
                    <span className="text-lg font-medium text-zinc-500 group-hover:text-white tracking-tight">
                      {name}
                    </span>
                  </motion.div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

