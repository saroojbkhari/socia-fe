"use client";

import { createContext, use, useCallback, useState, type ReactNode } from "react";
import useToday from "@/hooks/useToday";
import type { DayKey } from "@/utils/date";
import CreatePostDialog from "./components/CreatePostDialog";

interface IComposer {
  /** Opens the "Create post" composer, scheduled for `day` (default: today). */
  openComposer: (day?: DayKey | null) => void;
  /** Today in the browser; null on the server and before hydration. */
  today: DayKey | null;
}

const ComposerContext = createContext<IComposer | null>(null);

/**
 * One composer for every publishing page (rendered by the /publishing layout), so "Create post" works the same
 * from the calendar, Scheduled posts, Drafts or Analytics.
 */
export function ComposerProvider({ children }: { children: ReactNode }) {
  const today = useToday();
  const [state, setState] = useState<{ open: boolean; day: DayKey | null }>({ open: false, day: null });
  const openComposer = useCallback((day?: DayKey | null) => setState({ open: true, day: day ?? null }), []);

  return (
    <ComposerContext value={{ openComposer, today }}>
      {children}
      {today && (
        <CreatePostDialog open={state.open} onOpenChange={(open) => setState((s) => ({ ...s, open }))} day={state.day ?? today} today={today} />
      )}
    </ComposerContext>
  );
}

export function useComposer(): IComposer {
  const composer = use(ComposerContext);
  if (!composer) throw new Error("useComposer must be used inside <ComposerProvider> (the Publishing layout).");
  return composer;
}
