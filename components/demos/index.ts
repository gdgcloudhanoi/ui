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
import TextareaDemo from "./textarea-demo"
import BadgeDemo from "./badge-demo"
import SkeletonDemo from "./skeleton-demo"
import FieldDemo from "./field-demo"
import FieldErrors from "./field-errors"
import SelectDemo from "./select-demo"
import DialogDemo from "./dialog-demo"
import DialogDestructive from "./dialog-destructive"
import SheetDemo from "./sheet-demo"
import DropdownMenuDemo from "./dropdown-menu-demo"
import TooltipDemo from "./tooltip-demo"
import TableDemo from "./table-demo"
import AvatarDemo from "./avatar-demo"
import CollapsibleDemo from "./collapsible-demo"
import SidebarDemo from "./sidebar-demo"
import InputOTPDemo from "./input-otp-demo"
import SubmitButtonDemo from "./submit-button-demo"
import RowActionsDemo from "./row-actions-demo"
import IdentityDemo from "./identity-demo"
import AppShellDemo from "./app-shell-demo"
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
import PopoverDemo from "./popover-demo"
import ToastDemo from "./toast-demo"
import ShareButtonDemo from "./share-button-demo"
import PhotoViewerDemo from "./photo-viewer-demo"
import CheckboxDemo from "./checkbox-demo"
import SliderDemo from "./slider-demo"
import SliderFieldDemo from "./slider-field-demo"
import CheckboxRowDemo from "./checkbox-row-demo"
import CheckboxForm from "./checkbox-form"
import ProgressDemo from "./progress-demo"
import EmptyDemo from "./empty-demo"
import AlertDemo from "./alert-demo"
import StatusAlertDemo from "./status-alert-demo"
import StatusAlertLive from "./status-alert-live"
import ToggleDemo from "./toggle-demo"
import ToggleGroupDemo from "./toggle-group-demo"
import IconButtonDemo from "./icon-button-demo"
import DateTimeInputDemo from "./date-time-input-demo"
import TagPickerDemo from "./tag-picker-demo"
import TagPickerIcon from "./tag-picker-icon"
import ChartDemo from "./chart-demo"
import ChartLine from "./chart-line"
import MetricChartDemo from "./metric-chart-demo"
import MetricChartEdges from "./metric-chart-edges"
import StatTableDemo from "./stat-table-demo"
import QrCodeDemo from "./qr-code-demo"
import OptionMarkerDemo from "./option-marker-demo"
import TicketCardDemo from "./ticket-card-demo"
import ConsentBannerDemo from "./consent-banner-demo"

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
    "textarea-demo": {
      component: TextareaDemo,
      path: "components/demos/textarea-demo.tsx",
    },
    "badge-demo": {
      component: BadgeDemo,
      path: "components/demos/badge-demo.tsx",
    },
    "skeleton-demo": {
      component: SkeletonDemo,
      path: "components/demos/skeleton-demo.tsx",
    },
    "field-demo": {
      component: FieldDemo,
      path: "components/demos/field-demo.tsx",
    },
    "field-errors": {
      component: FieldErrors,
      path: "components/demos/field-errors.tsx",
    },
    "select-demo": {
      component: SelectDemo,
      path: "components/demos/select-demo.tsx",
    },
    "dialog-demo": {
      component: DialogDemo,
      path: "components/demos/dialog-demo.tsx",
    },
    "dialog-destructive": {
      component: DialogDestructive,
      path: "components/demos/dialog-destructive.tsx",
    },
    "sheet-demo": {
      component: SheetDemo,
      path: "components/demos/sheet-demo.tsx",
    },
    "dropdown-menu-demo": {
      component: DropdownMenuDemo,
      path: "components/demos/dropdown-menu-demo.tsx",
    },
    "tooltip-demo": {
      component: TooltipDemo,
      path: "components/demos/tooltip-demo.tsx",
    },
    "table-demo": {
      component: TableDemo,
      path: "components/demos/table-demo.tsx",
    },
    "avatar-demo": {
      component: AvatarDemo,
      path: "components/demos/avatar-demo.tsx",
    },
    "collapsible-demo": {
      component: CollapsibleDemo,
      path: "components/demos/collapsible-demo.tsx",
    },
    "sidebar-demo": {
      component: SidebarDemo,
      path: "components/demos/sidebar-demo.tsx",
    },
    "input-otp-demo": {
      component: InputOTPDemo,
      path: "components/demos/input-otp-demo.tsx",
    },
    "submit-button-demo": {
      component: SubmitButtonDemo,
      path: "components/demos/submit-button-demo.tsx",
    },
    "row-actions-demo": {
      component: RowActionsDemo,
      path: "components/demos/row-actions-demo.tsx",
    },
    "identity-demo": {
      component: IdentityDemo,
      path: "components/demos/identity-demo.tsx",
    },
    "app-shell-demo": {
      component: AppShellDemo,
      path: "components/demos/app-shell-demo.tsx",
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
    "popover-demo": {
      component: PopoverDemo,
      path: "components/demos/popover-demo.tsx",
    },
    "toast-demo": {
      component: ToastDemo,
      path: "components/demos/toast-demo.tsx",
    },
    "share-button-demo": {
      component: ShareButtonDemo,
      path: "components/demos/share-button-demo.tsx",
    },
    "photo-viewer-demo": {
      component: PhotoViewerDemo,
      path: "components/demos/photo-viewer-demo.tsx",
    },
    "checkbox-demo": {
      component: CheckboxDemo,
      path: "components/demos/checkbox-demo.tsx",
    },
    "slider-demo": {
      component: SliderDemo,
      path: "components/demos/slider-demo.tsx",
    },
    "slider-field-demo": {
      component: SliderFieldDemo,
      path: "components/demos/slider-field-demo.tsx",
    },
    "checkbox-row-demo": {
      component: CheckboxRowDemo,
      path: "components/demos/checkbox-row-demo.tsx",
    },
    "checkbox-form": {
      component: CheckboxForm,
      path: "components/demos/checkbox-form.tsx",
    },
    "progress-demo": {
      component: ProgressDemo,
      path: "components/demos/progress-demo.tsx",
    },
    "empty-demo": {
      component: EmptyDemo,
      path: "components/demos/empty-demo.tsx",
    },
    "alert-demo": {
      component: AlertDemo,
      path: "components/demos/alert-demo.tsx",
    },
    "status-alert-demo": {
      component: StatusAlertDemo,
      path: "components/demos/status-alert-demo.tsx",
    },
    "status-alert-live": {
      component: StatusAlertLive,
      path: "components/demos/status-alert-live.tsx",
    },
    "toggle-demo": {
      component: ToggleDemo,
      path: "components/demos/toggle-demo.tsx",
    },
    "toggle-group-demo": {
      component: ToggleGroupDemo,
      path: "components/demos/toggle-group-demo.tsx",
    },
    "icon-button-demo": {
      component: IconButtonDemo,
      path: "components/demos/icon-button-demo.tsx",
    },
    "date-time-input-demo": {
      component: DateTimeInputDemo,
      path: "components/demos/date-time-input-demo.tsx",
    },
    "tag-picker-demo": {
      component: TagPickerDemo,
      path: "components/demos/tag-picker-demo.tsx",
    },
    "tag-picker-icon": {
      component: TagPickerIcon,
      path: "components/demos/tag-picker-icon.tsx",
    },
    "chart-demo": {
      component: ChartDemo,
      path: "components/demos/chart-demo.tsx",
    },
    "chart-line": {
      component: ChartLine,
      path: "components/demos/chart-line.tsx",
    },
    "metric-chart-demo": {
      component: MetricChartDemo,
      path: "components/demos/metric-chart-demo.tsx",
    },
    "metric-chart-edges": {
      component: MetricChartEdges,
      path: "components/demos/metric-chart-edges.tsx",
    },
    "stat-table-demo": {
      component: StatTableDemo,
      path: "components/demos/stat-table-demo.tsx",
    },
    "qr-code-demo": {
      component: QrCodeDemo,
      path: "components/demos/qr-code-demo.tsx",
    },
    "option-marker-demo": {
      component: OptionMarkerDemo,
      path: "components/demos/option-marker-demo.tsx",
    },
    "ticket-card-demo": {
      component: TicketCardDemo,
      path: "components/demos/ticket-card-demo.tsx",
    },
    "consent-banner-demo": {
      component: ConsentBannerDemo,
      path: "components/demos/consent-banner-demo.tsx",
    },
  }
