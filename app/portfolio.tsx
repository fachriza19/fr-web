"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Braces, Mail, Server } from "lucide-react";
import { MotionConfig } from "motion/react";
import type { Day } from "./calendar";
import { experience, profile, stack, tools, type Language } from "./content";
import { Projects } from "./projects";
import { Activity } from "./activity";
import { Envelope } from "./envelope";

const github = `https://github.com/${profile.github}`;

function Company({ index }: { index: number }) {
  const { name, url, logo } = experience[index];
  return (
    <a className="company" href={url} target="_blank" rel="noreferrer">
      <Image src={`/logos/${logo}`} width={16} height={16} alt="" unoptimized />
      {name}
    </a>
  );
}

function Socials({ lang }: { lang: Language }) {
  const links = [
    { name: "GitHub", url: github, icon: <Image src="/logos/github.svg" width={20} height={20} alt="" /> },
    { name: "LinkedIn", url: profile.linkedin, icon: <Image src="/logos/linkedin.svg" width={20} height={20} alt="" /> },
    { name: "Instagram", url: profile.instagram, icon:
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
        <rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.5" />
        <circle cx="12" cy="12" r="4.45" /><circle cx="17.5" cy="6.6" r="1.3" stroke="none" fill="currentColor" />
      </svg> },
    { name: "Threads", url: profile.threads, icon:
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M20 8C18 0 4-1 4 12s16 12 16 4c0-6-12-6-12-1 0 4 8 4 8-3 0-6-5-7-7-4" />
      </svg> },
    { name: lang === "en" ? "Email" : "Email saya", url: `mailto:${profile.email}`, icon: <Mail size={21} /> },
  ];
  return (
    <nav className="-ml-2 mt-4 flex flex-wrap items-center gap-1" aria-label={lang === "en" ? "Contact" : "Kontak"}>
      {links.filter(link => link.url).map(link =>
        <a key={link.url} href={link.url} aria-label={link.name} data-label={link.name}
          className="social" target={link.url.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
          {link.icon}
        </a>
      )}
      {profile.resume && <a href={profile.resume} target="_blank" rel="noreferrer" className="ml-auto inline-flex items-center gap-1 text-sm">
        {lang === "en" ? "Résumé" : "CV"} <ArrowUpRight size={15} />
      </a>}
    </nav>
  );
}

function Toolkit({ title, items, vps }: { title: string; items: string[][]; vps?: string }) {
  return (
    <section>
      <h2>{title}</h2>
      <ul className="toolkit">
        {items.map(([name, logo, url]) => (
          <li key={name}>
            <a href={url} target="_blank" rel="noreferrer">
              {logo ? <Image src={`/logos/${logo}`} alt="" width={20} height={20} unoptimized /> : <Braces size={20} />}
              {name}
            </a>
          </li>
        ))}
        {vps && <li className="flex items-center gap-2 whitespace-nowrap"><Server size={18} />{vps}</li>}
      </ul>
    </section>
  );
}

export function Portfolio({ days, year }: { days: Day[]; year: number }) {
  const [lang, setLang] = useState<Language>("en");
  const en = lang === "en";

  useEffect(() => {
    let preferred: Language = /^id(-|$)/i.test(navigator.language) ? "id" : "en";
    try {
      const saved = localStorage.getItem("fr-language");
      if (saved === "id" || saved === "en") preferred = saved;
    } catch { /* Storage can be disabled. */ }
    document.documentElement.lang = preferred;
    setLang(preferred);
  }, []);

  function switchLanguage(next: Language) {
    if (lang === next) return;
    const change = () => {
      setLang(next);
      document.documentElement.lang = next;
      try { localStorage.setItem("fr-language", next); } catch { /* Use session state only. */ }
    };
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(change);
    } else change();
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="mx-auto w-[calc(100%-40px)] max-w-[600px] pt-12 pb-10 sm:pt-20 md:pt-24 md:pb-16">
        <header>
          <div className="flex items-center gap-4">
            <Image src={profile.portrait} alt="" className="portrait" width={56} height={56} unoptimized />
            <div>
              <h1>{profile.name}</h1>
              <p className="mt-0.5 text-sm text-muted">
                {profile.role}<span className="hidden sm:inline"> · </span>
                <span className="block sm:inline">Jakarta, Indonesia</span>
              </p>
            </div>
            <div className="-mr-2 ml-auto flex items-center self-start pt-0.5 text-[13px] font-medium">
              <button className="lang" aria-label="English" aria-pressed={en} onClick={() => switchLanguage("en")}>EN</button>
              <span className="opacity-40" aria-hidden>/</span>
              <button className="lang" aria-label="Bahasa Indonesia" aria-pressed={!en} onClick={() => switchLanguage("id")}>ID</button>
            </div>
          </div>
          <div className="bio mt-7 space-y-4">
            {en ? <>
              <p>I’m a full-stack software engineer at <Company index={0} />. Since 2019, I’ve been turning complex business processes into web apps that are easy to use.</p>
              <p>I help teams across Indonesia get the information they need faster by reducing page load times and building real-time features that show changes without a page refresh.</p>
              <p>I’m also exploring how AI can help me test ideas earlier and track down bugs faster.</p>
            </> : <>
              <p>Saya seorang full-stack software engineer di <Company index={0} />. Sejak 2019, saya menerjemahkan proses bisnis yang kompleks menjadi aplikasi web yang mudah digunakan.</p>
              <p>Saya mengoptimalkan performa aplikasi dan membangun fitur real-time agar tim di seluruh Indonesia bisa mengakses informasi lebih cepat dan melihat perubahan data tanpa memuat ulang halaman.</p>
              <p>Saya juga mengeksplorasi penggunaan AI untuk menguji ide lebih awal dan menemukan penyebab bug lebih cepat.</p>
            </>}
          </div>
          <Socials lang={lang} />
        </header>
        <Projects lang={lang} />
        <section>
          <h2>{en ? "Experience" : "Pengalaman"}</h2>
          <ul className="space-y-5">
            {experience.map(company => (
              <li key={company.name}>
                <a className="experience" href={company.url} target="_blank" rel="noreferrer">
                  <span className="logo-box"><Image src={`/logos/${company.logo}`} alt="" width={25} height={25} unoptimized /></span>
                  <span><strong className="block text-[15px] font-medium text-ink">{company.name}</strong>{company.role}</span>
                  <span className="dates">{company.start} — {company.end ?? (en ? "Present" : "Kini")}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <Toolkit title={en ? "Tech stack" : "Teknologi"} items={stack} />
        <Toolkit title={en ? "Tools I use" : "Alat yang saya gunakan"} items={tools} vps={en ? "VPS management" : "Manajemen VPS"} />
        {profile.showGithubActivity && <Activity lang={lang} days={days} github={github} />}
        <section>
          <h2>{en ? "Currently" : "Saat ini"}</h2>
          <p className="bio">{profile.currently[lang]}</p>
        </section>
        <Envelope lang={lang} />
        <footer className="mt-16 border-t border-line pt-6 text-[13px] text-muted">
          © {year} {profile.name}
        </footer>
      </main>
    </MotionConfig>
  );
}
