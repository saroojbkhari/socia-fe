import { cn } from "@/utils/common";

const codeSizes = {
  xs: "h-[18px] min-w-[18px] rounded-[5px] px-[3px] text-[8.5px]",
  sm: "size-6 rounded-[7px] text-[10px]",
  md: "size-7 rounded-full text-[10.5px]",
  lg: "size-9 rounded-[10px] text-[11.5px]",
};

/** Platform code badge (FB, IG, …) in mono type: the design uses codes, not third-party logos. */
export default function PlatformCode({ code, size = "xs", className }: { code: string; size?: keyof typeof codeSizes; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center bg-chip font-mono leading-none font-semibold text-subtle",
        codeSizes[size],
        className,
      )}
    >
      {code}
    </span>
  );
}
