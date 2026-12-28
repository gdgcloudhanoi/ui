"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"

import { Lamp } from "@/components/ui/lamp"

export default function LampDemo() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  return (
    <div className="flex h-40 items-start justify-center">
      <Lamp
        theme={mounted && resolvedTheme === "dark" ? "dark" : "light"}
        onThemeChange={setTheme}
        className="text-fd-foreground"
      />
    </div>
  )
}
