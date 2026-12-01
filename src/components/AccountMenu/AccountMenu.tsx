"use client";

import useLogout from "@/hooks/auth/useLogout";
import useSession from "@/hooks/auth/useSession";
import Icon from "@/components/Icon";
import type { TRole } from "@/typings/auth";
import { cn } from "@/utils/common";

/** UI labels for the backend's role values. */
const ROLE_LABEL: Record<TRole, string> = {
  owner: "Owner",
  admin: "Admin",
  manager: "Manager",
  editor: "Editor",
  support_agent: "Support agent",
};

const itemClass =
  "flex min-h-10 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 text-left text-[13.5px] font-medium text-subtle hover:bg-chip hover:text-ink";

/** Initials of the name, or of the email when the user hasn't given a name yet. */
function initials(name?: string | null) {
  if (!name) return "?";
  if (name.includes("@")) return name[0].toUpperCase();
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? (parts.at(-1)?.[0] ?? "") : "")).toUpperCase() || "?";
}

/**
 * The signed-in user, and log out. A button, not a link: logging out changes state,
 * so it must never be a GET a prefetch could trigger. A native <details> keeps it accessible with no extra library.
 * `compact`: avatar only. `placement`: where the menu opens (default: below when compact, above otherwise;
 * "right" for the icon rail).
 */
export default function AccountMenu({ compact = false, placement = compact ? "down" : "up" }: { compact?: boolean; placement?: "down" | "up" | "right" }) {
  const { user } = useSession();
  const { logout } = useLogout();
  /** Sign-up doesn't ask for a name, so fall back to the email. */
  const displayName = user?.name || user?.email;

  return (
    <details className="group relative">
      <summary
        aria-label={compact ? "Account" : undefined}
        className={cn(
          "flex cursor-pointer list-none items-center gap-2.5 rounded-lg [&::-webkit-details-marker]:hidden",
          compact ? "size-11 justify-center" : "min-h-12 w-full px-2 hover:bg-chip",
        )}
      >
        <span aria-hidden="true" className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-tint text-xs font-semibold text-brand-fg">
          {initials(displayName)}
        </span>
        {!compact && (
          <>
            <span className="min-w-0 flex-1 leading-[1.3]">
              <span className="block truncate text-[13px] font-semibold text-ink">{displayName ?? "Account"}</span>
              {user && <span className="block text-[11.5px] text-faint">{ROLE_LABEL[user.role] ?? user.role}</span>}
            </span>
            <Icon name="chevron" size={15} className="rotate-180 text-faint transition-transform group-open:rotate-0" />
          </>
        )}
      </summary>
      <div
        className={cn(
          "absolute z-40 rounded-xl border border-edge bg-card p-1 shadow-pop",
          { down: "top-full right-0 mt-2 w-60", up: "bottom-full left-0 mb-2 w-full", right: "bottom-0 left-full ml-3 w-64" }[placement],
        )}
      >
        {compact && user && (
          <p className="border-b border-hair px-2.5 pt-1.5 pb-2.5 text-[13px] leading-[1.3]">
            <span className="block truncate font-semibold text-ink">{displayName}</span>
            <span className="block text-[11.5px] text-faint">{ROLE_LABEL[user.role] ?? user.role}</span>
          </p>
        )}
        <button type="button" onClick={logout} className={itemClass}>
          <Icon name="logout" size={17} className="text-faint" />
          Log out
        </button>
      </div>
    </details>
  );
}
