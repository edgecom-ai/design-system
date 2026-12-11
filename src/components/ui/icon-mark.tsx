import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// The glyph size is fixed per mark size and wins over a parent's icon sizing
// (an `ItemMedia` `icon` slot, a button), so a mark looks the same wherever it
// is placed.
const iconMarkVariants = cva(
  "inline-flex shrink-0 items-center justify-center [&>svg]:pointer-events-none [&>svg]:shrink-0",
  {
    variants: {
      tone: {
        indigo: "bg-identity-indigo text-identity-indigo-foreground",
        violet: "bg-identity-violet text-identity-violet-foreground",
        plum: "bg-identity-plum text-identity-plum-foreground",
        magenta: "bg-identity-magenta text-identity-magenta-foreground",
        copper: "bg-identity-copper text-identity-copper-foreground",
        umber: "bg-identity-umber text-identity-umber-foreground",
        olive: "bg-identity-olive text-identity-olive-foreground",
        pine: "bg-identity-pine text-identity-pine-foreground",
        slate: "bg-identity-slate text-identity-slate-foreground",
      },
      size: {
        sm: "size-5 rounded-sm [&>svg]:size-3!",
        default: "size-6 rounded-sm [&>svg]:size-3.5!",
        lg: "size-8 rounded-md [&>svg]:size-4.5!",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

type IconMarkTone = NonNullable<VariantProps<typeof iconMarkVariants>["tone"]>

function IconMark({
  className,
  tone,
  size = "default",
  ...props
}: Omit<React.ComponentProps<"span">, "aria-hidden"> &
  VariantProps<typeof iconMarkVariants> & { tone: IconMarkTone }) {
  return (
    <span
      data-slot="icon-mark"
      data-tone={tone}
      data-size={size}
      className={cn(iconMarkVariants({ tone, size, className }))}
      {...props}
      // Decorative: the title beside the mark names the product or area.
      aria-hidden="true"
    />
  )
}

export { IconMark, iconMarkVariants, type IconMarkTone }
