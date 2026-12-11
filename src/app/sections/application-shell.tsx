// Content for the "application-shell" section. Loaded lazily by DocsShell — see
// sections.tsx and .claude/rules/docs-site.md.

import * as React from "react"
import { dm } from "./shared";

const ApplicationShellPreview = React.lazy(() => import("@/components/demo/application-shell-preview").then((m) => ({ default: m.ApplicationShellPreview })));
const ApplicationShellNestedNavDemo = React.lazy(() => import("@/components/demo/application-shell-nested-nav-demo").then((m) => ({ default: m.ApplicationShellNestedNavDemo })));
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
        id: "application-shell-nested-nav",
        name: "Three-level navigation",
        description:
          "A product whose sections each hold several pages takes a third level: give a sub-item `items` of its own. That sub-item is a section, a group row that opens and closes its pages and never navigates, with its chevron at the row's end; its pages sit one step further in, on the same faces as the rows above them. A section opens when `activeItem` is one of its pages, takes the medium weight while it holds that page, and stays as the user leaves it after that. On the collapsed rail the product's flyout lists each section as a labelled block of its pages, never a flyout of its own. Three levels is the deepest the rail goes, and deeper data is a type error. For two or three sibling views of one page, use tabs on the page instead. Both frames start on Weather › Forecasts › Hourly; hover Weather on the collapsed one.",
        preview: (
          <div className="flex w-full flex-col gap-6">
            <ApplicationShellPreview label="Expanded rail">
              <ApplicationShellNestedNavDemo />
            </ApplicationShellPreview>
            <ApplicationShellPreview label="Collapsed rail">
              <ApplicationShellNestedNavDemo defaultOpen={false} />
            </ApplicationShellPreview>
          </div>
        ),
        source: dm("application-shell-nested-nav-demo"),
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
