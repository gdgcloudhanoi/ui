import { CheckRow } from "@/components/ui/check-row"

const features = [
  {
    label: "Talk chuyên sâu",
    description:
      "Chia sẻ từ các Google Developer Expert và chuyên gia trong ngành về Google Cloud, Gemini và AI agent.",
  },
  {
    label: "Codelab thực hành",
    description:
      "Tự tay xây dựng ứng dụng với Gemini và các công cụ mới nhất của Google Cloud.",
  },
  {
    label: "Kết nối",
    description:
      "Gặp gỡ, trao đổi với lập trình viên, kỹ sư và những người yêu công nghệ tại Hà Nội.",
  },
]

export default function CheckRowDemo() {
  return (
    <ul className="w-full text-base">
      {features.map((feature) => (
        <CheckRow key={feature.label} {...feature} />
      ))}
    </ul>
  )
}
