import { Identity } from "@/components/ui/identity"

export default function IdentityDemo() {
  return (
    <div className="grid w-full max-w-xs gap-4">
      <Identity name="an@example.com" secondary="Chủ sở hữu" self />
      <Identity name="Bùi Hà" secondary="ha@example.com" />
    </div>
  )
}
