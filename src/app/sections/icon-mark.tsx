// Content for the "icon-mark" section. Loaded lazily by DocsShell — see
// sections.tsx and .claude/rules/docs-site.md.

import * as React from "react"
import { dm } from "./shared";

const IconMarkDemo = React.lazy(() => import("@/components/demo/icon-mark-demo").then((m) => ({ default: m.IconMarkDemo })));

const IconMarkSizesDemo = React.lazy(() => import("@/components/demo/icon-mark-sizes-demo").then((m) => ({ default: m.IconMarkSizesDemo })));

const IconMarkCardDemo = React.lazy(() => import("@/components/demo/icon-mark-card-demo").then((m) => ({ default: m.IconMarkCardDemo })));

const IconMarkItemDemo = React.lazy(() => import("@/components/demo/icon-mark-item-demo").then((m) => ({ default: m.IconMarkItemDemo })));

const content = {
  variants: [
      {
        id: "icon-mark-tones",
        name: "Tones",
        description: "One tone per area, each beside the name it marks. Eight hues and the neutral slate.",
        preview: <IconMarkDemo />,
        source: dm("icon-mark-demo"),
      },
      {
        id: "icon-mark-sizes",
        name: "Sizes",
        description: "sm (20 px, 12 px glyph) in a dense row, default (24 px, 14 px glyph) in a card title, lg (32 px, 18 px glyph) in a page header.",
        preview: <IconMarkSizesDemo />,
        source: dm("icon-mark-sizes-demo"),
      },
      {
        id: "icon-mark-card",
        name: "In a card title",
        description: "The mark leads the card title; the card keeps its own surface, border and text colours.",
        preview: <IconMarkCardDemo />,
        source: dm("icon-mark-card-demo"),
      },
      {
        id: "icon-mark-item",
        name: "Leading a list row",
        description: "ItemMedia holds the mark, so a row leads with it without building one by hand.",
        preview: <IconMarkItemDemo />,
        source: dm("icon-mark-item-demo"),
      },
    ],
};

export default content;
