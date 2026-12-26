"use client"

import * as React from "react"

/**
 * Calls `onReset` when the form of `ref` resets, which React also does after a
 * successful form action. Native inputs restore themselves; state has to be told.
 *
 * `ref` may point at a form control (its `form` counts, so the `form` attribute
 * works) or at an element around one.
 */
function useFormReset(
  ref: React.RefObject<HTMLElement | null>,
  onReset: () => void
) {
  const reset = React.useEffectEvent(onReset)

  React.useEffect(() => {
    function listener(event: Event) {
      const element = ref.current
      if (!element) return
      const control =
        element instanceof HTMLInputElement
          ? element
          : element.querySelector("input")
      const form = control ? control.form : element.closest("form")
      if (event.target !== form) return
      // Later listeners, React's `onReset` among them, may still cancel it.
      setTimeout(() => {
        if (!event.defaultPrevented) reset()
      })
    }
    document.addEventListener("reset", listener, true)
    return () => document.removeEventListener("reset", listener, true)
  }, [ref])
}

export { useFormReset }
