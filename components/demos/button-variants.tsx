import { Button } from "@/components/ui/button"

export default function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>Lưu</Button>
      <Button variant="outline">Huỷ</Button>
      <Button variant="secondary">Xem trước</Button>
      <Button variant="ghost">Bỏ qua</Button>
      <Button variant="destructive">Xoá</Button>
      <Button variant="link">Tìm hiểu thêm</Button>
      <Button disabled>Đã đóng</Button>
    </div>
  )
}
