import { NoticeBar } from "@/components/ui/notice-bar"

export default function NoticeBarDemo() {
  return (
    <div className="w-full border-x border-t border-border">
      <NoticeBar
        label="Xem lại DevFest Cloud Hanoi 2026"
        href="https://gdgcloudhanoi.dev/photos"
      />
    </div>
  )
}
