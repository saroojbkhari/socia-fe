"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDays } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/utils/common";
import { fromDayKey, toDayKey, type DayKey } from "@/utils/date";

/** Times offered in the list (every 15 minutes), as "HH:mm". */
const SLOTS = Array.from({ length: 96 }, (_, i) => `${String(Math.floor(i / 4)).padStart(2, "0")}:${String((i % 4) * 15).padStart(2, "0")}`);

const timeLabel = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(new Date(2000, 0, 1, h, m));
};
const dayLabel = (day: DayKey) =>
  new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }).format(fromDayKey(day));

/** "HH:mm" of right now, for disabling past times today. */
const nowHHmm = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

/**
 * Date + time in one control: a chip that opens a calendar and a list of times.
 * `value` / `onChange` use the datetime-local format, "YYYY-MM-DDTHH:mm", in the viewer's time zone.
 * Days before `minDay` and times already past today are disabled.
 */
export default function DateTimePicker({
  id,
  value,
  onChange,
  onBlur,
  minDay,
  invalid,
  describedBy,
  label = "Schedule date and time",
}: {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  minDay: DayKey;
  invalid?: boolean;
  describedBy?: string;
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  const [day = minDay, time = "09:00"] = value ? value.split("T") : [];
  const listRef = useRef<HTMLDivElement>(null);
  const isMinDay = day === minDay;
  const now = isMinDay ? nowHHmm() : "";
  const isPast = (slot: string) => isMinDay && slot <= now;

  // Bring the chosen time into view when the picker opens.
  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => {
      listRef.current?.querySelector<HTMLElement>("[aria-pressed=true]")?.scrollIntoView({ block: "center" });
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);

  const pickDay = (date: Date | undefined) => {
    if (!date) return;
    const nextDay = toDayKey(date);
    // Keep the time, unless it has already passed on the new day: then take the next free slot.
    const stillPast = nextDay === minDay && time <= nowHHmm();
    const nextTime = stillPast ? (SLOTS.find((s) => s > nowHHmm()) ?? "23:45") : time;
    onChange(`${nextDay}T${nextTime}`);
  };

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) onBlur?.();
      }}
    >
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          aria-label={`${label}: ${dayLabel(day)}, ${timeLabel(time)}`}
          aria-describedby={describedBy}
          className={cn(
            "inline-flex h-10 items-center gap-2 rounded-[10px] border bg-card pr-3 pl-3 text-[13.5px] font-semibold text-ink shadow-xs transition-colors hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand data-[state=open]:border-brand data-[state=open]:ring-3 data-[state=open]:ring-brand-soft",
            invalid ? "border-destructive" : "border-edge",
          )}
        >
          <CalendarDays size={16} className="shrink-0 text-brand-fg" />
          <span className="tabular-nums">{dayLabel(day)}</span>
          <span aria-hidden="true" className="h-4 w-px bg-line-strong" />
          <span className="tabular-nums">{timeLabel(time)}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" className="flex max-w-[calc(100vw-2rem)] flex-col sm:flex-row">
        <div className="p-3.5">
          <Calendar
            mode="single"
            required
            selected={fromDayKey(day)}
            onSelect={pickDay}
            defaultMonth={fromDayKey(day)}
            disabled={{ before: fromDayKey(minDay) }}
            startMonth={fromDayKey(minDay)}
            autoFocus
          />
        </div>
        <div className="flex flex-col border-t border-hair sm:w-[132px] sm:border-t-0 sm:border-l">
          <p className="px-3.5 pt-3.5 pb-2 text-[11px] font-semibold tracking-[0.04em] text-faint uppercase">Time</p>
          <div ref={listRef} role="group" aria-label="Time" className="flex max-h-[250px] flex-col gap-0.5 overflow-y-auto px-2 pb-2">
            {SLOTS.map((slot) => {
              const selected = slot === time;
              return (
                <button
                  key={slot}
                  type="button"
                  aria-pressed={selected}
                  disabled={isPast(slot)}
                  onClick={() => {
                    onChange(`${day}T${slot}`);
                    setOpen(false);
                    onBlur?.();
                  }}
                  className={cn(
                    "h-8 shrink-0 rounded-lg px-2.5 text-left text-[13px] tabular-nums transition-colors disabled:pointer-events-none disabled:text-faint/40",
                    selected ? "bg-brand font-semibold text-white" : "font-medium text-ink hover:bg-brand-soft hover:text-brand-fg",
                  )}
                >
                  {timeLabel(slot)}
                </button>
              );
            })}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
