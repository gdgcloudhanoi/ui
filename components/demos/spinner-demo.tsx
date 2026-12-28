import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function SpinnerDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <Spinner />
      <Spinner className="size-6 text-primary" />
      <Button disabled>
        <Spinner data-icon="inline-start" aria-label="Đang gửi" />
        Gửi
      </Button>
    </div>
  )
}
