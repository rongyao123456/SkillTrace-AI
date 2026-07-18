import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SkillTrace AI — Every question has a source",
  description: "A traceable, reviewable and curriculum-aligned question bank agent for vocational education.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
