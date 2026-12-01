/** Calendar helpers. Days are "YYYY-MM-DD" keys in the viewer's local time zone. */

export type DayKey = string;

const pad = (n: number) => String(n).padStart(2, "0");

export function toDayKey(date: Date): DayKey {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function fromDayKey(key: DayKey): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export interface IMonth {
  year: number;
  /** 0-11 */
  month: number;
}

export function monthOf(key: DayKey): IMonth {
  const date = fromDayKey(key);
  return { year: date.getFullYear(), month: date.getMonth() };
}

export function addMonths({ year, month }: IMonth, delta: number): IMonth {
  const date = new Date(year, month + delta, 1);
  return { year: date.getFullYear(), month: date.getMonth() };
}

export interface ICalendarDay {
  key: DayKey;
  day: number;
  inMonth: boolean;
}

/** Always 6 weeks (42 days), Sunday first, so the grid keeps the same height every month. */
export function monthGrid({ year, month }: IMonth): ICalendarDay[] {
  const first = new Date(year, month, 1);
  const start = new Date(year, month, 1 - first.getDay());
  return Array.from({ length: 42 }, (_, i) => {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    return { key: toDayKey(date), day: date.getDate(), inMonth: date.getMonth() === month };
  });
}

export const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const monthLabel = ({ year, month }: IMonth) =>
  new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(new Date(year, month, 1));

export const longDayLabel = (key: DayKey) =>
  new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(fromDayKey(key));
