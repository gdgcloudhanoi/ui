import { QrCode } from "@/components/ui/qr-code"
import { TicketCard } from "@/components/ui/ticket-card"

const ticket = `T1.k1.devfest-cloud-2026.00000000-0000-4000-8000-000000000000.${"A".repeat(86)}`

export default function TicketCardDemo() {
  return (
    <TicketCard
      className="w-full"
      eventName="DevFest Cloud Hanoi 2026"
      tagline="Build, Secure, Scale"
      titleAs="p"
      details={[
        { label: "Thời gian", value: "08:00, Thứ Bảy 14/11/2026" },
        { label: "Địa điểm", value: "Đại học Bách khoa Hà Nội" },
        { label: "Người tham dự", value: "Nguyễn Hoàng Phương Thảo Nguyên Anh" },
        { label: "Email", value: "nguyen.hoang.phuong.thao.nguyen.anh+devfest@example.com", mono: true },
      ]}
      qr={<QrCode value={ticket} size={240} label="Mã QR check-in" />}
      steps={[
        "Mở email xác nhận từ GDG Cloud Hanoi.",
        "Bấm “Xem vé của bạn” để hiện mã QR.",
        "Xuất trình mã QR khi check-in tại sự kiện.",
      ]}
    />
  )
}
