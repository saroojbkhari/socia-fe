"use client";

import { useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Bold, Eye, ImagePlus, Italic, RemoveFormatting, Strikethrough, Underline } from "lucide-react";
import Icon from "@/components/Icon";
import { cn } from "@/utils/common";
import { clearStyles, isStyleMark, toggleStyle, type TTextStyle } from "@/utils/textStyle";
import { MAX_MEDIA, type TMediaItem } from "../postSchema";

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);
const mod = isMac ? "⌘" : "Ctrl+";

const TOOLS: { style: TTextStyle; label: string; key?: string; icon: ReactNode }[] = [
  { style: "bold", label: "Bold", key: "b", icon: <Bold size={16} strokeWidth={2.4} /> },
  { style: "italic", label: "Italic", key: "i", icon: <Italic size={16} strokeWidth={2.2} /> },
  { style: "underline", label: "Underline", key: "u", icon: <Underline size={16} strokeWidth={2.2} /> },
  { style: "strike", label: "Strikethrough", icon: <Strikethrough size={16} strokeWidth={2.2} /> },
];

const toolBtn =
  "inline-flex size-8 items-center justify-center rounded-lg text-subtle transition-colors hover:bg-chip hover:text-ink disabled:pointer-events-none disabled:opacity-40";

/**
 * Caption box with a formatting toolbar and the post's media inside it. Images and videos can be added from the
 * toolbar, the "+" tile, by pasting, or by dropping files on the box. Formatting is Unicode (see utils/textStyle),
 * so what you see is exactly the plain text the networks receive.
 */
export default function CaptionEditor({
  value,
  onChange,
  onBlur,
  media,
  onAddFiles,
  onRemoveFile,
  invalid,
  describedBy,
}: {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  media: TMediaItem[];
  onAddFiles: (files: File[]) => void;
  onRemoveFile: (id: string) => void;
  invalid?: boolean;
  describedBy?: string;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  /** Selection to restore after a formatting change re-renders the text. */
  const pendingSelection = useRef<[number, number] | null>(null);
  const [dragging, setDragging] = useState(false);
  const canAddMedia = media.length < MAX_MEDIA;

  useLayoutEffect(() => {
    const el = textareaRef.current;
    if (el && pendingSelection.current) {
      el.setSelectionRange(...pendingSelection.current);
      pendingSelection.current = null;
    }
  }, [value]);

  /** Formats the selection (or the word at the cursor when nothing is selected). */
  const format = (transform: (text: string) => string) => {
    const el = textareaRef.current;
    if (!el) return;
    let start = el.selectionStart;
    let end = el.selectionEnd;
    if (start === end) {
      while (start > 0 && !/\s/.test(value[start - 1])) start--;
      while (end < value.length && !/\s/.test(value[end])) end++;
    }
    while (isStyleMark(value[end])) end++; // keep a character's marks with it
    if (start === end) return;
    const next = transform(value.slice(start, end));
    pendingSelection.current = [start, start + next.length];
    onChange(value.slice(0, start) + next + value.slice(end));
    el.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (!(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return;
    const tool = TOOLS.find((t) => t.key === e.key.toLowerCase());
    if (!tool) return;
    e.preventDefault();
    format((t) => toggleStyle(t, tool.style));
  };

  const filesFrom = (list: FileList | null | undefined) =>
    [...(list ?? [])].filter((f) => f.type.startsWith("image/") || f.type.startsWith("video/"));

  return (
    <div
      onDragOver={(e) => {
        if (!canAddMedia || !e.dataTransfer.types.includes("Files")) return;
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false);
      }}
      onDrop={(e) => {
        const files = filesFrom(e.dataTransfer.files);
        setDragging(false);
        if (!files.length) return;
        e.preventDefault();
        onAddFiles(files);
      }}
      className={cn(
        "relative flex min-h-[300px] flex-1 flex-col overflow-hidden rounded-2xl border bg-card shadow-xs transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-brand-soft",
        invalid ? "border-destructive" : "border-input hover:border-line-strong",
      )}
    >
      <div role="toolbar" aria-label="Caption formatting" aria-controls="caption" className="flex flex-wrap items-center gap-0.5 border-b border-hair bg-surface-2 px-2 py-1.5">
        {TOOLS.map((t) => (
          <button
            key={t.style}
            type="button"
            title={t.key ? `${t.label} (${mod}${t.key.toUpperCase()})` : t.label}
            aria-label={t.label}
            onMouseDown={(e) => e.preventDefault() /* keep the text selection */}
            onClick={() => format((text) => toggleStyle(text, t.style))}
            className={toolBtn}
          >
            {t.icon}
          </button>
        ))}
        <button
          type="button"
          title="Clear formatting"
          aria-label="Clear formatting"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => format(clearStyles)}
          className={toolBtn}
        >
          <RemoveFormatting size={16} strokeWidth={2.2} />
        </button>
        <span aria-hidden="true" className="mx-1.5 h-5 w-px bg-line" />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={!canAddMedia}
          className={cn(toolBtn, "w-auto gap-1.5 px-2 text-[13px] font-semibold")}
        >
          <ImagePlus size={16} strokeWidth={2.2} />
          Add image or video
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*,video/*"
          multiple
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            onAddFiles(filesFrom(e.target.files));
            e.target.value = "";
          }}
          className="hidden"
        />
        <span className="ml-auto hidden pr-1.5 text-[12px] text-faint sm:inline">Formatting shows on every network</span>
      </div>

      <textarea
        ref={textareaRef}
        id="caption"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        onPaste={(e) => {
          const files = filesFrom(e.clipboardData.files);
          if (!files.length || !canAddMedia) return;
          e.preventDefault();
          onAddFiles(files);
        }}
        placeholder="What would you like to share? Paste or drop images here too."
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className="min-h-[160px] w-full flex-1 resize-none bg-transparent px-4 py-3.5 text-[15px] leading-relaxed text-ink outline-none placeholder:text-faint/70"
      />

      {/* Media, inside the box */}
      <div className="flex flex-wrap items-center gap-4 px-4 pt-2 pb-4">
        {media.map((m) => (
          <div key={m.id} className="relative size-14">
            <div className="size-full overflow-hidden rounded-lg border border-edge bg-surface">
              {m.kind === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element -- local blob: preview, next/image can't optimise it
                <img src={m.url} alt={m.name} className="size-full object-cover" />
              ) : (
                <video src={m.url} muted playsInline preload="metadata" aria-label={m.name} className="size-full object-cover" />
              )}
            </div>
            {m.kind === "video" && (
              <span className="absolute right-1 bottom-1 rounded bg-night/75 px-1 text-[9px] leading-[14px] font-semibold text-white">Video</span>
            )}
            <a
              href={m.url}
              target="_blank"
              rel="noreferrer"
              title="Open preview"
              aria-label={`Preview ${m.name}`}
              className="absolute -top-1.5 -left-1.5 inline-flex size-5 items-center justify-center rounded-full bg-brand text-white shadow-xs ring-2 ring-card hover:bg-brand-600"
            >
              <Eye size={11} strokeWidth={2.6} />
            </a>
            <button
              type="button"
              onClick={() => onRemoveFile(m.id)}
              title="Remove"
              aria-label={`Remove ${m.name}`}
              className="absolute -top-1.5 -right-1.5 inline-flex size-5 items-center justify-center rounded-full bg-[#E5484D] text-white shadow-xs ring-2 ring-card hover:bg-danger"
            >
              <Icon name="x" size={11} strokeWidth={3} />
            </button>
          </div>
        ))}
        {canAddMedia && (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            aria-label="Add image or video"
            className="inline-flex size-14 items-center justify-center rounded-lg border border-dashed border-dash text-faint transition-colors hover:border-brand-line hover:bg-brand-soft hover:text-brand-fg"
          >
            <Icon name="plus" size={18} />
          </button>
        )}
      </div>

      {dragging && (
        <div className="pointer-events-none absolute inset-1 flex items-center justify-center rounded-xl border-2 border-dashed border-brand bg-brand-soft/85 text-sm font-semibold text-brand-fg">
          Drop images or videos to add them
        </div>
      )}
    </div>
  );
}
