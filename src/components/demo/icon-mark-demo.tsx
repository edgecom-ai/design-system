import type { ReactNode } from "react"

import { IconMark, type IconMarkTone } from "@/components/ui/icon-mark"
import {
  BookOpenIcon,
  CameraIcon,
  CookingPotIcon,
  HammerIcon,
  MountainIcon,
  MusicIcon,
  SettingsIcon,
  SproutIcon,
  TreePineIcon,
} from "lucide-react"

// One area per tone. An app keeps this mapping in one place and reads every
// mark through it — the sidebar, the card heading and the page header alike.
const areas: { name: string; tone: IconMarkTone; icon: ReactNode }[] = [
  { name: "Library", tone: "indigo", icon: <BookOpenIcon /> },
  { name: "Music", tone: "violet", icon: <MusicIcon /> },
  { name: "Photography", tone: "plum", icon: <CameraIcon /> },
  { name: "Kitchen", tone: "magenta", icon: <CookingPotIcon /> },
  { name: "Workshop", tone: "copper", icon: <HammerIcon /> },
  { name: "Trails", tone: "umber", icon: <MountainIcon /> },
  { name: "Garden", tone: "olive", icon: <SproutIcon /> },
  { name: "Forest", tone: "pine", icon: <TreePineIcon /> },
  { name: "Settings", tone: "slate", icon: <SettingsIcon /> },
]

export function IconMarkDemo() {
  return (
    <ul className="grid w-full max-w-md grid-cols-2 gap-x-8 gap-y-3">
      {areas.map((a) => (
        <li key={a.tone} className="flex items-center gap-2.5 text-body-sm font-medium">
          <IconMark tone={a.tone}>{a.icon}</IconMark>
          {a.name}
        </li>
      ))}
    </ul>
  )
}
