import { EventRow } from "@/components/ui/event-row"

const site = "https://gdgcloudhanoi.dev/events"

const events = [
  {
    year: "2026",
    name: "DevFest Cloud Hanoi 2026",
    href: `${site}/devfest-cloud-2026`,
  },
  {
    year: "2025",
    name: "Build with AI Cloud Hanoi 2025",
    href: `${site}/bwai-cloud-2025`,
  },
  {
    year: "2024",
    name: "DevFest Cloud Hanoi 2024",
    href: `${site}/devfest-cloud-2024`,
  },
]

export default function EventRowDemo() {
  return (
    <ul className="w-full text-base">
      {events.map((event) => (
        <EventRow key={event.href} {...event} />
      ))}
    </ul>
  )
}
