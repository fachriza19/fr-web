export type Day = { date: string; level: number; count: number };

// GitHub groups cells by weekday and places their counts in adjacent tooltips.
export function parseCalendar(html: string): Day[] {
  const cells = html.matchAll(
    /<td [^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"[^>]*><\/td>\s*<tool-tip[^>]*>(No|[\d,]+) contributions? on /g,
  );
  return Array.from(cells, ([, date, level, count]) => ({
    date, level: Number(level), count: count === "No" ? 0 : Number(count.replaceAll(",", "")),
  })).sort((a, b) => a.date.localeCompare(b.date));
}

export function recentMonths(days: Day[]) {
  if (!days.length) return [];
  const start = new Date(days[days.length - 1].date);
  start.setUTCMonth(start.getUTCMonth() - 1, 1);
  const cutoff = start.toISOString().slice(0, 10);
  return days.filter(day => day.date >= cutoff);
}

export async function getCalendar(username: string) {
  try {
    const response = await fetch(`https://github.com/users/${username}/contributions`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return [];
    const days = parseCalendar(await response.text());
    return days.length >= 365 ? recentMonths(days) : [];
  } catch {
    return [];
  }
}
