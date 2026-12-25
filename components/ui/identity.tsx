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
          {name.slice(0, 2)}
        </AvatarFallback>
      </Avatar>
      <div className="grid min-w-0 leading-tight">
        <span className="truncate font-medium">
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
