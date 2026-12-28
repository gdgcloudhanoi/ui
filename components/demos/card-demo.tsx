import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function CardDemo() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>DevFest Cloud Hanoi 2026</CardTitle>
        <CardDescription>Sự kiện thường niên của cộng đồng</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            Sửa
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>Đăng ký đang mở cho người tham dự.</CardContent>
      <CardFooter className="text-muted-foreground">Bản nháp</CardFooter>
    </Card>
  )
}
