import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { IconMark } from "@/components/ui/icon-mark"
import { BookOpenIcon, HammerIcon, MusicIcon, SproutIcon } from "lucide-react"

// The mark sits in the card title and nowhere else: the card keeps its own
// surface, border and text colours.
export function IconMarkCardDemo() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2.5">
            <IconMark tone="indigo">
              <BookOpenIcon />
            </IconMark>
            Library
          </CardTitle>
          <CardDescription>Borrow a book, reserve a title, or see what is due back this week.</CardDescription>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2.5">
            <IconMark tone="violet">
              <MusicIcon />
            </IconMark>
            Music
          </CardTitle>
          <CardDescription>Book a practice room and find players for the spring concert.</CardDescription>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2.5">
            <IconMark tone="copper">
              <HammerIcon />
            </IconMark>
            Workshop
          </CardTitle>
          <CardDescription>Reserve a bench, sign out tools, and check the safety briefings.</CardDescription>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2.5">
            <IconMark tone="olive">
              <SproutIcon />
            </IconMark>
            Garden
          </CardTitle>
          <CardDescription>Claim a plot, log a harvest, and swap seeds with other members.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  )
}
