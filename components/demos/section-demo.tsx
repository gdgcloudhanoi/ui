import { Section, SectionLabel } from "@/components/ui/section"

export default function SectionDemo() {
  return (
    <div className="w-full border border-border text-base">
      <Section>
        <SectionLabel>Về sự kiện</SectionLabel>
        <p className="text-muted-foreground">
          Một ngày chia sẻ về Google Cloud và AI tại Hà Nội.
        </p>
      </Section>
      <Section>
        <SectionLabel>
          Ảnh sự kiện{" "}
          <span className="font-normal text-muted-foreground">[128]</span>
        </SectionLabel>
        <p className="text-muted-foreground">
          Xem lại những khoảnh khắc của chương trình.
        </p>
      </Section>
    </div>
  )
}
