import { CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button variant="outline" size="icon" aria-label="Sao chép liên kết" />
        }
      >
        <CopyIcon />
      </TooltipTrigger>
      <TooltipContent>Sao chép liên kết</TooltipContent>
    </Tooltip>
  )
}
