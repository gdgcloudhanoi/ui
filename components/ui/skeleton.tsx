import { cn } from "@/lib/utils"

/** A placeholder block. Put `aria-busy` and a label on the region that is loading. */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn(
        "animate-pulse rounded-md bg-secondary forced-colors:bg-[GrayText] motion-reduce:animate-none",
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
