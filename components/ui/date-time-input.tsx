"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  DEFAULT_TIME_ZONE,
  fromDateTimeInput,
  sameDateTimeText,
  toDateTimeInput,
} from "@/components/ui/date-time-input-value"
import { IconButton } from "@/components/ui/icon-button"
import { Input } from "@/components/ui/input"
import { useFormReset } from "@/hooks/use-form-reset"

/**
 * A date and time, held as milliseconds since 1970 and edited as the wall clock
 * of `timeZone`. With `name`, the form gets an ISO 8601 UTC string, or "" when
 * empty.
 */
function DateTimeInput({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  timeZone = DEFAULT_TIME_ZONE,
  clearable = true,
  clearLabel = "Xoá ngày giờ",
  // The year box takes six digits without it, and swallows the hour typed next.
  max = "9999-12-31T23:59:59",
  name,
  form,
  className,
  disabled,
  readOnly,
  required,
  onBlur,
  onKeyUp,
  ...props
}: Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "type" | "name" | "onChange" | "children"
> & {
  /** `null` is empty. A value that is not a date shows as invalid. */
  value?: number | null
  defaultValue?: number | null
  /** Called with `null` when the input is emptied. Never with half a date. */
  onValueChange?: (value: number | null) => void
  /** IANA name of the zone the input shows and reads. */
  timeZone?: string
  clearable?: boolean
  clearLabel?: string
  name?: string
}) {
  const [state, setState] = React.useState(defaultValue)
  const value = valueProp !== undefined ? valueProp : state
  const invalid = value !== null && toDateTimeInput(value, timeZone) === ""

  // What is in the input, and the value it was written for.
  const [draft, setDraft] = React.useState(() => ({
    text: toDateTimeInput(value, timeZone),
    value,
    timeZone,
  }))
  let { text } = draft
  if (!Object.is(draft.value, value) || draft.timeZone !== timeZone) {
    text = toDateTimeInput(value, timeZone)
    setDraft({ text, value, timeZone })
  }

  const inputRef = React.useRef<HTMLInputElement>(null)
  useFormReset(inputRef, () => {
    setState(defaultValue)
    const reset = valueProp !== undefined ? valueProp : defaultValue
    setDraft({ text: toDateTimeInput(reset, timeZone), value: reset, timeZone })
  })

  function change(next: number | null) {
    setState(next)
    onValueChange?.(next)
  }

  function read(input: HTMLInputElement) {
    // While a date is half typed the browser reports "" and `badInput`. The
    // value stays, and the browser keeps the form from being submitted.
    if (input.validity.badInput) {
      if (input.value !== text) setDraft({ ...draft, text: input.value })
      return
    }
    // A clear after half a date fires no change event, hence blur and keyup.
    // Without an edit the value stays exactly as it is: reading the text back
    // would lose milliseconds and the second of two equal hours.
    if (
      sameDateTimeText(input.value, text) &&
      (text !== "" || value === null || invalid)
    ) {
      return
    }
    const next = fromDateTimeInput(input.value, timeZone)
    if (Number.isNaN(next)) return
    setDraft({ text: input.value, value: next, timeZone })
    change(next)
  }

  return (
    <div data-slot="date-time-input" className="flex w-full min-w-0 flex-wrap items-center justify-end gap-1">
      <Input
        ref={inputRef}
        type="datetime-local"
        // Without it the browser rejects values with seconds.
        step={1}
        max={max}
        value={text}
        onChange={(event) => read(event.currentTarget)}
        onBlur={(event) => {
          onBlur?.(event)
          read(event.currentTarget)
        }}
        onKeyUp={(event) => {
          onKeyUp?.(event)
          read(event.currentTarget)
        }}
        form={form}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        aria-invalid={invalid || undefined}
        // Narrower than this and the seconds are cut off: the button wraps.
        // Narrower still, such as a phone with large text, and the fields of the
        // value wrap inside the box, which grows.
        // The browser draws the calendar icon, black unless the scheme is dark.
        className={cn(
          "h-auto min-h-10 min-w-0 flex-1 py-1.75 basis-60 dark:scheme-dark [&::-webkit-datetime-edit]:block [&::-webkit-datetime-edit]:min-w-0 [&::-webkit-datetime-edit-fields-wrapper]:flex [&::-webkit-datetime-edit-fields-wrapper]:flex-wrap",
          className
        )}
        {...props}
      />
      {clearable && !disabled && !readOnly && !required && value !== null && (
        <IconButton
          type="button"
          label={clearLabel}
          onClick={() => {
            setDraft({ text: "", value: null, timeZone })
            change(null)
            // The button goes away with the value.
            inputRef.current?.focus()
          }}
        >
          <XIcon />
        </IconButton>
      )}
      {name && (
        <input
          type="hidden"
          name={name}
          form={form}
          // An unreadable value is left out, so that it is not saved as empty.
          disabled={disabled || invalid}
          value={
            value === null || invalid ? "" : new Date(value).toISOString()
          }
          readOnly
        />
      )}
    </div>
  )
}

export { DateTimeInput }
