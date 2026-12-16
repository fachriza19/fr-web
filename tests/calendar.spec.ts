import { expect, test } from "@playwright/test";
import { parseCalendar, recentMonths } from "../app/calendar";

test("keeps two calendar months across New Year, not a fixed number of days", () => {
  const days = ["2025-11-30", "2025-12-01", "2025-12-31", "2026-01-31"]
    .map(date => ({ date, count: 1, level: 1 }));
  expect(recentMonths(days).map(day => day.date)).toEqual(["2025-12-01", "2025-12-31", "2026-01-31"]);
});

test("sorts GitHub's weekday rows into date order and preserves empty days", () => {
  const calendar = parseCalendar(`
    <td data-date="2026-01-11" data-level="3"></td>
    <tool-tip>12 contributions on January 11th.</tool-tip>
    <td data-date="2026-01-05" data-level="0"></td>
    <tool-tip>No contributions on January 5th.</tool-tip>
  `);
  expect(calendar).toEqual([
    { date: "2026-01-05", level: 0, count: 0 },
    { date: "2026-01-11", level: 3, count: 12 },
  ]);
});

test("does not report zero contributions when GitHub returns an error page", () => {
  expect(parseCalendar("<h1>Unavailable</h1>")).toEqual([]);
});
