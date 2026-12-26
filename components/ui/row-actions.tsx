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
  /** Names the action in `openAction`. The default is `label`. */
  id?: string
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

const idOf = ({ id, label }: RowAction) => id ?? label

// Long labels wrap instead of leaving the dialog.
const dialogButton =
  "h-auto min-h-9 py-1 max-w-full shrink whitespace-normal wrap-anywhere"

function RowActions({
  label = "Thao tác",
  actions,
  cancelLabel = "Huỷ",
  errorMessage = "Thao tác thất bại.",
  pendingLabel = "Đang xử lý",
  openAction,
  onOpenActionChange,
}: {
  /** Accessible name of the menu button, such as "Thao tác với a@b.com". */
  label?: string
  actions: RowAction[]
  cancelLabel?: string
  /** Shown when the error has no message or was thrown on the server. */
  errorMessage?: string
  pendingLabel?: string
  /**
   * The action whose dialog is open, by `id`, or null for none. Opens a dialog
   * from outside the menu. Leave it out to let the component keep this state.
   */
  openAction?: string | null
  /** Called when a dialog should open, and with null when it should close. */
  onOpenActionChange?: (id: string | null) => void
}) {
  const [ownId, setOwnId] = React.useState<string | null>(null)
  const openId = openAction === undefined ? ownId : openAction
  const [seenId, setSeenId] = React.useState<string | null>(null)
  // Kept while the dialog closes, and when `actions` changes under an open dialog.
  const [action, setAction] = React.useState<RowAction>()
  const [error, setError] = React.useState<string>()
  const [pending, startTransition] = React.useTransition()
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const cancelRef = React.useRef<HTMLButtonElement>(null)
  const confirmRef = React.useRef<HTMLButtonElement>(null)
  const fromMenu = React.useRef(false)

  const isShown = openId !== null && !!action && idOf(action) === openId
  if (openId !== seenId || (openId !== null && !isShown)) {
    const next = actions.find((item) => idOf(item) === openId && !item.disabled)
    if (openId !== seenId) setSeenId(openId)
    if (next) {
      setAction(next)
      setError(undefined)
    } else if (openId !== seenId && openId !== null) setAction(undefined)
  }

  function change(id: string | null) {
    setOwnId(id)
    onOpenActionChange?.(id)
  }

  function confirm(current: RowAction) {
    setError(undefined)
    startTransition(async () => {
      try {
        const result = await current.run()
        if (result?.error) setError(result.error)
        else change(null)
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
                  key={idOf(item)}
                  variant={item.destructive ? "destructive" : "default"}
                  disabled={item.disabled}
                  onClick={() => {
                    fromMenu.current = true
                    change(idOf(item))
                  }}
                >
                  {item.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      <Dialog
        open={isShown}
        disablePointerDismissal={pending || action?.destructive}
        onOpenChange={(next, details) => {
          if (pending) details.cancel()
          else if (!next) change(null)
        }}
      >
        <DialogContent
          role={action?.destructive ? "alertdialog" : "dialog"}
          showCloseButton={false}
          initialFocus={action?.destructive ? cancelRef : confirmRef}
          // Opened from outside, focus goes back to where it was, not to this menu.
          finalFocus={() => {
            const target = fromMenu.current ? triggerRef.current : null
            fromMenu.current = false
            return target ?? true
          }}
        >
          <DialogHeader>
            <DialogTitle className="wrap-anywhere">{action?.label}</DialogTitle>
            <DialogDescription className="wrap-anywhere">
              {action?.confirm}
            </DialogDescription>
          </DialogHeader>
          {error && (
            <p role="alert" className="text-caption leading-snug wrap-anywhere text-destructive">
              {error}
            </p>
          )}
          <DialogFooter>
            <Button
              ref={cancelRef}
              variant="outline"
              disabled={pending}
              onClick={() => change(null)}
            >
              {cancelLabel}
            </Button>
            <Button
              ref={confirmRef}
              variant={action?.destructive ? "destructive" : "default"}
              className={dialogButton}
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
