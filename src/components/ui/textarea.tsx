import * as React from "react"
import { cn } from "cn"

/** Multi-line input, styled like `Input`. */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "min-h-32 w-full min-w-0 resize-y rounded-xl border border-input bg-card px-3.5 py-3 text-[15px] leading-relaxed shadow-xs transition-colors outline-none hover:border-line-strong placeholder:text-faint/70 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-brand-soft disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:hover:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
