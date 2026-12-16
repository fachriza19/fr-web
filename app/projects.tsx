import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { projects, type Language } from "./content";

export function Projects({ lang }: { lang: Language }) {
  const en = lang === "en";
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null);
  const preview = useRef<HTMLButtonElement>(null);
  const downX = useRef(0);
  const reduced = useReducedMotion();
  const project = projects[index];
  const title = en ? "Selected projects" : "Proyek pilihan";
  const sample = en ? "Sample project" : "Contoh proyek";

  function step(delta: number) {
    setDirection(delta);
    setIndex(current => (current + delta + projects.length) % projects.length);
  }

  function open() {
    preview.current?.focus({ preventScroll: true });
    dialog.current?.showModal();
  }

  return (
    <section aria-label={title} aria-roledescription={en ? "carousel" : "karusel"}
      onKeyDown={event => {
        if (dialog.current?.open) return;
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}>
      <div className="mb-4 flex items-center justify-between">
        <h2>{title}</h2>
        {projects.length > 1 && <div className="flex items-center gap-2">
          <span className="mr-1 text-[13px] tabular-nums text-muted">{index + 1} / {projects.length}</span>
          <button className="circle" onClick={() => step(-1)} aria-label={en ? "Previous project" : "Proyek sebelumnya"}><ArrowLeft /></button>
          <button className="circle" onClick={() => step(1)} aria-label={en ? "Next project" : "Proyek berikutnya"}><ArrowRight /></button>
        </div>}
      </div>
      <button className="preview" ref={preview} aria-haspopup="dialog"
        aria-label={`${en ? "View project" : "Lihat proyek"}: ${project.name}`}
        onPointerDown={event => { downX.current = event.clientX; }}
        onClick={event => {
          if (!event.detail || Math.abs(event.clientX - downX.current) < 8) open();
        }}>
        <AnimatePresence initial={false} custom={direction}>
          <motion.span key={index} custom={direction} className="absolute inset-0 block touch-pan-y"
            variants={{
              enter: d => ({ x: `${d * 100}%` }),
              leave: d => ({ x: `${-d * 100}%` }),
            }}
            initial="enter" animate={{ x: 0 }} exit="leave"
            transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 34 }}
            drag={projects.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }} dragElastic={0.5} dragMomentum={false}
            onDragEnd={(_, { offset, velocity }) => {
              if (Math.abs(offset.x) > 45 || Math.abs(velocity.x) > 450) step(offset.x < 0 ? 1 : -1);
            }}>
            <Image src={project.image} alt="" width={1200} height={688} unoptimized loading="eager"
              draggable={false} className="pointer-events-none size-full object-cover" />
          </motion.span>
        </AnimatePresence>
      </button>
      <div className="mt-4" aria-live="polite" aria-atomic="true">
        <div className="flex items-center justify-between gap-2">
          <button onClick={open} aria-haspopup="dialog" className="flex items-center gap-1 font-medium text-ink hover:underline">
            {project.name} <ArrowUpRight size={16} />
          </button>
          {project.sample && <span className="text-[13px] text-muted">{sample}</span>}
        </div>
        <p className="mt-1 text-sm">{project.summary[lang]}</p>
      </div>
      <dialog ref={dialog} aria-labelledby="project-name" onClick={event => {
        if (event.target === dialog.current) dialog.current.close();
      }}>
        <div className="p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-medium text-ink" id="project-name">{project.name}</h3>
            <button className="circle" aria-label={en ? "Close" : "Tutup"} onClick={() => dialog.current?.close()}><X /></button>
          </div>
          <Image alt={project.summary[lang]} src={project.image} width={1200} height={688} unoptimized className="rounded-xl" />
          <p className="mt-5">{project.details[lang]}</p>
          <p className="mt-3 text-sm text-muted">{project.stack.join(" · ")}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            {project.sample && <span>{sample}</span>}
            {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="underline">{en ? "Visit website" : "Buka situs"} ↗</a>}
            {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="underline">GitHub ↗</a>}
          </div>
        </div>
      </dialog>
    </section>
  );
}
