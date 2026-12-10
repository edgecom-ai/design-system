"use client"

import * as React from "react"

import {
  ApplicationShellLocationSwitcher,
  type ApplicationShellLocation,
} from "@/components/ui/application-shell"

const locations: ApplicationShellLocation[] = [
  { id: "harbourline", name: "Harbourline Cold Storage", meta: "Port Avery" },
  { id: "kestrel-park", name: "Kestrel Park Distribution Centre", meta: "Wrenfield" },
  { id: "northgate", name: "Northgate Foods Plant", meta: "Elmsworth" },
  { id: "meridian", name: "Meridian Tower", meta: "Port Avery" },
  { id: "bramble-hill", name: "Bramble Hill Warehouse", meta: "Wrenfield" },
  { id: "cedar-row", name: "Cedar Row Offices", meta: "Thistledown" },
  { id: "foxglove", name: "Foxglove Bakery", meta: "Elmsworth" },
  { id: "larkspur", name: "Larkspur Arena", meta: "Thistledown" },
  { id: "old-mill", name: "Old Mill Brewery", meta: "Port Avery" },
  { id: "silverbirch", name: "Silverbirch Campus", meta: "Wrenfield" },
]

/**
 * The location switcher's three states, as `ApplicationShell` renders them
 * from `locations`: several locations open a searchable list, a single one is
 * named but cannot be opened, and `locationsPending` holds the place with a
 * skeleton.
 */
export function ApplicationShellLocationSwitcherDemo() {
  const [location, setLocation] = React.useState(locations[0].id)

  return (
    <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
      <div className="flex flex-col items-start gap-2">
        <span className="text-caption text-muted-foreground">Several locations</span>
        <ApplicationShellLocationSwitcher
          locations={locations}
          value={location}
          onValueChange={setLocation}
          align="start"
        />
      </div>
      <div className="flex flex-col items-start gap-2">
        <span className="text-caption text-muted-foreground">One location</span>
        <ApplicationShellLocationSwitcher locations={locations.slice(0, 1)} />
      </div>
      <div className="flex flex-col items-start gap-2">
        <span className="text-caption text-muted-foreground">Loading</span>
        <ApplicationShellLocationSwitcher locations={[]} pending />
      </div>
    </div>
  )
}
