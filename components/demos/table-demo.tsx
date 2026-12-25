import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const links = [
  { slug: "/devfest", target: "gdgcloudhanoi.dev/events/devfest", clicks: 1204 },
  { slug: "/photos", target: "gdgcloudhanoi.dev/photos", clicks: 356 },
]

export default function TableDemo() {
  return (
    <div className="w-full min-w-0">
      <Table>
        <TableCaption>Link rút gọn</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Đường dẫn</TableHead>
            <TableHead>Đích</TableHead>
            <TableHead className="text-right">Lượt bấm</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {links.map((link) => (
            <TableRow key={link.slug}>
              <TableCell className="font-medium">{link.slug}</TableCell>
              <TableCell className="text-muted-foreground">{link.target}</TableCell>
              <TableCell className="text-right tabular-nums">{link.clicks}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
