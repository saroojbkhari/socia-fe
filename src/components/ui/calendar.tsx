"use client"

import * as React from "react"
import { DayPicker, type ChevronProps } from "@daypicker/react"
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react"
import { cn } from "cn"

function Chevron({ orientation, className }: ChevronProps) {
  const Icon = { left: ChevronLeft, right: ChevronRight, up: ChevronUp, down: ChevronDown }[orientation ?? "right"]
  return <Icon size={16} strokeWidth={2.2} className={className} />
}

/** Month calendar (DayPicker), styled with the Socia tokens. Accepts every DayPicker prop. */
function Calendar({ className, classNames, showOutsideDays = true, ...props }: React.ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("select-none", className)}
      classNames={{
        root: "relative",
        months: "flex flex-col gap-4",
        month: "flex flex-col gap-3",
        nav: "absolute inset-x-0 top-0 flex items-center justify-between",
        button_previous:
          "inline-flex size-8 items-center justify-center rounded-lg text-subtle transition-colors hover:bg-chip hover:text-ink disabled:pointer-events-none disabled:opacity-30",
        button_next:
          "inline-flex size-8 items-center justify-center rounded-lg text-subtle transition-colors hover:bg-chip hover:text-ink disabled:pointer-events-none disabled:opacity-30",
        month_caption: "flex h-8 items-center justify-center",
        caption_label: "font-display text-[14.5px] font-semibold text-ink",
        month_grid: "w-full border-collapse",
        weekdays: "flex",
        weekday: "w-9 pb-1 text-[11px] font-semibold tracking-[0.04em] text-faint uppercase",
        week: "mt-0.5 flex",
        day: "size-9 p-0 text-center text-[13.5px]",
        day_button:
          "inline-flex size-9 items-center justify-center rounded-full font-medium text-ink tabular-nums transition-colors hover:bg-brand-soft hover:text-brand-fg focus-visible:outline-2 focus-visible:outline-brand",
        today: "[&>button]:font-bold [&>button]:text-brand-fg [&>button]:ring-1 [&>button]:ring-brand-line [&>button]:ring-inset",
        selected:
          "[&>button]:bg-brand [&>button]:text-white [&>button]:shadow-xs [&>button]:ring-0 [&>button]:hover:bg-brand-600 [&>button]:hover:text-white",
        outside: "[&>button]:text-faint/50",
        disabled: "[&>button]:pointer-events-none [&>button]:text-faint/40 [&>button]:line-through [&>button]:decoration-faint/30",
        hidden: "invisible",
        ...classNames,
      }}
      components={{ Chevron }}
      {...props}
    />
  )
}

export { Calendar }
