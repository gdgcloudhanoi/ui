import * as React from "react"
import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

const statuses = {
  success: {
    icon: CircleCheckIcon,
    label: "Thành công",
    frame: "border-success",
    mark: "text-success dark:text-chart-4",
  },
  warning: {
    icon: TriangleAlertIcon,
    label: "Cảnh báo",
    frame: "border-warning",
    // Amber alone is too faint on white, so the dark outline carries the shape.
    mark: "fill-warning text-ink dark:fill-transparent dark:text-warning",
  },
  error: {
    icon: CircleAlertIcon,
    label: "Lỗi",
    frame: "border-destructive",
    mark: "text-destructive",
  },
  info: {
    icon: InfoIcon,
    label: "Thông tin",
    frame: "border-primary",
    mark: "text-primary",
  },
}

/**
 * The outcome of something: a saved form, a scanned ticket, a failed upload.
 * Errors interrupt screen readers (`role="alert"`); the rest wait their turn
 * (`role="status"`).
 */
function StatusAlert({
  status,
  title,
  children,
  action,
  announce = true,
  statusLabel,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Alert>, "title" | "variant" | "role"> & {
  status: keyof typeof statuses
  /** Default is the name of the status. */
  title?: React.ReactNode
  /** A button that follows from the message, such as "Thử lại". */
  action?: React.ReactNode
  /** Turn off for a message that is part of the page from the start. */
  announce?: boolean
  /** Names the status for screen readers when there is a title of its own. */
  statusLabel?: string
}) {
  const { icon: Icon, label, frame, mark } = statuses[status]
  const role = status === "error" ? "alert" : "status"

  return (
    <Alert
      // A new node for errors: screen readers announce an alert when it appears.
      // The others share one, so that a status that changes is read.
      key={role}
      role={announce ? role : undefined}
      data-status={status}
      className={cn(frame, className)}
      {...props}
    >
      <Icon aria-hidden className={mark} />
      <AlertTitle>
        {title ? (
          <>
            <span className="sr-only">{statusLabel ?? label}: </span>
            {title}
          </>
        ) : (
          (statusLabel ?? label)
        )}
      </AlertTitle>
      {children && <AlertDescription>{children}</AlertDescription>}
      {action && <AlertAction>{action}</AlertAction>}
    </Alert>
  )
}

export { StatusAlert }
