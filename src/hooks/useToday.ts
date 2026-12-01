import { useSyncExternalStore } from "react";
import { toDayKey, type DayKey } from "@/utils/date";

/** Re-check once a minute so "today" moves on at midnight. */
const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 60_000);
  return () => clearInterval(id);
};

/**
 * Today's date ("YYYY-MM-DD", local time) in the browser; `null` on the server.
 * Reading the clock only on the client keeps prerendering deterministic (cacheComponents) and avoids hydration mismatches.
 */
export default function useToday(): DayKey | null {
  return useSyncExternalStore(subscribe, () => toDayKey(new Date()), () => null);
}
