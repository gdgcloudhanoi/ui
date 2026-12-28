import { Agenda } from "@/components/ui/agenda"

export default function AgendaDemo() {
  return (
    <Agenda
      aria-label="Agenda"
      className="text-base"
      items={[
        { start: "12:30", end: "13:20", title: "Check-in & Networking" },
        {
          start: "13:30",
          end: "14:10",
          kind: "Techtalk",
          title: "MCP? I Hardly Know Her!",
          speaker: {
            name: "Mr. Weiyuan Liu",
            role: "Director of Engineering @ Ascenda; Google Developer Expert @ Cloud and AI",
          },
        },
        {
          start: "14:25",
          end: "14:55",
          kind: "Codelab",
          title: "Build an AI Agent with Google ADK",
          speaker: {
            name: "Mr. Nguyen Anh Duong",
            role: "Founder & CEO @ ZenAI; Google Developer Expert @ ML",
          },
        },
        { start: "14:55", end: "15:15", title: "Tea Break & Networking" },
      ]}
    />
  )
}
