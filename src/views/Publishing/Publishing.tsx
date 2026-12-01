"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { monthOf, type IMonth } from "@/utils/date";
import { useComposer } from "./ComposerContext";
import { CreatePostButton, MonthCalendar } from "./components";

/**
 * "Create post" tab of Publishing: a full-page month calendar. The toolbar button or a click on a day opens the
 * shared composer (ComposerContext). The calendar is empty until the posts API exists: nothing here pretends a
 * post was scheduled or published.
 */
export default function Publishing() {
  const { today, openComposer } = useComposer();
  const [month, setMonth] = useState<IMonth | null>(null);
  const visibleMonth = month ?? (today ? monthOf(today) : null);

  return (
    <div className="flex flex-1 flex-col gap-4">
      <p className="flex items-start gap-2.5 rounded-xl border border-brand-line bg-brand-soft px-4 py-3 text-[13.5px] leading-normal text-subtle">
        <Icon name="calendar" size={17} className="mt-0.5 shrink-0 text-brand-fg" />
        <span>
          <strong className="font-semibold text-ink">Nothing scheduled yet.</strong> Scheduled and published posts will appear on this calendar once
          account connections are live.
        </span>
      </p>

      {visibleMonth && today ? (
        <MonthCalendar month={visibleMonth} today={today} onMonthChange={setMonth} onCreate={openComposer} actions={<CreatePostButton size="sm" />} />
      ) : (
        <div aria-hidden="true" className="flex-1 animate-pulse rounded-2xl border border-edge bg-card" />
      )}
    </div>
  );
}
