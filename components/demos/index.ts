import type { ComponentType } from "react"

import AnimatedThemeTogglerDemo from "./animated-theme-toggler-demo"
import AnimatedThemeTogglerFromCenter from "./animated-theme-toggler-from-center"
import AnimatedThemeTogglerVariants from "./animated-theme-toggler-variants"
import LampDemo from "./lamp-demo"

/** Demos rendered by `<ComponentPreview name="..." />`, keyed by name. */
export const demos: Record<string, { component: ComponentType; path: string }> =
  {
    "animated-theme-toggler-demo": {
      component: AnimatedThemeTogglerDemo,
      path: "components/demos/animated-theme-toggler-demo.tsx",
    },
    "animated-theme-toggler-variants": {
      component: AnimatedThemeTogglerVariants,
      path: "components/demos/animated-theme-toggler-variants.tsx",
    },
    "animated-theme-toggler-from-center": {
      component: AnimatedThemeTogglerFromCenter,
      path: "components/demos/animated-theme-toggler-from-center.tsx",
    },
    "lamp-demo": {
      component: LampDemo,
      path: "components/demos/lamp-demo.tsx",
    },
  }
