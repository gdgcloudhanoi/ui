import type { ComponentType } from "react"

import AnimatedThemeTogglerDemo from "./animated-theme-toggler-demo"
import AnimatedThemeTogglerFromCenter from "./animated-theme-toggler-from-center"
import AnimatedThemeTogglerVariants from "./animated-theme-toggler-variants"
import LampDemo from "./lamp-demo"
import ButtonDemo from "./button-demo"
import ButtonVariants from "./button-variants"
import ButtonSizes from "./button-sizes"
import SpinnerDemo from "./spinner-demo"
import SeparatorDemo from "./separator-demo"
import InputDemo from "./input-demo"
import InputStates from "./input-states"
import LabelDemo from "./label-demo"
import CardDemo from "./card-demo"
import SocialDemo from "./social-demo"
import SectionDemo from "./section-demo"
import SiteFooterDemo from "./site-footer-demo"
import LegalRowDemo from "./legal-row-demo"
import AccordionDemo from "./accordion-demo"
import CarouselDemo from "./carousel-demo"
import NoticeBarDemo from "./notice-bar-demo"
import StatTileDemo from "./stat-tile-demo"
import CheckRowDemo from "./check-row-demo"
import CheckRowFacts from "./check-row-facts"
import AgendaDemo from "./agenda-demo"
import EventRowDemo from "./event-row-demo"
import PhotoTileDemo from "./photo-tile-demo"
import PhotoMosaicDemo from "./photo-mosaic-demo"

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
    "button-demo": {
      component: ButtonDemo,
      path: "components/demos/button-demo.tsx",
    },
    "button-variants": {
      component: ButtonVariants,
      path: "components/demos/button-variants.tsx",
    },
    "button-sizes": {
      component: ButtonSizes,
      path: "components/demos/button-sizes.tsx",
    },
    "spinner-demo": {
      component: SpinnerDemo,
      path: "components/demos/spinner-demo.tsx",
    },
    "separator-demo": {
      component: SeparatorDemo,
      path: "components/demos/separator-demo.tsx",
    },
    "input-demo": {
      component: InputDemo,
      path: "components/demos/input-demo.tsx",
    },
    "input-states": {
      component: InputStates,
      path: "components/demos/input-states.tsx",
    },
    "label-demo": {
      component: LabelDemo,
      path: "components/demos/label-demo.tsx",
    },
    "card-demo": {
      component: CardDemo,
      path: "components/demos/card-demo.tsx",
    },
    "social-demo": {
      component: SocialDemo,
      path: "components/demos/social-demo.tsx",
    },
    "section-demo": {
      component: SectionDemo,
      path: "components/demos/section-demo.tsx",
    },
    "site-footer-demo": {
      component: SiteFooterDemo,
      path: "components/demos/site-footer-demo.tsx",
    },
    "legal-row-demo": {
      component: LegalRowDemo,
      path: "components/demos/legal-row-demo.tsx",
    },
    "accordion-demo": {
      component: AccordionDemo,
      path: "components/demos/accordion-demo.tsx",
    },
    "carousel-demo": {
      component: CarouselDemo,
      path: "components/demos/carousel-demo.tsx",
    },
    "notice-bar-demo": {
      component: NoticeBarDemo,
      path: "components/demos/notice-bar-demo.tsx",
    },
    "stat-tile-demo": {
      component: StatTileDemo,
      path: "components/demos/stat-tile-demo.tsx",
    },
    "check-row-demo": {
      component: CheckRowDemo,
      path: "components/demos/check-row-demo.tsx",
    },
    "check-row-facts": {
      component: CheckRowFacts,
      path: "components/demos/check-row-facts.tsx",
    },
    "agenda-demo": {
      component: AgendaDemo,
      path: "components/demos/agenda-demo.tsx",
    },
    "event-row-demo": {
      component: EventRowDemo,
      path: "components/demos/event-row-demo.tsx",
    },
    "photo-tile-demo": {
      component: PhotoTileDemo,
      path: "components/demos/photo-tile-demo.tsx",
    },
    "photo-mosaic-demo": {
      component: PhotoMosaicDemo,
      path: "components/demos/photo-mosaic-demo.tsx",
    },
  }
