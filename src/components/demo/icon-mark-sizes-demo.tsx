import { IconMark } from "@/components/ui/icon-mark"
import { BookOpenIcon } from "lucide-react"

export function IconMarkSizesDemo() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-2 text-body-sm font-medium">
        <IconMark tone="indigo" size="sm">
          <BookOpenIcon />
        </IconMark>
        Library
        <span className="font-normal text-muted-foreground">— sm, 20 px, in a dense row</span>
      </div>
      <div className="flex items-center gap-2.5 text-body-lg font-medium">
        <IconMark tone="indigo">
          <BookOpenIcon />
        </IconMark>
        Library
        <span className="text-body-sm font-normal text-muted-foreground">— default, 24 px, in a card title</span>
      </div>
      <div className="flex items-center gap-3">
        <IconMark tone="indigo" size="lg">
          <BookOpenIcon />
        </IconMark>
        <h3 className="text-heading">Library</h3>
        <span className="text-body-sm text-muted-foreground">— lg, 32 px, in a page header</span>
      </div>
    </div>
  )
}
