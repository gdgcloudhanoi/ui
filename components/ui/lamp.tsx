"use client"

/**
 * Lamp
 *
 * A pull-cord lamp that toggles dark mode. Click it, tug the bead, or drag the
 * bead down; Enter/Space work on the bead for keyboard users.
 *
 * Ported from flutterverse's `lamp.dart` and `lamp_rope.dart`:
 * https://github.com/YeLwinOo-Steve/flutterverse
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react"
import { flushSync } from "react-dom"

import { cn } from "@/lib/utils"

type Theme = "light" | "dark"

interface LampProps
  extends Omit<React.ComponentPropsWithoutRef<"div">, "children"> {
  /** Duration of the circular reveal, in milliseconds. */
  duration?: number
  /**
   * Controlled theme value. When provided, the parent owns persistence
   * (e.g. `next-themes`) and this component will not write to localStorage.
   */
  theme?: Theme
  /** Called on toggle. Pair with `theme` for controlled usage. */
  onThemeChange?: (theme: Theme) => void
}

/* ------------------------------------------------------------------------ */
/* Rope physics, in lamp-local pixels. The bead hangs from (ANCHOR_X,         */
/* ANCHOR_Y) and springs back to rest after a tug or drag.                    */
/* ------------------------------------------------------------------------ */

const ANCHOR_X = 41
const ANCHOR_Y = 32
const REST_X = 41
const REST_Y = 71
const LENGTH = 33

class LampRope {
  x = REST_X
  y = REST_Y
  vx = 0
  vy = 0

  /**
   * Which way a slack cord bows: -1 or 1. Follows the swing direction, but
   * only once the swing is clear; a near-zero `vx` flickers in sign, which
   * would flip the bow every frame.
   */
  side = -1

  /** A quick downward tug with a random sideways swing. */
  tug(random: () => number = Math.random) {
    this.vy += 7
    this.vx += (random() < 0.5 ? -1 : 1) * (2 + random() * 2)
  }

  /** Advances one frame toward `target` (or rest). Returns true once settled. */
  step(target: [number, number] | null, dragging = false): boolean {
    const [tx, ty] = dragging && target ? target : [REST_X, REST_Y]
    const k = dragging ? 0.35 : 0.09
    const damp = dragging ? 0.55 : 0.86
    this.vx = (this.vx + (tx - this.x) * k) * damp
    this.vy = (this.vy + (ty - this.y) * k) * damp
    this.x += this.vx
    this.y += this.vy
    if (Math.abs(this.vx) > 0.15) this.side = this.vx > 0 ? -1 : 1

    // Keep the bead within the cord's reach.
    const ex = this.x
    const ey = this.y - 6
    const d = Math.hypot(ex - ANCHOR_X, ey - ANCHOR_Y)
    const maxLen = dragging ? 80 : 46
    if (d > maxLen) {
      const r = maxLen / d
      this.x = ANCHOR_X + (ex - ANCHOR_X) * r
      this.y = ANCHOR_Y + (ey - ANCHOR_Y) * r + 6
    }

    const settled =
      !dragging &&
      Math.abs(this.vx) < 0.02 &&
      Math.abs(this.vy) < 0.02 &&
      Math.abs(this.x - REST_X) + Math.abs(this.y - REST_Y) < 0.7
    if (settled) {
      this.x = REST_X
      this.y = REST_Y
      this.vx = this.vy = 0
    }
    return settled
  }

  /** The cord as a quadratic curve that sags sideways when slack. */
  path(): string {
    const ex = this.x
    const ey = this.y - 6
    const dx = ex - ANCHOR_X
    const dy = ey - ANCHOR_Y
    const d = Math.max(1e-6, Math.hypot(dx, dy))
    const slack = d < LENGTH ? Math.sqrt(LENGTH * LENGTH - d * d) * 0.6 : 0
    const cx = (ANCHOR_X + ex) / 2 + (-dy / d) * slack * this.side
    const cy = (ANCHOR_Y + ey) / 2 + (dx / d) * slack * this.side + slack * 0.3
    return `M${ANCHOR_X},${ANCHOR_Y} Q${cx.toFixed(2)},${cy.toFixed(2)} ${ex.toFixed(2)},${ey.toFixed(2)}`
  }
}

function snapshot(rope: LampRope, dragging: boolean) {
  return { x: rope.x, y: rope.y, path: rope.path(), dragging }
}

/* ------------------------------------------------------------------------ */
/* Component                                                                  */
/* ------------------------------------------------------------------------ */

export function Lamp({
  className,
  duration = 500,
  theme,
  onThemeChange,
  onClick: onClickProp,
  ...props
}: LampProps) {
  const isControlled = theme !== undefined
  const [internalIsDark, setInternalIsDark] = useState(false)
  const isDark = isControlled ? theme === "dark" : internalIsDark

  const lampRef = useRef<HTMLDivElement>(null)
  const ropeRef = useRef<LampRope | null>(null)
  const getRope = useCallback(() => (ropeRef.current ??= new LampRope()), [])
  // What the render needs from the rope; the physics object itself stays in
  // a ref and is only touched from handlers and animation frames.
  const [view, setView] = useState(() => snapshot(new LampRope(), false))

  const dragging = useRef(false)
  const target = useRef<[number, number] | null>(null)
  const frame = useRef<number | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  /**
   * When the last drag or tap on the cord ended. The browser follows it with
   * a `click` on the lamp, which must not count as a second tug.
   */
  const cordReleasedAt = useRef(0)
  const removeDragListeners = useRef<(() => void) | null>(null)

  // Uncontrolled: follow the `dark` class on <html>.
  useEffect(() => {
    if (isControlled) return
    const root = document.documentElement
    const update = () => setInternalIsDark(root.classList.contains("dark"))
    update()
    const observer = new MutationObserver(update)
    observer.observe(root, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [isControlled])

  useEffect(
    () => () => {
      if (frame.current != null) cancelAnimationFrame(frame.current)
      if (timer.current != null) clearTimeout(timer.current)
      removeDragListeners.current?.()
    },
    []
  )

  const animate = useCallback(() => {
    if (frame.current != null) return
    const step = () => {
      const rope = getRope()
      const settled = rope.step(target.current, dragging.current)
      setView(snapshot(rope, dragging.current))
      frame.current = settled ? null : requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
  }, [getRope])

  const flip = useCallback(() => {
    const root = document.documentElement
    const next: Theme = root.classList.contains("dark") ? "light" : "dark"
    const apply = () => {
      // Toggle the class synchronously so the View Transition snapshots the
      // new theme inside its callback.
      root.classList.toggle("dark", next === "dark")
      if (isControlled) {
        onThemeChange?.(next)
      } else {
        setInternalIsDark(next === "dark")
        try {
          localStorage.setItem("theme", next)
        } catch {}
        onThemeChange?.(next)
      }
    }

    const el = lampRef.current
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced || !el || typeof document.startViewTransition !== "function") {
      apply()
      return
    }
    // Reveal the new theme as a circle growing from the bulb.
    const rect = el.getBoundingClientRect()
    const x = rect.left + 28
    const y = rect.top + 36
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y)
    )
    const transition = document.startViewTransition(() => flushSync(apply))
    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration,
            easing: "cubic-bezier(.65,.05,.36,1)",
            pseudoElement: "::view-transition-new(root)",
          }
        )
      })
      .catch(() => {})
  }, [duration, isControlled, onThemeChange])

  const tug = useCallback(() => {
    getRope().tug()
    animate()
    if (timer.current != null) clearTimeout(timer.current)
    timer.current = setTimeout(flip, 110)
  }, [getRope, animate, flip])

  const onPointerDown = (e: ReactPointerEvent) => {
    e.preventDefault()
    e.stopPropagation()
    removeDragListeners.current?.()
    const x0 = e.clientX
    const y0 = e.clientY
    let dx = 0
    let dy = 0
    dragging.current = true
    target.current = [REST_X, REST_Y]
    setView(snapshot(getRope(), true))
    animate()

    const onMove = (ev: PointerEvent) => {
      dx = Math.min(30, Math.max(-30, ev.clientX - x0))
      dy = Math.min(50, Math.max(-10, ev.clientY - y0))
      target.current = [REST_X + dx, REST_Y + dy]
    }
    const onUp = () => {
      removeDragListeners.current?.()
      cordReleasedAt.current = Date.now()
      dragging.current = false
      target.current = null
      setView(snapshot(getRope(), false))
      animate()
      if (Math.abs(dx) < 4 && Math.abs(dy) < 4) {
        tug()
      } else if (dx * dx + dy * dy > 12 * 12) {
        // Any real pull toggles on release, like a physical cord.
        flip()
      }
    }
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
    window.addEventListener("pointercancel", onUp)
    removeDragListeners.current = () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onUp)
      removeDragListeners.current = null
    }
  }

  const onClick = (e: React.MouseEvent<HTMLDivElement>) => {
    onClickProp?.(e)
    if (e.defaultPrevented) return
    if (Date.now() - cordReleasedAt.current < 400) return
    tug()
  }

  const onKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      tug()
    }
  }

  return (
    <div
      ref={lampRef}
      data-state={isDark ? "on" : "off"}
      title="Click or pull the cord"
      onClick={onClick}
      {...props}
      className={cn(
        "relative isolate z-[1] h-16 w-14 shrink-0 cursor-pointer select-none",
        className
      )}
    >
      {/* Ceiling cord */}
      <span className="absolute -top-px left-[27px] h-3 w-0.5 bg-current" />
      {/* Shade */}
      <svg
        className="absolute top-2.5 left-2 block fill-current"
        width={40}
        height={22}
        viewBox="0 0 40 22"
        aria-hidden
      >
        <path d="M12 0h16l12 22H0z" />
      </svg>
      {/* Light cone */}
      <span
        className="pointer-events-none absolute top-[26px] -left-[102px] -z-10 h-[360px] w-[260px] opacity-0 blur-[6px] transition-opacity duration-400 ease-in-out in-[.dark]:opacity-100"
        style={{
          clipPath: "polygon(44% 0, 56% 0, 100% 100%, 0 100%)",
          background:
            "radial-gradient(ellipse 50% 70% at 50% 0%, rgba(255,214,110,.28), rgba(255,214,110,.08) 55%, rgba(255,214,110,0) 80%)",
        }}
      />
      {/* Bulb */}
      <span className="absolute top-8 left-5 h-[9px] w-4 rounded-b-2xl bg-current/20 forced-colors:outline-1 forced-colors:outline-solid forced-colors:in-[.dark]:bg-[Highlight] transition-[background-color,box-shadow] duration-300 in-[.dark]:bg-[#ffd966] in-[.dark]:shadow-[0_0_6px_2px_rgba(255,236,170,.95),0_0_18px_8px_rgba(255,217,102,.7),0_8px_60px_26px_rgba(255,200,80,.35)]" />
      {/* Pull cord */}
      <svg
        className="pointer-events-none absolute top-0 left-0 overflow-visible"
        width={56}
        height={140}
        viewBox="0 0 56 140"
        aria-hidden
      >
        <path
          d={view.path}
          className="fill-none stroke-current stroke-2 opacity-60"
          strokeLinecap="round"
        />
        {/* A wide invisible stroke so the cord itself can be grabbed. */}
        <path
          d={view.path}
          className="cursor-grab touch-none"
          fill="none"
          stroke="transparent"
          strokeWidth={14}
          pointerEvents="stroke"
          onPointerDown={onPointerDown}
        />
      </svg>
      {/* Bead */}
      <span
        className="absolute size-3 cursor-grab touch-none rounded-full bg-current forced-colors:bg-[ButtonText] outline-none focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-current/30"
        style={{
          left: `${(view.x - 6).toFixed(2)}px`,
          top: `${(view.y - 6).toFixed(2)}px`,
          cursor: view.dragging ? "grabbing" : undefined,
        }}
        role="switch"
        tabIndex={0}
        aria-checked={isDark}
        aria-label="Pull to toggle dark mode"
        title="Pull the cord"
        onPointerDown={onPointerDown}
        onKeyDown={onKeyDown}
      />
    </div>
  )
}
