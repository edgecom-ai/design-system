"use client"

import * as React from "react"
import {
  BookOpen,
  CircleHelp,
  CloudSun,
  House,
  LogOut,
  Mountain,
  Settings,
  Sprout,
  UserRound,
} from "lucide-react"

import { cn } from "@/lib/utils"
import {
  ApplicationShell,
  type ApplicationShellNavItem,
} from "@/components/ui/application-shell"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"

// Weather holds sections that each hold several pages, so it takes the third
// level; Trails and Garden are a handful of pages each, so they stop at two.
const nav: ApplicationShellNavItem[] = [
  { id: "home", label: "Home", icon: House },
  {
    id: "weather",
    label: "Weather",
    icon: CloudSun,
    items: [
      { id: "weather-today", label: "Today" },
      {
        id: "weather-forecasts",
        label: "Forecasts",
        items: [
          { id: "weather-hourly", label: "Hourly" },
          { id: "weather-ten-day", label: "Ten-day" },
          { id: "weather-radar", label: "Radar" },
        ],
      },
      {
        id: "weather-records",
        label: "Records",
        items: [
          { id: "weather-temperature", label: "Temperature" },
          { id: "weather-rainfall", label: "Rainfall" },
          { id: "weather-wind", label: "Wind" },
          { id: "weather-snow", label: "Snow depth" },
        ],
      },
    ],
  },
  {
    id: "trails",
    label: "Trails",
    icon: Mountain,
    items: [
      { id: "trails-map", label: "Map" },
      { id: "trails-conditions", label: "Conditions" },
      { id: "trails-saved", label: "Saved routes" },
    ],
  },
  {
    id: "garden",
    label: "Garden",
    icon: Sprout,
    items: [
      { id: "garden-beds", label: "Beds" },
      { id: "garden-sowing", label: "Sowing calendar" },
    ],
  },
  { id: "journal", label: "Journal", icon: BookOpen },
]

const footerNav: ApplicationShellNavItem[] = [
  { id: "help", label: "Help", icon: CircleHelp },
  { id: "settings", label: "Settings", icon: Settings },
]

type Crumb = { id: string; label: string }

// The labels from the product down to the page — the breadcrumb's trail.
function trailTo(id: string, items: ApplicationShellNavItem[] = [...nav, ...footerNav]): Crumb[] {
  for (const item of items) {
    if (item.id === id) return [item]
    for (const sub of item.items ?? []) {
      if (sub.id === id) return [item, sub]
      const page = sub.items?.find((p) => p.id === id)
      if (page) return [item, sub, page]
    }
  }
  return []
}

const readings = [
  { label: "High", value: "18°", note: "Around 3 pm" },
  { label: "Low", value: "9°", note: "Before dawn" },
  { label: "Chance of rain", value: "40%", note: "Mostly after 6 pm" },
]

const nextHours = [11, 12, 14, 15, 17, 18, 18, 17, 15, 13, 12, 11]

/**
 * A three-level product beside two-level ones: Weather holds sections
 * (Forecasts, Records) that each hold pages, and the shell draws a section as
 * a group row on the expanded rail and as a labelled block in the collapsed
 * rail's flyout. Start it with `defaultOpen={false}` to see the flyout.
 *
 * `className` lets the docs preview embed what is otherwise a full-viewport
 * frame — an app renders it bare.
 */
export function ApplicationShellNestedNavDemo({
  defaultOpen = true,
  className,
}: {
  defaultOpen?: boolean
  className?: string
}) {
  const [active, setActive] = React.useState("weather-hourly")
  const trail = trailTo(active)
  const page = trail[trail.length - 1]

  return (
    <ApplicationShell
      nav={nav}
      footerNav={footerNav}
      activeItem={active}
      onNavigate={(item) => setActive(item.id)}
      defaultOpen={defaultOpen}
      user={{ name: "Sam Whitlow", email: "sam.whitlow@example.com" }}
      userMenu={
        <>
          <DropdownMenuItem>
            <UserRound />
            My account
          </DropdownMenuItem>
          <DropdownMenuItem>
            <LogOut />
            Sign out
          </DropdownMenuItem>
        </>
      }
      heading={
        <Breadcrumb>
          <BreadcrumbList>
            {trail.map((crumb, i) => (
              <React.Fragment key={crumb.id}>
                {i > 0 ? <BreadcrumbSeparator /> : null}
                <BreadcrumbItem>
                  {i === trail.length - 1 ? (
                    <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                  ) : i === 0 ? (
                    <BreadcrumbLink href="#">{crumb.label}</BreadcrumbLink>
                  ) : (
                    // A section is not a page, so its crumb is not a link.
                    crumb.label
                  )}
                </BreadcrumbItem>
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      }
      className={cn(
        // Embedded in the docs: fill the preview box instead of the viewport.
        "relative size-full min-h-0 overflow-hidden [&_[data-slot=sidebar-container]]:absolute [&_[data-slot=sidebar-container]]:h-full",
        className
      )}
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-heading">{page?.label}</h1>
        <p className="text-body text-muted-foreground">Ridgeview station · updated 10 minutes ago</p>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {readings.map((r) => (
          <Card key={r.label}>
            <CardHeader>
              <CardDescription>{r.label}</CardDescription>
              <CardTitle>
                <span className="text-title tabular-nums">{r.value}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <span className="text-caption text-muted-foreground">{r.note}</span>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="mt-3">
        <CardHeader>
          <CardTitle>Temperature — next 12 hours</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-32 items-end gap-1.5" aria-hidden="true">
            {nextHours.map((t, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bg-chart-temperature-500"
                style={{ height: `${(t / 20) * 100}%` }}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </ApplicationShell>
  )
}
