"use client"

import * as React from "react"
import { EllipsisVerticalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Spinner } from "@/components/ui/spinner"

type RowAction = {
  label: string
  /** The question asked before the action runs. */
  confirm: string
  /**
   * Fails by throwing or by returning `{ error }`. Server actions should return
   * the message, because Next.js hides thrown messages in production.
   */
  run: () => Promise<void | { error?: string }>
  destructive?: boolean
  disabled?: boolean
}

function RowActions({
  label = "Thao tác",
  actions,
  cancelLabel = "Huỷ",
  errorMessage = "Thao tác thất bại.",
  pendingLabel = "Đang xử lý",
}: {
  /** Accessible name of the menu button, such as "Thao tác với a@b.com". */
  label?: string
  actions: RowAction[]
  cancelLabel?: string
  /** Shown when the error has no message or was thrown on the server. */
  errorMessage?: string
  pendingLabel?: string
}) {
  const [action, setAction] = React.useState<RowAction>()
  const [open, setOpen] = React.useState(false)
  const [error, setError] = React.useState<string>()
  const [pending, startTransition] = React.useTransition()
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const cancelRef = React.useRef<HTMLButtonElement>(null)
  const confirmRef = React.useRef<HTMLButtonElement>(null)

  function ask(next: RowAction) {
    setAction(next)
    setError(undefined)
    setOpen(true)
  }

  function confirm(current: RowAction) {
    setError(undefined)
    startTransition(async () => {
      try {
        const result = await current.run()
        if (result?.error) setError(result.error)
        else setOpen(false)
      } catch (thrown) {
        // redirect() and notFound() reach the router as thrown errors.
        const digest = (thrown as { digest?: unknown } | null)?.digest
        if (typeof digest === "string" && digest.startsWith("NEXT_")) {
          throw thrown
        }
        // Any other digest marks a server error, whose message is not for users.
        setError(
          (!digest && thrown instanceof Error && thrown.message) || errorMessage
        )
      }
    })
  }

  return (
    <>
      {actions.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger
            ref={triggerRef}
            render={
              <Button variant="ghost" size="icon-sm" aria-label={label} />
            }
          >
            <EllipsisVerticalIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-auto min-w-40">
            <DropdownMenuGroup>
              {actions.map((item) => (
                <DropdownMenuItem
                  key={item.label}
                  variant={item.destructive ? "destructive" : "default"}
                  disabled={item.disabled}
                  onClick={() => ask(item)}
                >
                  {item.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      <Dialog
        open={open}
        disablePointerDismissal={pending || action?.destructive}
        onOpenChange={(next, details) => {
          if (pending) details.cancel()
          else setOpen(next)
        }}
      >
        <DialogContent
          role={action?.destructive ? "alertdialog" : "dialog"}
          showCloseButton={false}
          initialFocus={action?.destructive ? cancelRef : confirmRef}
          finalFocus={triggerRef}
        >
          <DialogHeader>
            <DialogTitle>{action?.label}</DialogTitle>
            <DialogDescription>{action?.confirm}</DialogDescription>
          </DialogHeader>
          {error && (
            <p role="alert" className="text-caption leading-snug text-destructive">
              {error}
            </p>
          )}
          <DialogFooter>
            <Button
              ref={cancelRef}
              variant="outline"
              disabled={pending}
              onClick={() => setOpen(false)}
            >
              {cancelLabel}
            </Button>
            <Button
              ref={confirmRef}
              variant={action?.destructive ? "destructive" : "default"}
              aria-busy={pending || undefined}
              disabled={pending}
              focusableWhenDisabled
              onClick={() => action && confirm(action)}
            >
              {pending && <Spinner aria-label={pendingLabel} />}
              {action?.label}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export { RowActions, type RowAction }
