import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonDemo() {
  return (
    <Button>
      Đăng ký ngay
      <ArrowRight data-icon="inline-end" />
    </Button>
  )
}
