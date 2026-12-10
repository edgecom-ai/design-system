// Content for the "application-shell" section. Loaded lazily by DocsShell — see
// sections.tsx and .claude/rules/docs-site.md.

import * as React from "react"
import { dm } from "./shared";

const ApplicationShellPreview = React.lazy(() => import("@/components/demo/application-shell-preview").then((m) => ({ default: m.ApplicationShellPreview })));
const ApplicationShellLocationSwitcherDemo = React.lazy(() => import("@/components/demo/application-shell-location-switcher-demo").then((m) => ({ default: m.ApplicationShellLocationSwitcherDemo })));

const content = {
  variants: [
      {
        id: "application-shell-dashboard",
        name: "Portal shell",
        description:
          "The one frame every app screen renders inside: pass the navigation, the active item, the user, the locations, the page's breadcrumb as `heading`, and the page as children. The frame is bound to the viewport, so the top bar stays and the muted content area is the one scrollport; it already pads the page, which adds no padding and no max-width of its own. The rail collapses to icons, submenus become hover flyouts, and on a phone the rail becomes a sheet behind the toggle, with the location switcher under its logo.",
        preview: <ApplicationShellPreview />,
        source: dm("application-shell-demo"),
      },
      {
        id: "application-shell-location-switcher",
        name: "Location switcher",
        description:
          "The location every screen reads, as an outline pill in the top bar. With several locations it opens a popover with a heading, a search field that filters the loaded list by name and `meta`, and the rows; choosing one closes it. The current row takes the selected fill and no tick, since the pill already names it. A single location is still named but does not open, and `locationsPending` holds the pill's place with a skeleton. The heading, placeholder, empty message and clear label are props, for translation.",
        preview: <ApplicationShellLocationSwitcherDemo />,
        source: dm("application-shell-location-switcher-demo"),
      },
    ],
};

export default content;
