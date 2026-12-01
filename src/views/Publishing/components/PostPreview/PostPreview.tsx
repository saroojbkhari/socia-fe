"use client";

import { useState } from "react";
import { Eye } from "lucide-react";
import PlatformIcon from "@/components/PlatformIcon";
import { PLATFORM_BY_ID } from "@/constants/platforms";
import type { TPlatform } from "@/typings/social";
import { cn } from "@/utils/common";
import { NETWORK_PREVIEW } from "./networks";
import type { IPreviewProps } from "./parts";

/** Live preview of the post on each selected network, one tab per network. */
export default function PostPreview({ platforms, ...post }: IPreviewProps & { platforms: TPlatform[] }) {
  const [picked, setPicked] = useState<TPlatform | null>(null);
  // Follow the selection: if the picked network was deselected, show the first selected one.
  const active = picked && platforms.includes(picked) ? picked : platforms[0];

  if (!active)
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-line-strong px-8 py-16 text-center">
        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-card text-faint ring-1 ring-line ring-inset">
          <Eye size={19} />
        </span>
        <p className="text-sm font-semibold text-ink">No network selected</p>
        <p className="max-w-[260px] text-[13px] text-faint">Pick networks under &ldquo;Post to&rdquo; to see how your post will look on each one.</p>
      </div>
    );

  const Preview = NETWORK_PREVIEW[active];
  return (
    <div className="flex flex-col gap-4">
      {/* One row: the active tab shows its name, the others just their icon (name in the tooltip and for screen readers). */}
      <div role="tablist" aria-label="Preview network" className="flex gap-1 self-start rounded-xl bg-chip p-1">
        {platforms.map((id) => {
          const selected = id === active;
          const name = PLATFORM_BY_ID[id].name;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`preview-tab-${id}`}
              aria-selected={selected}
              aria-controls="preview-panel"
              aria-label={selected ? undefined : name}
              title={selected ? undefined : name}
              onClick={() => setPicked(id)}
              className={cn(
                "inline-flex h-8 items-center justify-center gap-1.5 rounded-lg text-[12.5px] whitespace-nowrap transition-colors",
                selected
                  ? "bg-card px-3 font-semibold text-ink shadow-[0_1px_2px_rgba(16,18,27,0.1)]"
                  : "w-8 text-subtle grayscale hover:bg-card/60 hover:grayscale-0",
              )}
            >
              <PlatformIcon platform={id} size={selected ? 13 : 15} />
              {selected && name}
            </button>
          );
        })}
      </div>
      <div id="preview-panel" role="tabpanel" aria-labelledby={`preview-tab-${active}`} className="mx-auto w-full max-w-[400px]">
        <Preview {...post} />
      </div>
      <p className="text-center text-[11.5px] text-faint">Approximate preview. Each network may display it slightly differently.</p>
    </div>
  );
}
