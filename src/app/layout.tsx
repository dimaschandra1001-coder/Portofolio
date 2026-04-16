import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CursorAura } from "@/components/CursorAura";
import { BackToTopButton } from "@/components/BackToTopButton";
import { PageTransition } from "@/components/PageTransition";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Dimas | Creative Developer & Designer",
  description:
    "Portofolio Dimas — developer kreatif dan designer dengan fokus pada pengalaman digital minimalis, animation halus, dan solusi front-end modern.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={inter.variable} suppressHydrationWarning>
      <body className={`${inter.className} font-sans antialiased overflow-x-hidden`}>
        <PageTransition />
        {children}
<CursorAura />
        <BackToTopButton />
      </body>
    </html>
  );
}
