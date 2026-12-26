"use client"

import * as React from "react"
import { EllipsisVerticalIcon, LogOutIcon } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Identity } from "@/components/ui/identity"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { Spinner } from "@/components/ui/spinner"

type AppShellLink = { title: string; href: string }

/** A link, or a collapsible group of links. Pass only what the user may see. */
type AppShellItem = { icon?: React.ReactNode } & (
  | (AppShellLink & { items?: never })
  | { title: string; href?: never; items: AppShellLink[] }
)

type AppShellUser = { name: string; secondary?: string; image?: string }

type AppShellUserAction = {
  label: string
  icon?: React.ReactNode
} & ({ href: string; onSelect?: never } | { href?: never; onSelect: () => void })

type RenderLink = (
  props: React.ComponentProps<"a"> & { href: string }
) => React.ReactElement

const renderAnchor: RenderLink = (props) => <a {...props} />

/** The link for this path: an exact match, else the closest parent. */
function currentLink(menu: AppShellItem[], pathname: string) {
  return menu
    .flatMap((item) => item.items ?? [item as AppShellLink])
    .filter(
      ({ href }) =>
        pathname === href || (href !== "/" && pathname.startsWith(`${href}/`))
    )
    .sort((a, b) => b.href.length - a.href.length)[0]
}

type AppShellProps = Omit<
  React.ComponentProps<typeof SidebarProvider>,
  "title"
> & {
  menu: AppShellItem[]
  /** The current path, such as `usePathname()`. It marks the current page. */
  pathname: string
  /** Renders every link, such as with `next/link`. Defaults to `<a>`. */
  renderLink?: RenderLink
  user: AppShellUser
  /** Entries of the user menu above the sign-out entry. */
  userActions?: AppShellUserAction[]
  onSignOut: () => void | Promise<void>
  signOutLabel?: string
  /** Shown in the header until the promise from `onSignOut` settles. */
  signingOutLabel?: string
  /** Accessible name of the menu. */
  navLabel?: string
  logo?: React.ReactNode
  homeHref?: string
  /** Header title. Defaults to the title of the current menu entry. */
  title?: React.ReactNode
  /** Controls at the end of the header. */
  actions?: React.ReactNode
}

function AppShell({
  menu,
  pathname,
  renderLink = renderAnchor,
  user,
  userActions,
  onSignOut,
  signOutLabel = "Đăng xuất",
  signingOutLabel = "Đang đăng xuất",
  navLabel = "Menu chính",
  logo = "GDG Cloud Hanoi",
  homeHref = "/",
  title,
  actions,
  children,
  ...props
}: AppShellProps) {
  const current = currentLink(menu, pathname)
  const heading = title ?? current?.title
  const [signingOut, startSignOut] = React.useTransition()

  return (
    <SidebarProvider data-slot="app-shell" {...props}>
      <AppShellSidebar
        menu={menu}
        currentHref={current?.href}
        renderLink={renderLink}
        logo={logo}
        homeHref={homeHref}
        user={user}
        userActions={userActions}
        signingOut={signingOut}
        onSignOut={() =>
          startSignOut(async () => {
            await onSignOut()
          })
        }
        signOutLabel={signOutLabel}
        navLabel={navLabel}
      />
      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4 lg:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-1 h-4 data-vertical:self-center" />
          <div className="min-w-0 flex-1">
            {heading && <h1 className="truncate font-bold">{heading}</h1>}
          </div>
          {/* Always rendered: a live region has to exist before its text changes. */}
          <p role="status" className="shrink-0 text-caption text-muted-foreground">
            {signingOut && (
              <span className="flex items-center gap-2">
                <Spinner role="presentation" aria-label={undefined} aria-hidden />
                {signingOutLabel}
              </span>
            )}
          </p>
          {actions}
        </header>
        <div data-slot="app-shell-content" className="min-w-0 flex-1 p-4 lg:p-6">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

function AppShellSidebar({
  menu,
  currentHref,
  renderLink,
  logo,
  homeHref,
  user,
  userActions = [],
  signingOut,
  onSignOut,
  signOutLabel,
  navLabel,
}: {
  menu: AppShellItem[]
  currentHref: string | undefined
  renderLink: RenderLink
  logo: React.ReactNode
  homeHref: string
  user: AppShellUser
  userActions?: AppShellUserAction[]
  signingOut: boolean
  onSignOut: () => void
  signOutLabel: string
  navLabel: string
}) {
  const { isMobile, setOpenMobile } = useSidebar()
  const close = () => setOpenMobile(false)

  const link = (href: string) =>
    renderLink({
      href,
      onClick: close,
      "aria-current": href === currentHref ? "page" : undefined,
    })

  return (
    <Sidebar collapsible="offcanvas" className="h-full">
      <SidebarHeader className="h-14 justify-center border-b">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="justify-center font-bold"
              render={renderLink({ href: homeHref, onClick: close })}
            >
              {logo}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label={navLabel}>
          <SidebarGroup>
            <SidebarMenu>
              {menu.map((item) =>
                item.items ? (
                  <AppShellGroup
                    key={item.title}
                    item={item}
                    currentHref={currentHref}
                    link={link}
                  />
                ) : (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      isActive={item.href === currentHref}
                      render={link(item.href)}
                    >
                      {item.icon}
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              )}
            </SidebarMenu>
          </SidebarGroup>
        </nav>
      </SidebarContent>
      <SidebarFooter className="border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <SidebarMenuButton
                    size="lg"
                    className="data-popup-open:bg-sidebar-accent"
                  />
                }
              >
                <Identity {...user} className="flex-1" />
                <EllipsisVerticalIcon className="ml-auto" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="min-w-56"
                side={isMobile ? "top" : "right"}
                align="end"
              >
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="font-normal text-foreground">
                    <Identity {...user} />
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                {userActions.length > 0 && (
                  <>
                    <DropdownMenuGroup>
                      {userActions.map((action) => (
                        <DropdownMenuItem
                          key={action.label}
                          render={
                            action.href !== undefined
                              ? link(action.href)
                              : undefined
                          }
                          onClick={action.onSelect}
                        >
                          {action.icon}
                          {action.label}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                  </>
                )}
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    disabled={signingOut}
                    onClick={() => {
                      // The progress, and any error of the app, show on the page behind the sheet.
                      close()
                      onSignOut()
                    }}
                  >
                    <LogOutIcon />
                    {signOutLabel}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

function AppShellGroup({
  item,
  currentHref,
  link,
}: {
  item: AppShellItem & { items: AppShellLink[] }
  currentHref: string | undefined
  link: (href: string) => React.ReactElement
}) {
  const active = item.items.some(({ href }) => href === currentHref)
  const [open, setOpen] = React.useState(active)
  const [wasActive, setWasActive] = React.useState(active)

  // Open the group when navigation moves into it.
  if (active !== wasActive) {
    setWasActive(active)
    if (active) setOpen(true)
  }

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="group/collapsible"
      render={<SidebarMenuItem />}
    >
      <CollapsibleTrigger render={<SidebarMenuButton />}>
        {item.icon}
        <span className="flex-1 truncate">{item.title}</span>
        <span aria-hidden className="ml-auto font-mono text-code">
          {open ? "−" : "+"}
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <SidebarMenuSub>
          {item.items.map((sub) => (
            <SidebarMenuSubItem key={sub.href}>
              <SidebarMenuSubButton
                isActive={sub.href === currentHref}
                render={link(sub.href)}
              >
                <span>{sub.title}</span>
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))}
        </SidebarMenuSub>
      </CollapsibleContent>
    </Collapsible>
  )
}

export {
  AppShell,
  type AppShellItem,
  type AppShellLink,
  type AppShellUser,
  type AppShellUserAction,
}
