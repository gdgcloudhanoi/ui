import { CheckRow } from "@/components/ui/check-row"

const facts = [
  "Thứ Bảy, 31 tháng 10, 2026",
  "13:00 - 17:30",
  "Mövenpick Living West Hanoi",
]

export default function CheckRowFacts() {
  return (
    <ul className="flex w-full flex-wrap gap-x-6 text-base">
      {facts.map((fact) => (
        <CheckRow key={fact} description={fact} className="py-1" />
      ))}
    </ul>
  )
}
