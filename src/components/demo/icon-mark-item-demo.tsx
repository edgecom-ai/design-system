import { IconMark } from "@/components/ui/icon-mark"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { CameraIcon, MountainIcon, SettingsIcon } from "lucide-react"

// A row leads with the area's mark in ItemMedia — one mark per row, and the
// row's own icons, text and border stay neutral.
export function IconMarkItemDemo() {
  return (
    <ItemGroup className="w-full max-w-md">
      <Item variant="outline">
        <ItemMedia>
          <IconMark tone="plum">
            <CameraIcon />
          </IconMark>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Photography</ItemTitle>
          <ItemDescription>Darkroom open Tuesday and Thursday evenings.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemMedia>
          <IconMark tone="umber">
            <MountainIcon />
          </IconMark>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Trails</ItemTitle>
          <ItemDescription>Three guided walks this month, maps in the shared folder.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia>
          <IconMark tone="slate" size="sm">
            <SettingsIcon />
          </IconMark>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Settings</ItemTitle>
        </ItemContent>
      </Item>
    </ItemGroup>
  )
}
