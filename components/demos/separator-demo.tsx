import { Separator } from "@/components/ui/separator"

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-sm text-base">
      <p className="font-medium">GDG Cloud Hanoi</p>
      <p className="text-muted-foreground">Cộng đồng Google Cloud tại Hà Nội</p>
      <Separator className="my-4" />
      <div className="flex h-6 items-center gap-4">
        <span>Sự kiện</span>
        <Separator orientation="vertical" />
        <span>Ảnh</span>
        <Separator orientation="vertical" />
        <span>Blog</span>
      </div>
    </div>
  )
}
