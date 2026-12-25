"use client"

import { RowActions } from "@/components/ui/row-actions"

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 1500))

export default function RowActionsDemo() {
  return (
    <RowActions
      label="Thao tác với an@example.com"
      actions={[
        {
          label: "Gửi lại lời mời",
          confirm: "Gửi lại lời mời tới an@example.com?",
          run: wait,
        },
        {
          label: "Xoá thành viên",
          confirm: "Xoá an@example.com? Không thể hoàn tác.",
          destructive: true,
          run: async () => {
            await wait()
            return { error: "Không thể xoá chủ sở hữu cuối cùng." }
          },
        },
      ]}
    />
  )
}
