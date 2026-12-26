"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { CheckIcon, MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useFormReset } from "@/hooks/use-form-reset"

/** For CMS screens only. Public pages mark choices with plain text (DESIGN.md). */
function Checkbox({
  className,
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  inputRef: inputRefProp,
  ...props
}: Omit<CheckboxPrimitive.Root.Props, "className"> & { className?: string }) {
  const [state, setState] = React.useState(defaultChecked)
  const checked = checkedProp ?? state
  const inputRef = React.useRef<HTMLInputElement>(null)
  useFormReset(inputRef, () => setState(defaultChecked))

  // A form reset must not move the hidden input away from what is shown.
  React.useLayoutEffect(() => {
    if (inputRef.current) inputRef.current.defaultChecked = checked
  }, [checked])

  const setRefs = React.useCallback(
    (element: HTMLInputElement | null) => {
      inputRef.current = element
      if (typeof inputRefProp === "function") return inputRefProp(element)
      if (inputRefProp) inputRefProp.current = element
    },
    [inputRefProp]
  )

  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      checked={checked}
      onCheckedChange={(next, details) => {
        onCheckedChange?.(next, details)
        if (!details.isCanceled) setState(next)
      }}
      inputRef={setRefs}
      className={cn(
        // The pseudo element makes the 20px box a 40px target.
        "relative inline-flex size-5 shrink-0 items-center justify-center rounded-sm border border-muted-foreground bg-background text-primary-foreground transition-colors outline-none focus-visible:outline-hidden after:absolute after:-inset-2.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-checked:border-primary data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:border-ash data-disabled:bg-secondary data-disabled:data-checked:bg-ash data-indeterminate:border-primary data-indeterminate:bg-primary data-invalid:border-destructive aria-invalid:border-destructive forced-colors:data-disabled:border-[GrayText] forced-colors:data-disabled:text-[GrayText] forced-colors:data-invalid:border-3 forced-colors:aria-invalid:border-3 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="group/indicator flex items-center justify-center [&_svg]:size-4"
      >
        <CheckIcon
          aria-hidden
          className="group-data-indeterminate/indicator:hidden"
        />
        <MinusIcon
          aria-hidden
          className="hidden group-data-indeterminate/indicator:block"
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
