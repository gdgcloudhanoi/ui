"use client"

import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { OTPInput, OTPInputContext, REGEXP_ONLY_DIGITS } from "input-otp"
import { MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/** Codes are often copied as "123 456" or "123-456". */
const stripSeparators = (text: string) => text.replace(/[\s-]/g, "")

type InputOTPProps = Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "maxLength" | "children" | "size"
> & {
  maxLength: number
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  /** Called when the user fills every slot, also when a new code replaces a full one. */
  onComplete?: (value: string) => void
  /** Cleans pasted and autofilled text before it is checked against `pattern`. */
  pasteTransformer?: (text: string) => string
  containerClassName?: string
  /** Custom groups and slots. Without it, one group of `maxLength` slots. */
  children?: React.ReactNode
}

function InputOTP({
  className,
  containerClassName,
  maxLength,
  pattern = REGEXP_ONLY_DIGITS,
  pasteTransformer = stripSeparators,
  onChange,
  onComplete,
  onPasteCapture,
  onInputCapture,
  onFocus,
  onBlur,
  id,
  name,
  disabled,
  children,
  ...props
}: InputOTPProps) {
  // OTPInput's own onComplete skips a full code that replaces another full code.
  const [completed, setCompleted] = React.useState<{ value: string }>()
  const complete = React.useEffectEvent((value: string) => onComplete?.(value))
  React.useEffect(() => {
    if (completed) complete(completed.value)
  }, [completed])

  return (
    <FieldPrimitive.Control
      id={id}
      name={name}
      disabled={disabled}
      render={(controlProps) => {
        const control = controlProps as React.ComponentProps<"input">
        return (
          <OTPInput
            {...props}
            ref={control.ref}
            id={control.id}
            name={control.name}
            disabled={control.disabled}
            aria-labelledby={props["aria-labelledby"] ?? control["aria-labelledby"]}
            aria-describedby={props["aria-describedby"] ?? control["aria-describedby"]}
            aria-invalid={props["aria-invalid"] ?? control["aria-invalid"]}
            maxLength={maxLength}
            pattern={pattern}
            pasteTransformer={pasteTransformer}
            onChange={(value) => {
              onChange?.(value)
              if (value.length === maxLength) setCompleted({ value })
            }}
            spellCheck={false}
            onFocus={(event) => {
              control.onFocus?.(event)
              onFocus?.(event)
            }}
            onBlur={(event) => {
              control.onBlur?.(event)
              onBlur?.(event)
            }}
            onPasteCapture={(event) => {
              onPasteCapture?.(event)
              // A whole code replaces what is there, wherever the caret is.
              const text = event.clipboardData.getData("text/plain")
              if (pasteTransformer(text).length >= maxLength) {
                const input = event.currentTarget
                input.setSelectionRange(0, input.value.length)
              }
            }}
            onInputCapture={(event) => {
              onInputCapture?.(event)
              // Autofill can insert separators. Clean before the value is read.
              const input = event.currentTarget
              const clean = pasteTransformer(input.value)
              if (clean === input.value) return
            // The prototype setter leaves React's value tracker alone, so that
            // onChange still fires.
            Object.getOwnPropertyDescriptor(
              HTMLInputElement.prototype,
              "value"
            )?.set?.call(input, clean)
            }}
            containerClassName={cn(
              "group/input-otp flex max-w-full items-center gap-2 has-disabled:opacity-50",
              containerClassName
            )}
            // Its transparent text lies over the slots, and forced colours would show it.
            className={cn("forced-color-adjust-none disabled:cursor-not-allowed", className)}
          >
            {children ?? (
              <InputOTPGroup>
                {Array.from({ length: maxLength }, (_, index) => (
                  <InputOTPSlot key={index} index={index} />
                ))}
              </InputOTPGroup>
            )}
          </OTPInput>
        )
      }}
    />
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn("flex min-w-0 items-center", className)}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & { index: number }) {
  const context = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = context?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        "relative flex h-11 w-10 min-w-0 shrink items-center justify-center border-y border-r border-input bg-muted text-base font-medium first:rounded-l-lg first:border-l last:rounded-r-lg data-[active=true]:z-10 data-[active=true]:bg-background data-[active=true]:outline-hidden data-[active=true]:ring-2 data-[active=true]:ring-ring group-has-aria-invalid/input-otp:border-destructive forced-colors:group-has-aria-invalid/input-otp:border-y-3",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-caret-blink bg-foreground duration-1000 motion-reduce:animate-none" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator(props: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      aria-hidden
      className="flex items-center text-muted-foreground [&_svg]:size-4"
      {...props}
    >
      <MinusIcon />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
