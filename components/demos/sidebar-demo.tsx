import { CalendarIcon, LinkIcon } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

export default function SidebarDemo() {
  return (
    // The transform keeps the fixed sidebar inside this box. Not needed in an app.
    <div className="h-96 w-full transform-gpu overflow-hidden border text-base">
      <SidebarProvider className="h-full min-h-0">
        <Sidebar className="h-full">
          <SidebarHeader className="h-14 justify-center border-b px-4 font-bold">
            GDG Cloud Hanoi
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Nội dung</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive>
                    <CalendarIcon />
                    <span>Sự kiện</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <LinkIcon />
                    <span>Link rút gọn</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="min-w-0 p-2">
          <SidebarTrigger />
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
