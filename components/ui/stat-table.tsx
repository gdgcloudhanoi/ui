import * as React from "react"

import { cn } from "@/lib/utils"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

/**
 * A small report table: a name in the first column, figures in the others.
 * Numbers are written the Vietnamese way, and `null` shows as unknown.
 */
function StatTable({
  label,
  columns,
  rows,
  emptyText = "Chưa có dữ liệu.",
  missingText = "Không có dữ liệu",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** Name of the table for screen readers. */
  label: string
  columns: readonly string[]
  rows: ReadonlyArray<{ key: string; cells: readonly React.ReactNode[] }>
  emptyText?: string
  missingText?: string
}) {
  function content(cell: React.ReactNode) {
    if (typeof cell === "number" && Number.isFinite(cell)) {
      return cell.toLocaleString("vi-VN", { maximumFractionDigits: 2 })
    }
    if (cell === null || cell === undefined || typeof cell === "number") {
      return (
        <>
          <span aria-hidden>—</span>
          <span className="sr-only">{missingText}</span>
        </>
      )
    }
    return cell
  }

  return (
    <div data-slot="stat-table" className={cn("min-w-0 border", className)} {...props}>
      <Table>
        <TableCaption className="sr-only">{label}</TableCaption>
        <TableHeader className="bg-muted">
          <TableRow>
            {columns.map((column, i) => (
              <TableHead key={column} scope="col" className={i > 0 ? "text-right" : undefined}>
                {column}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                {emptyText}
              </TableCell>
            </TableRow>
          ) : (
            rows.map(({ key, cells }) => (
              <TableRow key={key}>
                {columns.map((column, i) =>
                  i === 0 ? (
                    <th
                      key={column}
                      scope="row"
                      className="min-w-32 px-3 py-2 text-left align-middle font-normal wrap-anywhere"
                    >
                      {content(cells[i])}
                    </th>
                  ) : (
                    <TableCell key={column} className="text-right text-muted-foreground tabular-nums">
                      {content(cells[i])}
                    </TableCell>
                  )
                )}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export { StatTable }
