import { LegalRow } from "@/components/ui/site-footer"

export default function LegalRowDemo() {
  return (
    <LegalRow
      className="mt-0"
      actions={
        <button type="button" className="hover:text-foreground">
          Tuỳ chọn cookie
        </button>
      }
    >
      DevFest Cloud Hanoi 2026
    </LegalRow>
  )
}
