// Adapted from Rare UI Waitlist Envelope, Copyright (c) 2026 Swami Malode.
// https://rareui.com — see LICENSE-RareUI.txt.
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, Copy, Mail } from "lucide-react";
import { profile, type Language } from "./content";

export function Envelope({ lang }: { lang: Language }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const reduced = useReducedMotion();
  const en = lang === "en";
  const label = open ? (en ? "Close envelope" : "Tutup amplop") : (en ? "Open envelope" : "Buka amplop");
  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 3000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section>
      <h2>{en ? "Get in touch" : "Hubungi saya"}</h2>
      <div className="relative mx-auto h-[290px] w-[240px]">
        <motion.div initial={false} animate={{ rotate: open ? 0 : -4, y: open ? 24 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }} className="envelope">
          <button aria-expanded={open} aria-controls="letter" onClick={() => setOpen(!open)}
            className="absolute inset-0 z-10 flex items-end justify-center rounded-[7px] pb-5 text-[13px] font-medium text-stone-600">
            {label}
          </button>
          <motion.svg aria-hidden viewBox="0 0 240 87" initial={false}
            className="absolute inset-x-0 top-0 origin-top overflow-visible"
            animate={{ rotateX: open ? 180 : 0, zIndex: open ? 1 : 5 }}
            transition={reduced ? { duration: 0 } : { duration: 0.42, delay: open ? 0 : 0.32, zIndex: { duration: 0, delay: open ? 0.21 : 0.52 } }}>
            <defs>
              <linearGradient id="flap" x2=".35" y2="1">
                <stop stopColor="#efede9" /><stop offset=".4" stopColor="#f0eeea" /><stop offset="1" stopColor="#e8e6e1" />
              </linearGradient>
            </defs>
            <path d="M0 0H240Q190 45 128 81Q120 87 112 81Q50 45 0 0Z" fill="url(#flap)"
              style={{ filter: "drop-shadow(0 2px 2px #0002)" }} />
          </motion.svg>
          <motion.div className="letter" initial={false} animate={{ y: open ? -95 : 0, scale: open ? 1 : 0.98 }}
            transition={reduced ? { duration: 0 } : { type: "spring", duration: 0.48, bounce: 0.1, delay: open ? 0.36 : 0 }}
            inert={!open} id="letter">
            <p className="select-all text-[14px] font-medium">{profile.email}</p>
            <div className="flex items-center justify-center gap-4 text-[13px]">
              <button onClick={copy} aria-live="polite" className="flex items-center gap-1 py-3">
                {status === "copied" ? <Check size={14} /> : <Copy size={14} />}
                {status === "copied" ? (en ? "Copied" : "Disalin") : (en ? "Copy email" : "Salin email")}
              </button>
              <a href={`mailto:${profile.email}`} className="flex items-center gap-1 py-3"><Mail size={14} />{en ? "Write" : "Tulis"}</a>
            </div>
          </motion.div>
          <svg aria-hidden viewBox="0 0 240 150" className="absolute inset-0 z-4 rounded-[7px]">
            <defs>
              <linearGradient id="side" x1="0" y1=".2" x2="1" y2=".6">
                <stop stopColor="#eae8e3" /><stop offset=".35" stopColor="#ecebe6" /><stop offset="1" stopColor="#dfddd7" />
              </linearGradient>
              <linearGradient id="bottom" x1=".3" y1="1" x2=".5" y2="0">
                <stop stopColor="#e4e2dd" /><stop offset="1" stopColor="#ecebe6" />
              </linearGradient>
              <filter id="fold"><feDropShadow dx="0" dy="-1.5" stdDeviation="2.5" floodOpacity=".12" /></filter>
              <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
            </defs>
            <path d="M0 0L120 82 0 150ZM240 0L120 82 240 150Z" fill="url(#side)" stroke="#ffffffb3" />
            <path d="M-2 150L115 66Q120 63 125 66L242 150Z" fill="url(#bottom)" filter="url(#fold)" stroke="#ffffffb3" />
            <rect width="240" height="150" filter="url(#grain)" opacity=".13" className="mix-blend-multiply" />
          </svg>
        </motion.div>
      </div>
      {status === "error" && <p role="alert" className="text-center text-sm">{en ? "Select the address to copy it manually." : "Pilih alamat email untuk menyalinnya secara manual."}</p>}
    </section>
  );
}
