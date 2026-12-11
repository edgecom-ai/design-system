"use client"

import * as React from "react"
import {
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  MapPin,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Logo } from "@/components/ui/logo"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarMenuSubmenu,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"

/**
 * The Edgecom portal shell — the one page frame every client-portal screen
 * renders inside: a collapsible icon-rail `sidebar` with the logo, the product
 * navigation and the account menu; a top bar with the rail toggle, search, the
 * location switcher, the app's own actions and the theme toggle; and the
 * scrolling content area. It is composed from the registry's own primitives,
 * so an active item, a menu, a tooltip or a badge inside it is the same one
 * found everywhere else.
 *
 * `ApplicationShell` is the whole frame from data — pass `nav`, `activeItem`,
 * `user`, `locations` and the page as children. The parts it is built from are
 * exported too, for an app that needs a different header cluster or a second
 * navigation group.
 *
 * The frame is bound to the viewport (`h-svh`): the
 * header stays put and `ApplicationShellContent` is the one scrollport, so a
 * page never scrolls the top bar away and a sticky table header has a
 * container to stick to. The content area already pads the page (`p-4`,
 * `md:p-6`) — a page adds no padding and no max-width of its own.
 */

type ApplicationShellNavLeaf = {
  /** Stable id; `activeItem` matches on it. */
  id: string
  label: string
  /** Where the item navigates. Omit it and the item is a button that calls `onNavigate`. */
  href?: string
  /** A lucide icon component. Sub-items carry one too, as the portal's do. */
  icon?: React.ComponentType<{ className?: string }>
}

// A page below the first level. `items` is typed away, so nesting a fourth
// level is a type error rather than data the rail would drop.
type NavPage = ApplicationShellNavLeaf & { items?: never }

/**
 * A second-level item that holds pages of its own: the third level, and the
 * deepest the rail goes. It opens and closes its pages and is never a page
 * itself, so it takes no `href`.
 */
type ApplicationShellNavSection = {
  /** Stable id. */
  id: string
  label: string
  icon?: React.ComponentType<{ className?: string }>
  /** A section opens and closes; it does not navigate. */
  href?: never
  /** Its pages, in order. Pages only: a fourth level is a type error. */
  items: NavPage[]
}

type ApplicationShellNavItem = ApplicationShellNavLeaf & {
  /** A count or short tag shown at the row's end while the rail is expanded. */
  badge?: React.ReactNode
  /**
   * Sub-pages; the item becomes a collapsible submenu (a hover flyout when the
   * rail is collapsed). A sub-item with `items` of its own is a section.
   */
  items?: (NavPage | ApplicationShellNavSection)[]
}

type ApplicationShellUser = {
  name: string
  email?: string
  /** Avatar image URL; the initials show when it is missing or fails. */
  avatar?: string
  /** Defaults to the first letters of the first two words of `name`. */
  initials?: string
}

type ApplicationShellLocation = {
  /** Stable id; `location` and `onLocationChange` speak in it. */
  id: string
  name: string
  /** A second label at the end of the row, such as the city. Search matches it too. */
  meta?: string
}

type NavLinkProps = {
  /**
   * Render a navigation item with the app's router — `(item) => <Link to={item.href} />`.
   * Without it, an item with an `href` is a plain anchor and one without is a button.
   */
  renderLink?: (item: ApplicationShellNavLeaf) => React.ReactElement
  /** Called when an item without an `href` (or any item, alongside navigation) is chosen. */
  onNavigate?: (item: ApplicationShellNavLeaf) => void
}

// Wrapped primitives keep their own `data-slot` (they spread props onto the
// element that carries it, so setting one here would replace theirs and break
// every selector that targets it); the shell's parts are addressable through
// `data-part` instead. Plain elements this file owns carry `data-slot`.
const ApplicationShellContext = React.createContext<
  NavLinkProps & { activeItem?: string }
>({})

const isGrouped = (
  nav: ApplicationShellNavItem[] | ApplicationShellNavItem[][]
): nav is ApplicationShellNavItem[][] => Array.isArray(nav[0])

// A section with no pages has nothing to open, so it draws as a page row.
const isSection = (
  item: NavPage | ApplicationShellNavSection
): item is ApplicationShellNavSection => Boolean(item.items?.length)

const sectionHolds = (section: ApplicationShellNavSection, id: string | undefined) =>
  id != null && (section.id === id || section.items.some((page) => page.id === id))

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("")
}

// Shows its children on one side of the phone breakpoint only. The sidebar
// already tracks that breakpoint, so this reads it instead of measuring again.
function ShellBreakpoint({
  phone,
  children,
}: {
  phone: boolean
  children: React.ReactNode
}) {
  const { isMobile } = useSidebar()
  return isMobile === phone ? <>{children}</> : null
}

function useNavRender(item: ApplicationShellNavLeaf) {
  const { renderLink, onNavigate } = React.useContext(ApplicationShellContext)
  // The element is a render template: useRender merges the menu button's
  // children (icon + label) into it, so it is never rendered empty.
  const render = renderLink
    ? renderLink(item)
    : item.href
      ? // eslint-disable-next-line jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label
        <a href={item.href} />
      : undefined
  const onClick = onNavigate ? () => onNavigate(item) : undefined
  return { render, onClick }
}

// ---------------------------------------------------------------------------
// Root
// ---------------------------------------------------------------------------

function ApplicationShell({
  nav,
  footerNav,
  activeItem,
  renderLink,
  onNavigate,
  user,
  userMenu,
  locations,
  location,
  onLocationChange,
  locationsPending = false,
  heading,
  search = false,
  actions,
  themeToggle = true,
  collapsible = "icon",
  defaultOpen,
  open,
  onOpenChange,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> &
  NavLinkProps & {
    /** Top-level navigation, in order — or several groups, drawn with a separator between them. */
    nav: ApplicationShellNavItem[] | ApplicationShellNavItem[][]
    /** Items docked above the account menu — typically Settings. */
    footerNav?: ApplicationShellNavItem[]
    /** The id of the current item or sub-item. */
    activeItem?: string
    /** The signed-in user; renders the account menu in the sidebar footer. */
    user?: ApplicationShellUser
    /** Items for the account menu — `DropdownMenuItem`s — under the user's name. */
    userMenu?: React.ReactNode
    /**
     * The locations the user can switch between. Renders the location switcher
     * in the top bar, which moves into the rail on a phone. One location is
     * still named, but it cannot be opened.
     */
    locations?: ApplicationShellLocation[]
    /** The id of the location in focus. Defaults to the first. */
    location?: string
    onLocationChange?: (id: string) => void
    /** The locations are still loading: a skeleton keeps the switcher's place until they arrive. */
    locationsPending?: boolean
    /** What the top bar says after the rail toggle — the page's breadcrumb. */
    heading?: React.ReactNode
    /** Show the global search field in the top bar. */
    search?: boolean | { placeholder?: string; value?: string; onChange?: (value: string) => void }
    /** The app's own top-bar controls — notifications, help — placed before the theme toggle. */
    actions?: React.ReactNode
    /** The light/dark toggle in the top bar. It flips `.dark` on `<html>`. */
    themeToggle?: boolean
    collapsible?: React.ComponentProps<typeof Sidebar>["collapsible"]
    defaultOpen?: boolean
    open?: boolean
    onOpenChange?: (open: boolean) => void
    /** The page. */
    children?: React.ReactNode
  }) {
  const ctx = React.useMemo(
    () => ({ renderLink, onNavigate, activeItem }),
    [renderLink, onNavigate, activeItem]
  )
  const hasLocations = locationsPending || Boolean(locations?.length)
  const locationSwitcher = (props: { align: "start" | "end"; className?: string }) => (
    <ApplicationShellLocationSwitcher
      locations={locations ?? []}
      value={location}
      onValueChange={onLocationChange}
      pending={locationsPending}
      {...props}
    />
  )
  return (
    <ApplicationShellContext.Provider value={ctx}>
      <SidebarProvider
        data-part="application-shell"
        defaultOpen={defaultOpen}
        open={open}
        onOpenChange={onOpenChange}
        // Bound to the viewport, so the header stays and the content scrolls.
        className={cn("h-svh overflow-hidden", className)}
        {...props}
      >
        <ApplicationShellSidebar
          collapsible={collapsible}
          // A phone's top bar has room for the breadcrumb alone, so the
          // switcher moves into the rail, under the logo.
          headerContent={
            hasLocations ? (
              <ShellBreakpoint phone>{locationSwitcher({ align: "start" })}</ShellBreakpoint>
            ) : null
          }
          footer={
            <ApplicationShellSidebarFooter>
              {footerNav?.length ? <ApplicationShellNav items={footerNav} bare /> : null}
              {user ? <ApplicationShellUserMenu user={user}>{userMenu}</ApplicationShellUserMenu> : null}
            </ApplicationShellSidebarFooter>
          }
        >
          {(isGrouped(nav) ? nav : [nav]).map((group, i) => (
            <React.Fragment key={i}>
              {i > 0 ? <SidebarSeparator /> : null}
              <ApplicationShellNav items={group} />
            </React.Fragment>
          ))}
        </ApplicationShellSidebar>
        <SidebarInset className="min-w-0 overflow-hidden">
          <ApplicationShellHeader heading={heading}>
            {search ? (
              <ApplicationShellSearch {...(typeof search === "object" ? search : {})} />
            ) : null}
            <ApplicationShellActions>
              {hasLocations ? (
                <ShellBreakpoint phone={false}>
                  {/* The cluster's icon buttons sit close; the switcher stands apart from them. */}
                  {locationSwitcher({ align: "end", className: "mr-2" })}
                </ShellBreakpoint>
              ) : null}
              {actions}
              {themeToggle ? <ApplicationShellThemeToggle /> : null}
            </ApplicationShellActions>
          </ApplicationShellHeader>
          <ApplicationShellContent>{children}</ApplicationShellContent>
        </SidebarInset>
      </SidebarProvider>
    </ApplicationShellContext.Provider>
  )
}

// ---------------------------------------------------------------------------
// Sidebar column
// ---------------------------------------------------------------------------

/**
 * The rail: logo header, then the navigation passed as children, which scrolls
 * on its own when it outgrows the rail, then `footer`, which stays put.
 */
function ApplicationShellSidebar({
  className,
  children,
  collapsible = "icon",
  headerContent,
  footer,
  ...props
}: React.ComponentProps<typeof Sidebar> & {
  /**
   * Under the logo, in the rail's header. The shell puts the location switcher
   * here on a phone. Hidden while the rail is collapsed to icons.
   */
  headerContent?: React.ReactNode
  /**
   * Docked under the navigation, outside its scroll — typically an
   * `ApplicationShellSidebarFooter`. A long open menu scrolls past it and
   * never moves it.
   */
  footer?: React.ReactNode
}) {
  return (
    <Sidebar
      data-part="application-shell-sidebar"
      collapsible={collapsible}
      className={className}
      {...props}
    >
      <SidebarHeader>
        <div className="flex h-8 items-center px-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
          <Logo className="h-6 w-auto group-data-[collapsible=icon]:hidden" />
          <Logo
            variant="mark"
            className="hidden h-6 w-auto group-data-[collapsible=icon]:inline-flex"
          />
        </div>
        {headerContent != null ? (
          // `empty:hidden` drops the slot's gap when its content renders nothing.
          <div
            data-slot="application-shell-sidebar-header-content"
            className="flex min-w-0 flex-col items-start gap-2 px-1 empty:hidden group-data-[collapsible=icon]:hidden *:max-w-full"
          >
            {headerContent}
          </div>
        ) : null}
      </SidebarHeader>
      <SidebarContent>{children}</SidebarContent>
      {footer}
    </Sidebar>
  )
}

/**
 * One navigation group. Items with `items` render as submenus, and a sub-item
 * with `items` of its own as an `ApplicationShellNavSection`. `bare` drops the
 * group's own padding — for the footer, whose `SidebarFooter` already pads, so
 * its rows line up with the main navigation on the collapsed rail.
 */
function ApplicationShellNav({
  items,
  bare = false,
  className,
  ...props
}: React.ComponentProps<typeof SidebarGroup> & {
  items: ApplicationShellNavItem[]
  bare?: boolean
}) {
  const menu = (
    <SidebarMenu>
      {items.map((item) =>
        item.items?.length ? (
          <ApplicationShellNavSubmenu key={item.id} item={item} />
        ) : (
          <ApplicationShellNavItem key={item.id} item={item} />
        )
      )}
    </SidebarMenu>
  )
  if (bare) return menu
  return (
    <SidebarGroup data-part="application-shell-nav" className={className} {...props}>
      <SidebarGroupContent>{menu}</SidebarGroupContent>
    </SidebarGroup>
  )
}

function ApplicationShellNavItem({ item }: { item: ApplicationShellNavItem }) {
  const { activeItem } = React.useContext(ApplicationShellContext)
  const { render, onClick } = useNavRender(item)
  const Icon = item.icon
  const isActive = activeItem === item.id
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={isActive}
        tooltip={item.label}
        render={render}
        onClick={onClick}
        aria-current={isActive ? "page" : undefined}
      >
        {Icon ? <Icon /> : null}
        <span>{item.label}</span>
      </SidebarMenuButton>
      {item.badge != null ? <SidebarMenuBadge>{item.badge}</SidebarMenuBadge> : null}
    </SidebarMenuItem>
  )
}

function ApplicationShellNavSubmenu({ item }: { item: ApplicationShellNavItem }) {
  const { activeItem } = React.useContext(ApplicationShellContext)
  const { render, onClick } = useNavRender(item)
  const Icon = item.icon
  const childActive =
    item.items?.some(
      (s) => s.id === activeItem || (isSection(s) && sectionHolds(s, activeItem))
    ) ?? false
  const isActive = activeItem === item.id || childActive
  const [open, setOpen] = React.useState(isActive)
  // Which sections are open lives here rather than in each section: folding
  // the product unmounts its panel, and collapsing the rail swaps it for the
  // flyout, and the user's choice has to outlast both.
  const [openSections, setOpenSections] = React.useState<ReadonlySet<string>>(
    () =>
      new Set(
        item.items
          ?.filter((s) => isSection(s) && sectionHolds(s, activeItem))
          .map((s) => s.id)
      )
  )
  const setSectionOpen = (id: string, next: boolean) =>
    setOpenSections((prev) => {
      const set = new Set(prev)
      if (next) set.add(id)
      else set.delete(id)
      return set
    })
  return (
    <SidebarMenuItem>
      <SidebarMenuSubmenu
        label={item.label}
        open={open}
        onOpenChange={setOpen}
        nativeButton={!render}
        trigger={
          <SidebarMenuButton
            isActive={isActive}
            render={render}
            onClick={onClick}
            aria-current={activeItem === item.id ? "page" : undefined}
          >
            {Icon ? <Icon /> : null}
            <span>{item.label}</span>
            <ChevronRight
              className={cn("ml-auto transition-transform", open && "rotate-90")}
            />
          </SidebarMenuButton>
        }
      >
        {item.items?.map((sub) =>
          isSection(sub) ? (
            <ApplicationShellNavSection
              key={sub.id}
              item={sub}
              open={openSections.has(sub.id)}
              onOpenChange={(next) => setSectionOpen(sub.id, next)}
            />
          ) : (
            <ApplicationShellNavSubItem key={sub.id} item={sub} />
          )
        )}
      </SidebarMenuSubmenu>
    </SidebarMenuItem>
  )
}

/**
 * A section of a product: a second-level row that holds pages of its own, the
 * third level. On the expanded rail, and in the sheet on a phone, it is a
 * group row — a button that opens and closes its pages and never navigates,
 * with its chevron at the row's end. Its pages sit one step further in, on the
 * same faces as the rows above them. In the collapsed rail's flyout it is a
 * labelled block of its pages, never a flyout of its own.
 *
 * It opens by default when `activeItem` is one of its pages, and its label
 * takes the medium weight while it holds the current page; only the page row
 * is highlighted and carries `aria-current`. Pass `open` and `onOpenChange` to
 * hold the state yourself — `ApplicationShellNav` does, so a section the user
 * opened stays open when they navigate elsewhere.
 */
function ApplicationShellNavSection({
  item,
  open: openProp,
  defaultOpen,
  onOpenChange,
}: {
  item: ApplicationShellNavSection
  /** Open or closed, when you hold the state. */
  open?: boolean
  /** Where an uncontrolled section starts. Defaults to whether it holds `activeItem`. */
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const { activeItem } = React.useContext(ApplicationShellContext)
  const { state, isMobile } = useSidebar()
  const holdsCurrent = sectionHolds(item, activeItem)
  const [openState, setOpenState] = React.useState(defaultOpen ?? holdsCurrent)
  const open = openProp ?? openState
  const labelId = React.useId()
  const Icon = item.icon
  const pages = item.items.map((page) => (
    <ApplicationShellNavSubItem key={page.id} item={page} />
  ))

  // Collapsed rail: the product's flyout is already open, and a flyout inside
  // it would hide the pages behind a second hover. The section is a heading
  // over its pages instead, ruled off from whatever sits beside it, as a
  // dropdown-menu sets off its groups.
  if (state === "collapsed" && !isMobile) {
    return (
      <li
        data-part="application-shell-nav-section"
        data-slot="application-shell-nav-section"
        // A rule above unless it opens the list, and one below when a page
        // follows (a following section draws its own).
        className="-mx-1 flex flex-col gap-1 border-border px-1 not-first:border-t not-first:pt-1 [&:has(+li:not([data-part=application-shell-nav-section]))]:border-b [&:has(+li:not([data-part=application-shell-nav-section]))]:pb-1"
      >
        <div
          id={labelId}
          data-slot="application-shell-nav-section-label"
          className="px-2 pt-1 pb-1.5 text-caption text-muted-foreground"
        >
          {item.label}
        </div>
        <ul
          aria-labelledby={labelId}
          data-slot="application-shell-nav-section-list"
          className="flex w-full min-w-0 flex-col gap-1"
        >
          {pages}
        </ul>
      </li>
    )
  }

  return (
    <SidebarMenuSubItem data-part="application-shell-nav-section">
      <Collapsible
        open={open}
        onOpenChange={(next) => {
          setOpenState(next)
          onOpenChange?.(next)
        }}
      >
        <CollapsibleTrigger
          render={
            <SidebarMenuSubButton
              // eslint-disable-next-line jsx-a11y/control-has-associated-label -- render template; the label is the child span
              render={<button type="button" />}
              className={cn(holdsCurrent && "font-medium")}
            >
              {Icon ? <Icon /> : null}
              <span className="min-w-0 truncate">{item.label}</span>
              <ChevronRight
                className={cn("ml-auto transition-transform", open && "rotate-90")}
              />
            </SidebarMenuSubButton>
          }
        />
        <CollapsibleContent>
          <SidebarMenuSub>{pages}</SidebarMenuSub>
        </CollapsibleContent>
      </Collapsible>
    </SidebarMenuSubItem>
  )
}

function ApplicationShellNavSubItem({ item }: { item: ApplicationShellNavLeaf }) {
  const { activeItem } = React.useContext(ApplicationShellContext)
  const { render, onClick } = useNavRender(item)
  const isActive = activeItem === item.id
  const Icon = item.icon
  return (
    <SidebarMenuSubItem>
      <SidebarMenuSubButton
        isActive={isActive}
        // eslint-disable-next-line jsx-a11y/control-has-associated-label -- render template; the label is the child span
        render={render ?? <button type="button" />}
        onClick={onClick}
        aria-current={isActive ? "page" : undefined}
      >
        {Icon ? <Icon /> : null}
        <span>{item.label}</span>
      </SidebarMenuSubButton>
    </SidebarMenuSubItem>
  )
}

/** The bottom of the rail — footer navigation and the account menu. */
function ApplicationShellSidebarFooter({
  className,
  ...props
}: React.ComponentProps<typeof SidebarFooter>) {
  return (
    <SidebarFooter
      data-part="application-shell-sidebar-footer"
      className={cn("mt-auto", className)}
      {...props}
    />
  )
}

/** The signed-in user, docked bottom-left, opening the account menu. */
function ApplicationShellUserMenu({
  user,
  children,
  align = "start",
}: {
  user: ApplicationShellUser
  /** `DropdownMenuItem`s (and separators) under the user's name. */
  children?: React.ReactNode
  align?: React.ComponentProps<typeof DropdownMenuContent>["align"]
}) {
  const initials = user.initials ?? initialsOf(user.name)
  return (
    // The rule above the block spans the rail's full width — the footer's own
    // padding is undone and re-applied inside.
    <SidebarMenu
      data-part="application-shell-user-menu"
      className="-mx-2 border-t border-sidebar-border px-2 pt-2"
    >
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                tooltip={user.name}
                aria-label={`Account: ${user.name}`}
                className="group-data-[collapsible=icon]:justify-center"
              >
                <Avatar size="sm">
                  {user.avatar ? <AvatarImage src={user.avatar} alt="" /> : null}
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
                <div className="flex min-w-0 flex-1 flex-col text-left group-data-[collapsible=icon]:hidden">
                  <span className="truncate text-body-sm font-medium">{user.name}</span>
                  {user.email ? (
                    <span className="truncate text-caption text-sidebar-foreground/70">
                      {user.email}
                    </span>
                  ) : null}
                </div>
                <ChevronsUpDown className="ml-auto size-3.5 shrink-0 text-sidebar-foreground/70 group-data-[collapsible=icon]:hidden" />
              </SidebarMenuButton>
            }
          />
          {/* Opens upward, as wide as the block it opens from; a compact floor on the collapsed rail. */}
          <DropdownMenuContent
            align={align}
            side="top"
            sideOffset={8}
            className="w-(--anchor-width) min-w-56"
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="flex items-center gap-2 font-normal">
                <Avatar size="sm">
                  {user.avatar ? <AvatarImage src={user.avatar} alt="" /> : null}
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
                <div className="flex min-w-0 flex-col">
                  <span className="truncate text-body-sm font-medium text-foreground">{user.name}</span>
                  {user.email ? (
                    <span className="truncate text-caption text-muted-foreground">
                      {user.email}
                    </span>
                  ) : null}
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            {children ? (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>{children}</DropdownMenuGroup>
              </>
            ) : null}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

// ---------------------------------------------------------------------------
// Main column
// ---------------------------------------------------------------------------

/**
 * The top bar: the rail toggle, the page's `heading` (its breadcrumb) beside
 * it, then whatever is passed — search, actions.
 */
function ApplicationShellHeader({
  className,
  heading,
  children,
  ...props
}: React.ComponentProps<"header"> & {
  /** The page's breadcrumb, after the rail toggle. The page itself carries no breadcrumb. */
  heading?: React.ReactNode
}) {
  return (
    <header
      data-slot="application-shell-header"
      className={cn(
        "flex h-14 shrink-0 items-center gap-3 border-b border-border bg-background px-4",
        className
      )}
      {...props}
    >
      <SidebarTrigger aria-label="Toggle navigation" />
      {heading != null ? (
        // One line: a breadcrumb in the top bar never wraps, it truncates.
        <div
          data-slot="application-shell-heading"
          className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden whitespace-nowrap [&_[data-slot=breadcrumb-list]]:flex-nowrap"
        >
          {heading}
        </div>
      ) : null}
      {children}
    </header>
  )
}

/** Global search in the top bar. Hidden on phones, where the rail's search takes over. */
function ApplicationShellSearch({
  placeholder = "Search sites, meters…",
  value,
  onChange,
  className,
  ...props
}: Omit<React.ComponentProps<typeof InputGroup>, "onChange"> & {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
}) {
  return (
    <InputGroup
      data-part="application-shell-search"
      className={cn("hidden max-w-xs sm:flex", className)}
      {...props}
    >
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupInput
        type="search"
        aria-label="Search"
        placeholder={placeholder}
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
      />
    </InputGroup>
  )
}

/** The right-hand cluster of the top bar. */
function ApplicationShellActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="application-shell-actions"
      className={cn("ml-auto flex items-center gap-1", className)}
      {...props}
    />
  )
}

/**
 * Switch the location every screen reads. The trigger is an outline pill with
 * the location's name. With several locations it opens a popover: a heading,
 * a search field that filters the list already loaded, and the rows. Choosing
 * a row closes it. With one location the pill still names it but does not
 * open, since there is nothing to choose. While the locations load, a skeleton
 * the pill's size keeps its place.
 */
function ApplicationShellLocationSwitcher({
  locations,
  value,
  onValueChange,
  pending = false,
  label = "Switch location",
  searchPlaceholder = "Search locations",
  emptyMessage = "No location matches your search.",
  clearSearchLabel = "Clear search",
  align = "end",
  className,
}: {
  locations: ApplicationShellLocation[]
  /** The id of the location in focus. Defaults to the first. */
  value?: string
  onValueChange?: (id: string) => void
  /** The locations are still loading. Shows the skeleton. */
  pending?: boolean
  /** The popover's heading. The trigger's accessible name begins with it. */
  label?: string
  searchPlaceholder?: string
  /** Shown in place of the rows when the search matches nothing. */
  emptyMessage?: string
  /** The accessible name of the button that clears the search. */
  clearSearchLabel?: string
  align?: React.ComponentProps<typeof PopoverContent>["align"]
  /** On whichever element renders: the pill, the trigger or the skeleton. */
  className?: string
}) {
  const [internal, setInternal] = React.useState<string>()
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const searchRef = React.useRef<HTMLInputElement>(null)

  if (pending) {
    return (
      <Skeleton
        data-part="application-shell-location-switcher"
        className={cn("h-6 w-28 rounded-4xl", className)}
      />
    )
  }

  const current =
    locations.find((l) => l.id === (value ?? internal)) ?? locations[0]
  if (!current) return null

  const pill = "h-6 max-w-64 pl-2.5"

  if (locations.length === 1) {
    return (
      <Badge
        data-part="application-shell-location-switcher"
        variant="outline"
        className={cn(pill, "pr-2.5", className)}
      >
        <MapPin className="text-muted-foreground" />
        <span className="min-w-0 truncate">{current.name}</span>
      </Badge>
    )
  }

  const needle = query.trim().toLowerCase()
  const matches = needle
    ? locations.filter((l) =>
        [l.name, l.meta].some((text) => text?.toLowerCase().includes(needle))
      )
    : locations

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        // A fresh search on every open, so a filter from last time never hides
        // the location in focus.
        if (next) setQuery("")
        setOpen(next)
      }}
    >
      <PopoverTrigger
        data-part="application-shell-location-switcher"
        aria-label={`${label}: ${current.name}`}
        render={
          <Badge
            variant="outline"
            // eslint-disable-next-line jsx-a11y/control-has-associated-label -- render template; the label is the trigger's content and aria-label
            render={<button type="button" />}
            className={cn(
              pill,
              "pr-1.5 hover:bg-ghost-hover aria-expanded:bg-ghost-hover",
              className
            )}
          />
        }
      >
        <MapPin className="text-muted-foreground" />
        <span className="min-w-0 truncate">{current.name}</span>
        <ChevronDown className="text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent
        align={align}
        aria-label={label}
        className="flex w-72 flex-col p-2"
      >
        <p
          data-slot="application-shell-location-switcher-heading"
          className="px-2 py-1.5 text-caption text-muted-foreground"
        >
          {label}
        </p>
        <InputGroup className="mb-2">
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput
            ref={searchRef}
            aria-label={searchPlaceholder}
            placeholder={searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query ? (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-xs"
                aria-label={clearSearchLabel}
                onClick={() => {
                  setQuery("")
                  searchRef.current?.focus()
                }}
              >
                <X />
              </InputGroupButton>
            </InputGroupAddon>
          ) : null}
        </InputGroup>
        {matches.length ? (
          // Eight rows show before the list scrolls.
          <div
            data-slot="application-shell-location-list"
            className="flex max-h-68 flex-col gap-0.5 overflow-y-auto overscroll-contain"
          >
            {matches.map((l) => {
              const selected = l.id === current.id
              return (
                <button
                  key={l.id}
                  type="button"
                  data-slot="application-shell-location-option"
                  aria-current={selected ? "true" : undefined}
                  onClick={() => {
                    setInternal(l.id)
                    onValueChange?.(l.id)
                    setOpen(false)
                  }}
                  // No tick on the current row. The trigger names it, and its
                  // fill is the selected one (`accent`), which a hovered row's
                  // neutral step never matches.
                  className={cn(
                    "flex w-full shrink-0 items-center justify-between gap-3 rounded-md px-2 py-1.5 text-left text-body-sm text-foreground transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                    selected ? "bg-accent" : "hover:bg-ghost-hover"
                  )}
                >
                  <span className="min-w-0 truncate">{l.name}</span>
                  {l.meta ? (
                    <span className="shrink-0 text-caption whitespace-nowrap text-muted-foreground">
                      {l.meta}
                    </span>
                  ) : null}
                </button>
              )
            })}
          </div>
        ) : (
          <p className="px-2 py-4 text-center text-body text-muted-foreground">
            {emptyMessage}
          </p>
        )}
      </PopoverContent>
    </Popover>
  )
}

/** Flips the `.dark` class on `<html>` — the design system's theme switch. */
function ApplicationShellThemeToggle({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "children">) {
  const [dark, setDark] = React.useState(false)

  // Mirror the document so the icon stays right when the theme changes elsewhere.
  React.useEffect(() => {
    const root = document.documentElement
    const sync = () => setDark(root.classList.contains("dark"))
    sync()
    const obs = new MutationObserver(sync)
    obs.observe(root, { attributes: true, attributeFilter: ["class"] })
    return () => obs.disconnect()
  }, [])

  return (
    <Button
      data-part="application-shell-theme-toggle"
      variant="ghost"
      size="icon-sm"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      onClick={() => document.documentElement.classList.toggle("dark")}
      className={className}
      {...props}
    >
      {dark ? <Sun /> : <Moon />}
    </Button>
  )
}

/**
 * The scrolling page area beside the rail — the frame's one scrollport — on
 * `muted` so the page's cards stand off it. It pads the page (`p-4`, `md:p-6`);
 * the page adds no padding and no max-width of its own.
 */
function ApplicationShellContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="application-shell-content"
      className={cn("min-h-0 flex-1 overflow-y-auto bg-muted p-4 md:p-6", className)}
      {...props}
    />
  )
}

export {
  ApplicationShell,
  ApplicationShellSidebar,
  ApplicationShellNav,
  ApplicationShellNavSection,
  ApplicationShellSidebarFooter,
  ApplicationShellUserMenu,
  ApplicationShellHeader,
  ApplicationShellSearch,
  ApplicationShellActions,
  ApplicationShellLocationSwitcher,
  ApplicationShellThemeToggle,
  ApplicationShellContent,
}
export type {
  ApplicationShellLocation,
  ApplicationShellNavItem,
  ApplicationShellNavLeaf,
  ApplicationShellUser,
}
// `ApplicationShellNavSection` is both the part and its data type; the value
// export above carries the type with it.
