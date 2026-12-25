import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

/** A person in a table row or a menu: avatar, name and a secondary line. */
function Identity({
  name,
  secondary,
  image,
  self,
  selfLabel = "(bạn)",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** A display name or an email address. Its first letters fill the avatar. */
  name: string
  secondary?: string
  image?: string
  /** Marks the signed-in user. */
  self?: boolean
  selfLabel?: string
}) {
  return (
    <div
      data-slot="identity"
      className={cn("flex min-w-0 items-center gap-3 text-left", className)}
      {...props}
    >
      <Avatar>
        {image && <AvatarImage src={image} alt="" />}
        <AvatarFallback aria-hidden className="uppercase">
          {/* By code point: half an emoji breaks hydration. */}
          {Array.from(name).slice(0, 2).join("")}
        </AvatarFallback>
      </Avatar>
      {/* A table column would otherwise shrink to the avatar on narrow screens. */}
      <div className="grid min-w-0 leading-tight in-data-[slot=table-cell]:min-w-40">
        <span className="truncate font-medium" title={name}>
          {name}
          {self && (
            <span className="font-normal text-muted-foreground"> {selfLabel}</span>
          )}
        </span>
        {secondary && (
          <span
            className="truncate text-caption leading-snug text-muted-foreground"
            title={secondary}
          >
            {secondary}
          </span>
        )}
      </div>
    </div>
  )
}

export { Identity }
