import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { profile } from "./content";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: "Full-stack software engineer in Jakarta, Indonesia, exploring AI in software development. Selected projects, experience, tools and contact information.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.className}>
      <body>{children}</body>
    </html>
  );
}
