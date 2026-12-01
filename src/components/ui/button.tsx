import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-[11px] border border-transparent bg-clip-padding text-center font-semibold whitespace-nowrap transition-all outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/40 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        /** The one main action in a view (brand indigo). */
        default: "bg-primary text-primary-foreground shadow-xs hover:bg-brand-600",
        /** Strong secondary action (ink). */
        dark: "bg-ink text-on-ink hover:bg-ink-700",
        /** Default secondary action: quiet, bordered. */
        outline: "border-line-strong bg-card text-foreground shadow-xs hover:bg-surface aria-expanded:bg-muted",
        /** Outline for dark backgrounds (footer CTA). */
        night: "border-night-edge bg-transparent text-white hover:bg-white/8",
        /** Main action on brand-coloured backgrounds (header, brand CTA, featured plan). */
        inverse: "bg-white text-brand-600 shadow-xs hover:bg-brand-soft focus-visible:ring-white/60",
        /** Secondary action on brand-coloured backgrounds. */
        "inverse-outline": "border-white/40 bg-white/5 text-white hover:bg-white/12 focus-visible:ring-white/60",
        secondary: "bg-secondary text-secondary-foreground hover:bg-hair",
        /** Low-priority / inline action: text only. */
        ghost: "text-brand-fg hover:bg-brand-soft aria-expanded:bg-muted",
        destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:ring-destructive/20",
        link: "text-brand-fg underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-[18px] text-[14.5px]",
        sm: "h-9 rounded-[9px] px-3 text-[13px]",
        lg: "h-12 rounded-xl px-[22px] text-[15px]",
        /** Marketing hero CTAs. */
        xl: "h-12 rounded-xl px-[22px] text-[15px]",
        icon: "size-11",
        "icon-sm": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
