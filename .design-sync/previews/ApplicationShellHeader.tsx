// ApplicationShellHeader preview — the top bar on its own: rail toggle, a page
// label, then the actions cluster. Over a SidebarProvider, which the rail
// toggle reads.
import {
  ApplicationShellActions,
  ApplicationShellLocationSwitcher,
  ApplicationShellHeader,
  ApplicationShellSearch,
  ApplicationShellThemeToggle,
} from "@/components/ui/application-shell"
import { SidebarProvider } from "@/components/ui/sidebar"

const locations = [
  { id: "harbourline", name: "Harbourline Cold Storage" },
  { id: "kestrel-park", name: "Kestrel Park Distribution Centre" },
  { id: "meridian", name: "Meridian Tower" },
]

export function WithLocationSwitcher() {
  return (
    <SidebarProvider className="min-h-0 w-full rounded-xl border border-border">
      <ApplicationShellHeader className="w-full rounded-xl">
        <span className="text-body-sm text-muted-foreground">Portfolio overview</span>
        <ApplicationShellActions>
          <ApplicationShellLocationSwitcher locations={locations} className="mr-2" />
          <ApplicationShellThemeToggle />
        </ApplicationShellActions>
      </ApplicationShellHeader>
    </SidebarProvider>
  )
}

export function WithSearch() {
  return (
    <SidebarProvider className="min-h-0 w-full rounded-xl border border-border">
      <ApplicationShellHeader className="w-full rounded-xl">
        <ApplicationShellSearch className="flex" />
        <ApplicationShellActions>
          <ApplicationShellThemeToggle />
        </ApplicationShellActions>
      </ApplicationShellHeader>
    </SidebarProvider>
  )
}
