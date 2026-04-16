"use client";

import { motion } from "framer-motion";
import { Biodata } from "@/components/Biodata";
import { Capabilities } from "@/components/Capabilities";
import { FadeInSection } from "@/components/FadeInSection";
import { UltimateFooter } from "@/components/UltimateFooter";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProjectGrid } from "@/components/ProjectGrid";
import { TechStackMarquee } from "@/components/TechStackMarquee";
import { ContactModalProvider } from "@/contexts/ContactModalContext";

export default function Home() {
  return (
    <ContactModalProvider>
      <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="min-h-screen"
      >
        <FadeInSection>
          <Header />
        </FadeInSection>
        <FadeInSection>
          <Hero />
        </FadeInSection>
        <FadeInSection>
          <Biodata />
        </FadeInSection>
        <FadeInSection>
          <Capabilities />
        </FadeInSection>
        <FadeInSection>
          <ProjectGrid />
        </FadeInSection>
        <FadeInSection>
          <TechStackMarquee />
        </FadeInSection>
        <FadeInSection>
          <UltimateFooter />
        </FadeInSection>
      </motion.main>
    </ContactModalProvider>
  );
}
