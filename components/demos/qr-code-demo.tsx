import { QrCode } from "@/components/ui/qr-code"

// A public sample with the length of a ticket (148 characters), not a real one.
const ticket = `T1.k1.devfest-cloud-2026.00000000-0000-4000-8000-000000000000.${"A".repeat(86)}`

const logo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#4285f4"/><text x="24" y="31" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700" fill="white">GDG</text></svg>'
)}`

export default function QrCodeDemo() {
  return (
    <div className="flex w-full flex-wrap items-start justify-center gap-4">
      <QrCode value={ticket} size={240} label="Mã QR check-in" />
      <QrCode value={ticket} size={240} logo={logo} label="Mã QR check-in có logo" />
    </div>
  )
}
