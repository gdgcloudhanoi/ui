"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { CircleAlertIcon, CircleCheckIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type ToastOptions = {
  /** Reusing the id of an open toast replaces its content. */
  id?: string
  description?: React.ReactNode
  /** Milliseconds until it closes by itself. 0 keeps it open. Errors default to 0. */
  timeout?: number
  onClose?: () => void
}

const manager = ToastPrimitive.createToastManager()

function show(
  type: "default" | "success" | "error",
  title: React.ReactNode,
  options?: ToastOptions
) {
  return manager.add({
    ...options,
    type,
    title,
    // Set even when missing, so that replacing a toast by id drops the old ones.
    description: options?.description,
    onClose: options?.onClose,
    // An error stays until it is dismissed, so nobody misses it.
    timeout: options?.timeout ?? (type === "error" ? 0 : undefined),
  })
}

/** Shows a notification in the `Toaster` and returns its id. Call it in the browser only. */
const toast = Object.assign(
  (title: React.ReactNode, options?: ToastOptions) =>
    show("default", title, options),
  {
    success: (title: React.ReactNode, options?: ToastOptions) =>
      show("success", title, options),
    error: (title: React.ReactNode, options?: ToastOptions) =>
      show("error", title, options),
    /** Closes one toast, or all of them without an id. */
    close: (id?: string) => manager.close(id),
  }
)

type ToasterProps = Omit<ToastPrimitive.Viewport.Props, "children"> & {
  /** Milliseconds until a toast closes by itself. Errors stay open. */
  timeout?: number
  /** Toasts shown at once. Older ones come back when newer ones close. */
  limit?: number
  /** Accessible name of the region. F6 moves the focus there. */
  label?: string
  closeLabel?: string
  successLabel?: string
  errorLabel?: string
}

function Toaster({ timeout = 5000, limit = 3, ...props }: ToasterProps) {
  return (
    <ToastPrimitive.Provider
      toastManager={manager}
      timeout={timeout}
      limit={limit}
    >
      <ToastList {...props} />
    </ToastPrimitive.Provider>
  )
}

function ToastList({
  label = "Thông báo",
  closeLabel = "Đóng thông báo",
  successLabel = "Thành công",
  errorLabel = "Lỗi",
  className,
  ...props
}: Omit<ToasterProps, "timeout" | "limit">) {
  const { toasts } = ToastPrimitive.useToastManager()

  return (
    <ToastPrimitive.Portal>
      <ToastPrimitive.Viewport
        data-slot="toast-viewport"
        aria-label={label}
        className={cn(
          // Above dialogs (z-50). Newest at the bottom, next to the edge. Scrolls when
          // several long messages are taller than the screen.
          "pointer-events-none fixed right-0 bottom-0 z-60 flex max-h-svh w-full flex-col-reverse gap-2 overflow-y-auto pt-4 pr-[max(1rem,env(safe-area-inset-right))] pb-[max(1rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] outline-none sm:w-104",
          className
        )}
        {...props}
      >
        {toasts.map((item) => (
          <ToastPrimitive.Root
            key={item.id}
            toast={item}
            data-slot="toast"
            swipeDirection="right"
            className="pointer-events-auto rounded-lg bg-popover text-base text-popover-foreground ring-1 ring-border forced-colors:outline-solid forced-colors:outline-1 transition-[opacity,translate,transform] duration-150 outline-none select-none focus-visible:ring-2 focus-visible:ring-ring forced-colors:focus-visible:outline-3 data-ending-style:opacity-0 data-ending-style:data-[swipe-direction=right]:translate-x-full data-limited:hidden data-starting-style:translate-y-2 data-starting-style:opacity-0 data-[type=error]:not-focus-visible:ring-destructive motion-reduce:transition-none"
          >
            <ToastPrimitive.Content className="flex items-start gap-3 p-3">
              {item.type === "success" && (
                <CircleCheckIcon
                  role="img"
                  aria-label={successLabel}
                  className="mt-0.5 size-5 shrink-0 text-success dark:text-chart-4"
                />
              )}
              {item.type === "error" && (
                <CircleAlertIcon
                  role="img"
                  aria-label={errorLabel}
                  className="mt-0.5 size-5 shrink-0 text-destructive"
                />
              )}
              <div className="min-w-0 flex-1 wrap-anywhere">
                <ToastPrimitive.Title
                  data-slot="toast-title"
                  render={<p />}
                  className="font-medium"
                />
                <ToastPrimitive.Description
                  data-slot="toast-description"
                  // A long message scrolls here, so the title and the close button stay on
                  // screen. The swipe to dismiss would block that scroll on touch screens.
                  className="max-h-[30svh] overflow-y-auto overscroll-contain text-caption leading-normal text-muted-foreground"
                  onPointerDown={(event) => {
                    const { scrollHeight, clientHeight } = event.currentTarget
                    if (scrollHeight > clientHeight) event.stopPropagation()
                  }}
                />
              </div>
              <ToastPrimitive.Close
                data-slot="toast-close"
                aria-label={closeLabel}
                render={
                  <Button variant="ghost" size="icon-sm" className="-m-0.5" />
                }
              >
                <XIcon />
              </ToastPrimitive.Close>
            </ToastPrimitive.Content>
          </ToastPrimitive.Root>
        ))}
      </ToastPrimitive.Viewport>
    </ToastPrimitive.Portal>
  )
}

export { Toaster, toast, type ToastOptions }
