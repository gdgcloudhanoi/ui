"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"

import {
  AnimatedThemeToggler,
  type TransitionVariant,
} from "@/components/ui/animated-theme-toggler"

const variants: TransitionVariant[] = [
  "circle",
  "square",
  "triangle",
  "diamond",
  "hexagon",
  "rectangle",
  "star",
]

export default function AnimatedThemeTogglerVariants() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const theme = mounted && resolvedTheme === "dark" ? "dark" : "light"

  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {variants.map((variant) => (
        <div key={variant} className="flex flex-col items-center gap-2">
          <AnimatedThemeToggler
            variant={variant}
            theme={theme}
            onThemeChange={setTheme}
            className="inline-flex size-10 items-center justify-center rounded-full border bg-fd-background text-fd-foreground transition-colors hover:bg-fd-accent [&_svg]:size-5"
          />
          <span className="text-xs text-fd-muted-foreground">{variant}</span>
        </div>
      ))}
    </div>
  )
}
