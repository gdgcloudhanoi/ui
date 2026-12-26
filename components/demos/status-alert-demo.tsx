import { Button } from "@/components/ui/button"
import { StatusAlert } from "@/components/ui/status-alert"

export default function StatusAlertDemo() {
  return (
    // These are part of the page, so they are not announced.
    <div className="flex w-full max-w-md flex-col gap-3">
      <StatusAlert status="success" title="Check-in thành công lúc 09:12" announce={false}>
        nguyen.van.a@example.com
      </StatusAlert>
      <StatusAlert status="warning" title="Vé đã check-in lúc 08:47" announce={false}>
        nguyen.van.a@example.com
      </StatusAlert>
      <StatusAlert
        status="error"
        title="Không ghi được check-in"
        announce={false}
        action={
          <Button variant="outline" size="sm">
            Thử lại
          </Button>
        }
      />
      <StatusAlert status="info" announce={false}>
        Đưa mã QR trên vé vào khung hình.
      </StatusAlert>
    </div>
  )
}
