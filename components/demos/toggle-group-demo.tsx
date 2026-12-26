"use client"

import * as React from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function ToggleGroupDemo() {
  const [shape, setShape] = React.useState("all")

  return (
    <div className="flex flex-col items-center gap-4">
      <ToggleGroup
        aria-label="Hướng ảnh"
        variant="outline"
        value={[shape]}
        // Keeps one choice: pressing the chosen one again changes nothing.
        onValueChange={(value) => value[0] && setShape(value[0])}
      >
        <ToggleGroupItem value="all">Tất cả</ToggleGroupItem>
        <ToggleGroupItem value="landscape">Ngang</ToggleGroupItem>
        <ToggleGroupItem value="portrait">Dọc</ToggleGroupItem>
        <ToggleGroupItem value="square">Vuông</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup aria-label="Cột hiển thị" multiple defaultValue={["name"]}>
        <ToggleGroupItem value="name">Tên</ToggleGroupItem>
        <ToggleGroupItem value="camera">Máy ảnh</ToggleGroupItem>
        <ToggleGroupItem value="size">Dung lượng</ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
