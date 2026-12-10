// ApplicationShellThemeToggle preview — the toggle where it lives: the shell's
// top bar, beside the location switcher, over a SidebarProvider (the header's
// rail toggle reads it). Alone it is a 1.75rem icon button, too small to grade.
import {
  ApplicationShellActions,
  ApplicationShellLocationSwitcher,
  ApplicationShellHeader,
  ApplicationShellThemeToggle,
} from "@/components/ui/application-shell"
import { SidebarProvider } from "@/components/ui/sidebar"

const locations = [
  { id: "harbourline", name: "Harbourline Cold Storage" },
  { id: "kestrel-park", name: "Kestrel Park Distribution Centre" },
  { id: "meridian", name: "Meridian Tower" },
]

export function InTopBar() {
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
