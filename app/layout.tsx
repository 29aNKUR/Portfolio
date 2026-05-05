import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ankur Semle — Senior Full Stack Engineer",
  description: "Senior Full Stack Engineer with 5+ years. React, Next.js, TypeScript, Node.js, AWS, AI/LLM. $1M+ revenue. 600K+ daily users.",
  keywords: ["Full Stack Engineer", "React", "Next.js", "TypeScript", "Node.js", "AWS", "AI", "LLM", "Pune"],
  authors: [{ name: "Ankur Semle" }],
  openGraph: {
    title: "Ankur Semle — Senior Full Stack Engineer",
    description: "$1M+ revenue. 600K+ daily users. React · Next.js · TypeScript · Node.js · AWS · AI/LLM",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
