"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"

import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"

export default function AnimatedThemeTogglerFromCenter() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  return (
    <AnimatedThemeToggler
      fromCenter
      duration={700}
      variant="hexagon"
      theme={mounted && resolvedTheme === "dark" ? "dark" : "light"}
      onThemeChange={setTheme}
      className="inline-flex size-10 items-center justify-center rounded-full border bg-fd-background text-fd-foreground transition-colors hover:bg-fd-accent [&_svg]:size-5"
    />
  )
}
