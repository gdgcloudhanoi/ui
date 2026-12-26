"use client"

import * as React from "react"
import { CalendarIcon, ImageIcon, UserCircleIcon } from "lucide-react"

import { AppShell, type AppShellItem } from "@/components/ui/app-shell"

const menu: AppShellItem[] = [
  { title: "Sự kiện", href: "/events", icon: <CalendarIcon /> },
  {
    title: "Ảnh",
    icon: <ImageIcon />,
    items: [
      { title: "Tải lên", href: "/photos/upload" },
      { title: "Quản lý", href: "/photos/manage" },
    ],
  },
]

export default function AppShellDemo() {
  // An app passes usePathname() and next/link instead of this state.
  const [pathname, setPathname] = React.useState("/events")

  return (
    // The transform keeps the fixed sidebar inside this box. Not needed in an app.
    <div className="h-112 w-full transform-gpu overflow-hidden border text-base">
      <AppShell
        className="h-full min-h-0"
        menu={menu}
        pathname={pathname}
        renderLink={({ onClick, ...props }) => (
          <a
            {...props}
            onClick={(event) => {
              event.preventDefault()
              setPathname(props.href)
              onClick?.(event)
            }}
          />
        )}
        user={{ name: "an@example.com", secondary: "Chủ sở hữu" }}
        userActions={[
          { label: "Tài khoản", href: "/settings", icon: <UserCircleIcon /> },
        ]}
        onSignOut={() => new Promise((resolve) => setTimeout(resolve, 2000))}
      >
        <p>Trang đang xem: {pathname}</p>
      </AppShell>
    </div>
  )
}
