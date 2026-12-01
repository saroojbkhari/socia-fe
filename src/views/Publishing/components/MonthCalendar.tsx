import type { ReactNode } from "react";
import Icon from "@/components/Icon";
import { cn } from "@/utils/common";
import { WEEKDAYS, addMonths, longDayLabel, monthGrid, monthLabel, monthOf, type DayKey, type IMonth } from "@/utils/date";

const navBtn =
  "inline-flex size-9 items-center justify-center rounded-[10px] border border-edge bg-card text-subtle shadow-xs transition-colors hover:bg-surface hover:text-ink";

/**
 * Month view of the publishing calendar. Today and future days are buttons that open the composer for that day;
 * past days are plain cells. Posts will render inside the day cells once the posts API exists.
 */
export default function MonthCalendar({
  month,
  today,
  onMonthChange,
  onCreate,
  actions,
}: {
  month: IMonth;
  today: DayKey;
  onMonthChange: (month: IMonth) => void;
  onCreate: (day: DayKey) => void;
  /** Extra controls at the end of the toolbar (e.g. "Create post"). */
  actions?: ReactNode;
}) {
  const days = monthGrid(month);

  return (
    <section aria-labelledby="calendar-month" className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-edge bg-card shadow-xs">
      <div className="flex flex-wrap items-center gap-3 border-b border-hair px-4 py-3 sm:px-5">
        <h2 id="calendar-month" aria-live="polite" className="font-display text-lg font-semibold tracking-[-0.01em] text-ink">
          {monthLabel(month)}
        </h2>
        <div className="ml-auto flex items-center gap-1.5">
          <button type="button" onClick={() => onMonthChange(addMonths(month, -1))} aria-label="Previous month" className={navBtn}>
            <Icon name="chevronLeft" size={17} />
          </button>
          <button
            type="button"
            onClick={() => onMonthChange(monthOf(today))}
            className="inline-flex h-9 items-center rounded-[10px] border border-edge bg-card px-3 text-[13px] font-semibold text-ink shadow-xs transition-colors hover:bg-surface"
          >
            Today
          </button>
          <button type="button" onClick={() => onMonthChange(addMonths(month, 1))} aria-label="Next month" className={navBtn}>
            <Icon name="chevronRight" size={17} />
          </button>
        </div>
        {actions}
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[640px]">
          <div className="grid grid-cols-7 border-b border-hair bg-surface-2 text-[11px] font-semibold tracking-[0.06em] text-faint uppercase">
            {WEEKDAYS.map((d) => (
              <span key={d} className="px-3 py-2">
                {d}
              </span>
            ))}
          </div>
          <ol className="grid grid-cols-7 grid-rows-6">
            {days.map((d, i) => {
              const isToday = d.key === today;
              const isPast = d.key < today;
              const label = (
                <span
                  className={cn(
                    "inline-flex size-7 items-center justify-center rounded-full text-[13px] tabular-nums",
                    isToday ? "bg-brand font-semibold text-white" : d.inMonth ? "font-medium text-ink" : "text-faint/70",
                  )}
                >
                  {d.day}
                </span>
              );
              const cell = cn(
                "flex h-full min-h-[104px] w-full flex-col items-start gap-1 border-hair p-2 text-left lg:min-h-[122px]",
                (i + 1) % 7 !== 0 && "border-r",
                i < 35 && "border-b",
                !d.inMonth && "bg-surface-2/70",
              );

              return (
                <li key={d.key}>
                  {isPast ? (
                    <div className={cell}>{label}</div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onCreate(d.key)}
                      aria-label={`Create a post for ${longDayLabel(d.key)}`}
                      className={cn(cell, "group cursor-pointer transition-colors hover:bg-brand-soft/60 focus-visible:-outline-offset-2")}
                    >
                      {label}
                      <span
                        aria-hidden="true"
                        className="mt-auto inline-flex items-center gap-1 self-stretch rounded-lg border border-dashed border-brand-line px-2 py-1 text-[12px] font-semibold text-brand-fg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                      >
                        <Icon name="plus" size={13} strokeWidth={2.4} />
                        Post
                      </span>
                    </button>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
