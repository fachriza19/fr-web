import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Day } from "./calendar";
import { profile, type Language } from "./content";

export function Activity({ days, github, lang }: { days: Day[]; github: string; lang: Language }) {
  const [highlight, setHighlight] = useState<Day>();
  const en = lang === "en";
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const locale = en ? "en-US" : "id-ID";
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" });
  const month = new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" });
  const count = (n: number) => `${n} ${en ? (n === 1 ? "contribution" : "contributions") : "kontribusi"}`;
  // Build the range ourselves; Intl.formatRange output differs between Node and browsers and breaks hydration.
  const monthShort = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const start = days[0] ? new Date(days[0].date) : undefined;
  const end = days.length ? new Date(days[days.length - 1].date) : undefined;
  const period = start && end ? (monthShort.format(start) === monthShort.format(end) ? month.format(start) : `${monthShort.format(start)} – ${month.format(end)}`) : "";
  return (
    <section className="flex items-center justify-between gap-3">
      <div className="space-y-1">
        <h2>{en ? "GitHub activity" : "Aktivitas GitHub"}</h2>
        {days.length > 0 && (
          <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
            <span className="font-medium text-ink">{count(total)}</span>
            <span className="text-[13px] text-muted">{period}</span>
          </p>
        )}
        <a href={github} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-sm hover:underline">
          @{profile.github} <ArrowUpRight size={15} />
        </a>
      </div>
      {days.length > 0 && (
        <div className="calendar relative" role="img" aria-label={`${period}: ${count(total)}`} onPointerLeave={() => setHighlight(undefined)}>
          {days.map(day => (
            <span key={day.date} data-level={day.level} style={{ gridRow: new Date(day.date).getUTCDay() + 1 }}
              onPointerEnter={() => setHighlight(day)} onPointerDown={() => setHighlight(day)} />
          ))}
          {highlight && (
            <div className="day-tooltip">
              {date.format(new Date(highlight.date))} · {count(highlight.count)}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
