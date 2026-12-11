/**
 * Hand-curated prose overlay for the API reference, keyed by section id.
 * Descriptions were written from the actual primitive source. Merged onto the
 * auto-extracted structure by getApi() in ./api.ts.
 *
 *   summary           one-line component summary
 *   parts             partName -> one-line description
 *   propDescriptions  "Part.prop" -> one-line description (for cva variant props)
 *   omitProps         "Part.prop" keys to drop from the generated props (e.g. a
 *                     cva variant the extractor misattributed to the wrong part)
 */

export type CuratedApi = {
  summary?: string;
  base?: { name: string; url: string };
  parts?: Record<string, string>;
  propDescriptions?: Record<string, string>;
  omitProps?: string[];
};

export const curatedApi: Record<string, CuratedApi> = {
  accordion: {
    summary:
      "A collapsible disclosure list; each AccordionItem pairs an AccordionTrigger with an AccordionContent panel.",
    parts: {
      Accordion: "Root vertical container wrapping all accordion items.",
      AccordionItem: "Single expandable section with a bottom-border divider.",
      AccordionTrigger: "Header button that toggles its panel; shows a chevron.",
      AccordionContent: "Animated collapsible panel holding the item's content.",
    },
  },
  alert: {
    summary:
      "The one tinted callout: a box laying out an optional icon, AlertTitle, AlertDescription, and a top-right AlertAction. Any tinted message with an icon and a title is this component, never a hand-built subtle-tinted box.",
    parts: {
      Alert: "Root callout container with role=alert and variant styling.",
      AlertTitle: "Bold heading text for the alert. A long title wraps rather than truncating.",
      AlertDescription: "Secondary descriptive body text below the title.",
      AlertAction: "Top-right slot for a dismiss or action button.",
    },
    propDescriptions: {
      "Alert.variant": "Tone: default, destructive, success, warning, or info. A status tone tints the surface with the status colour and sets the text to its -emphasis token — the only text colour on a tint.",
    },
  },
  badge: {
    summary:
      "A compact pill label (renders a span by default) for statuses, counts, and tags.",
    parts: {
      Badge: "Compact rounded pill for status, counts, or labels.",
    },
    propDescriptions: {
      "Badge.variant": "Color/style: default, semantic, per-commodity, outline, ghost, link.",
    },
  },
  banner: {
    summary:
      "A full-width page-level strip; BannerContent centers and lays out the contents.",
    parts: {
      Banner: "Full-width strip container with default or primary background.",
      BannerContent: "Centered max-width row spacing content with justify-between.",
    },
    propDescriptions: {
      "Banner.variant": "Background: default (muted) or primary.",
    },
  },
  breadcrumb: {
    summary:
      "A navigation trail: a Breadcrumb nav wrapping a BreadcrumbList of items, links, the current page, and separators.",
    parts: {
      Breadcrumb: "Root nav landmark labelled 'breadcrumb'.",
      BreadcrumbList: "Ordered flex list holding the breadcrumb items.",
      BreadcrumbItem: "List item wrapping one crumb's content.",
      BreadcrumbLink: "Interactive link crumb (renders an anchor by default).",
      BreadcrumbPage: "Current-page crumb — non-interactive, with aria-current.",
      BreadcrumbSeparator: "Presentational divider; default chevron-right icon.",
      BreadcrumbEllipsis: "Collapsed-crumbs indicator showing a horizontal-dots icon.",
    },
  },
  button: {
    summary:
      "A clickable button with class-variance-authority variants and sizes, including icon-only sizes.",
    parts: {
      Button: "Clickable button with a configurable visual variant and size.",
    },
    propDescriptions: {
      "Button.variant": "Style: neutral, semantic solid/subtle, or link.",
      "Button.size": "Dimensions: default, xs, sm, lg, and icon variants.",
    },
  },
  "button-group": {
    summary:
      "A container that visually joins adjacent buttons, with optional separators and text segments.",
    parts: {
      ButtonGroup: "Container merging child buttons' borders and radii.",
      ButtonGroupSeparator: "Divider line between grouped buttons.",
      ButtonGroupText: "Non-interactive labelled segment styled like a muted button.",
    },
    propDescriptions: {
      "ButtonGroup.orientation": "Layout direction: horizontal or vertical.",
    },
  },
  calendar: {
    summary:
      "A styled react-day-picker month grid with a custom day-button renderer.",
    parts: {
      Calendar: "Styled DayPicker root rendering the month grid, nav, and dropdowns.",
      CalendarDayButton: "Ghost button for one day cell, with selection/range styling.",
    },
  },
  card: {
    summary:
      "A styled container with composable header, content, and footer sections (all div-based).",
    parts: {
      Card: "Root container with ring, rounded corners, and consistent spacing.",
      CardHeader: "Grid header area for title, description, and optional action.",
      CardFooter: "Bottom bar with a top border and muted background.",
      CardTitle: "Heading-font title text for the card.",
      CardAction: "Slot positioned top-right of the header for actions.",
      CardDescription: "Muted secondary text below the title.",
      CardContent: "Padded region for the card's main body.",
    },
  },
  checkbox: {
    summary:
      "A checkbox styled as a small box, with a tick when selected and a dash when indeterminate.",
    parts: {
      Checkbox:
        "Checkbox root. Selected shows a tick; pass indeterminate (or use a CheckboxGroup parent) for the dash. inline-flex, so a centred cell centres it without a wrapper.",
    },
    propDescriptions: {
      "Checkbox.indeterminate":
        "Mixed state — neither ticked nor unticked. Renders a dash, for a select-all that covers only some rows.",
    },
  },
  collapsible: {
    summary:
      "An open/closed disclosure: a Trigger toggles a Content panel.",
    parts: {
      Collapsible: "Root managing the open/closed state.",
      CollapsibleTrigger: "Button that toggles the collapsible open and closed.",
      CollapsibleContent: "Panel holding the revealed content.",
    },
  },
  combobox: {
    summary:
      "A searchable, optionally multi-select picker: an input group plus a portalled popup list, with optional selected-value chips.",
    parts: {
      Combobox: "Root managing the value, query, and filtering.",
      ComboboxInput: "The combobox input, with optional trigger and clear buttons. Takes `surface` (as ComboboxChips) and passes it to its input group.",
      ComboboxContent: "Portalled, positioned popup panel for the listbox.",
      ComboboxList: "Scrollable list container holding the items.",
      ComboboxItem: "A selectable option; shows a check when selected.",
      ComboboxGroup: "Wraps related items. Required around a ComboboxLabel.",
      ComboboxLabel: "Muted heading for a group of items.",
      ComboboxCollection: "Helper that maps data to combobox items.",
      ComboboxEmpty: "Message shown when no items match the query.",
      ComboboxSeparator: "Thin divider between sections.",
      ComboboxChips: "Bordered container laying out selected-value chips + input.",
      ComboboxChip: "A single selected-value chip with an optional remove button.",
      ComboboxChipsInput: "Bare inline input used inside the chips container.",
      ComboboxTrigger: "Button that toggles the popup; appends a chevron.",
      ComboboxValue: "Displays the current selected value.",
    },
    propDescriptions: {
      "ComboboxChips.surface": "What the field sits on — default inside a card, sheet, dialog or table row, where it rests clear so the surface shows through; page straight on the shell's muted content area, where it takes the outline Button's face so a filter row reads as one surface.",
    },
  },
  "context-menu": {
    summary:
      "A right-click menu: a Trigger region opens a portalled popup of items, checkboxes, radios, labels, and nested submenus.",
    parts: {
      ContextMenu: "Root managing the menu's open state.",
      ContextMenuTrigger: "The region that opens the menu on right-click.",
      ContextMenuContent: "Portalled, positioned popup container for items.",
      ContextMenuItem: "A clickable menu row (supports inset and destructive).",
      ContextMenuCheckboxItem: "A menu item with a check indicator for a boolean.",
      ContextMenuRadioItem: "A menu item with a dot indicator; use inside a RadioGroup.",
      ContextMenuLabel: "Muted, non-interactive heading. Must be inside a Group.",
      ContextMenuSeparator: "Thin divider between menu sections.",
      ContextMenuShortcut: "Right-aligned muted text showing a keyboard shortcut.",
      ContextMenuGroup: "Wraps related items. Required around a Label.",
      ContextMenuPortal: "Portal that renders the menu content.",
      ContextMenuSub: "Root for a nested submenu.",
      ContextMenuSubContent: "Portalled popup for a submenu.",
      ContextMenuSubTrigger: "A menu item that opens a submenu; shows a chevron.",
      ContextMenuRadioGroup: "Coordinates selection among radio items.",
    },
  },
  "date-picker": {
    summary:
      "A single-date control pairing a popover-triggering button with a Calendar.",
    parts: {
      DatePicker: "Button + popover Calendar for selecting a single date.",
    },
  },
  "alert-dialog": {
    summary:
      "The confirmation an irreversible action passes through: a Trigger opens a portalled, centered Content whose footer forces an explicit Cancel or Action choice.",
    parts: {
      AlertDialog: "Root managing the confirmation's open state.",
      AlertDialogTrigger: "Element that opens the confirmation on click.",
      AlertDialogPortal: "Renders the confirmation outside the DOM tree.",
      AlertDialogOverlay: "Fixed scrim behind the popup, blurred where supported.",
      AlertDialogContent: "Portalled, centered popup at default or sm width.",
      AlertDialogHeader: "Centered stack of media, title, and description; left-aligned from sm up at default size.",
      AlertDialogMedia: "Rounded muted tile for a leading status icon.",
      AlertDialogTitle: "Heading naming what is about to happen.",
      AlertDialogDescription: "Supporting text stating what is affected and that it can't be undone.",
      AlertDialogFooter: "Tinted footer row holding the two choices.",
      AlertDialogAction: "The confirming button — destructive variant for a destructive action.",
      AlertDialogCancel: "The dismissing button; outline variant by default.",
    },
    propDescriptions: {
      "AlertDialogContent.size": "Popup width — default, or sm for a two-column footer.",
    },
  },
  dialog: {
    summary:
      "A modal dialog: a Trigger opens a portalled overlay + centered Content, with styled header/footer, title, description, and close.",
    parts: {
      Dialog: "Root managing the dialog's open state.",
      DialogTrigger: "Element that opens the dialog on click.",
      DialogPortal: "Renders the dialog outside the DOM tree.",
      DialogOverlay: "Fixed dimmed backdrop behind the dialog.",
      DialogContent: "Portalled, centered popup with an optional close button.",
      DialogHeader: "Styled div stacking the title and description.",
      DialogFooter: "Styled footer row for actions.",
      DialogTitle: "Styled heading text for the dialog.",
      DialogDescription: "Muted supporting text under the title.",
      DialogClose: "Button that closes the dialog.",
    },
  },
  drawer: {
    summary:
      "A swipeable panel that slides in from an edge: a Trigger opens a portalled overlay + Content, with header/footer, title, and description.",
    parts: {
      Drawer: "Root setting modality, snap points, and swipe direction.",
      DrawerTrigger: "Element that opens the drawer on click.",
      DrawerPortal: "Renders the drawer outside the DOM tree.",
      DrawerOverlay: "Swipe-aware dimmed backdrop behind the drawer.",
      DrawerContent: "Portalled panel that slides in from an edge.",
      DrawerSwipeHandle: "Aria-hidden grip for dragging the drawer.",
      DrawerHeader: "Styled div stacking the title and description.",
      DrawerFooter: "Styled footer pinned to the bottom.",
      DrawerTitle: "Styled heading text for the drawer.",
      DrawerDescription: "Muted supporting text under the title.",
      DrawerClose: "Button that closes the drawer.",
    },
  },
  "dropdown-menu": {
    summary:
      "A menu opened from a button: a portalled popup of groups, labels, items, checkbox/radio items, separators, shortcuts, and submenus.",
    parts: {
      DropdownMenu: "Root managing the menu's open state.",
      DropdownMenuTrigger: "Button that opens the menu.",
      DropdownMenuPortal: "Renders the menu outside the DOM tree.",
      DropdownMenuContent: "Portalled, positioned popup container for items.",
      DropdownMenuGroup: "Wraps related items. Required around a Label.",
      DropdownMenuLabel: "Muted heading for a group. Must be inside a Group.",
      DropdownMenuItem: "A selectable menu row.",
      DropdownMenuCheckboxItem: "A menu item with a check indicator.",
      DropdownMenuRadioGroup: "Coordinates selection among radio items.",
      DropdownMenuRadioItem: "A radio menu row with a check indicator.",
      DropdownMenuSeparator: "Thin divider between menu sections.",
      DropdownMenuShortcut: "Right-aligned text showing a keyboard shortcut.",
      DropdownMenuSub: "Root for a nested submenu.",
      DropdownMenuSubTrigger: "A menu item that opens a submenu; shows a chevron.",
      DropdownMenuSubContent: "Portalled popup for a submenu.",
    },
  },
  empty: {
    summary:
      "An empty-state placeholder: a dashed-border container with a header (media, title, description) and a content area for actions.",
    parts: {
      Empty: "Centered dashed-border container for the empty state.",
      EmptyHeader: "Centered column grouping media, title, and description.",
      EmptyMedia: "Icon or media holder with a variant style.",
      EmptyTitle: "The empty-state heading text.",
      EmptyDescription: "Muted paragraph describing the empty state.",
      EmptyContent: "Column area for actions or supplementary content.",
    },
    // The cva variant lives on EmptyMedia, not Empty — the extractor attributes
    // it to the primary part, so drop that and re-add it correctly (see api.ts).
    omitProps: ["Empty.variant"],
  },
  "hover-card": {
    summary:
      "Richer detail revealed on hover or focus: a Trigger anchors a portalled, positioned Content that escapes any clipping container.",
    parts: {
      HoverCard: "Root managing the open state and hover delay.",
      HoverCardTrigger: "Element the card is anchored to.",
      HoverCardContent: "Portalled popup, positioned and collision-aware, 16rem wide by default.",
    },
    propDescriptions: {
      "HoverCardContent.side": "Which side of the trigger the card opens on.",
      "HoverCardContent.align": "Alignment of the card relative to the trigger.",
      "HoverCardContent.sideOffset": "Gap in pixels between the trigger and the card.",
      "HoverCardContent.alignOffset": "Shift along the alignment axis, in pixels.",
    },
  },
  "input-otp": {
    summary:
      "A one-time passcode split into slots, so the length of the code is visible before it is typed.",
    parts: {
      InputOTP: "Root holding the value, length, and paste handling.",
      InputOTPGroup: "Run of slots kept together as one block.",
      InputOTPSlot: "One character cell, showing the caret when it is active.",
      InputOTPSeparator: "Visual break between two groups.",
    },
  },
  "phone-input": {
    summary:
      "A phone number field whose country selector keeps the dial code and the number in a single value.",
    parts: {
      PhoneInput: "The composed field — country selector plus number entry.",
    },
    propDescriptions: {
      "PhoneInput.surface": "What the field sits on — default inside a card, sheet, dialog or table row, where the number entry rests clear so the surface shows through; page straight on the shell's muted content area, where it and the extension take the outline Button's face, level with the country trigger.",
    },
  },
  "native-select": {
    summary:
      "The platform select element, styled to match the design system — for dense forms and small screens where the OS picker is the better control.",
    parts: {
      NativeSelect: "Wrapper positioning the chevron around a styled select.",
      NativeSelectOptGroup: "Labelled group of options.",
      NativeSelectOption: "One option, painted on the OS canvas colours.",
    },
    propDescriptions: {
      "NativeSelect.size": "Control height — sm (h-7) or default (h-8).",
      "NativeSelect.surface": "What the trigger sits on — default inside a card, sheet, dialog or table row, where it rests clear so the surface shows through; page straight on the shell's muted content area, where it rests and hovers like an outline Button so a filter row reads as one surface.",
    },
  },
  "multi-select": {
    summary:
      "Choosing several values at once: a trigger plus a searchable checkbox listbox with Select all and Clear. The one place a checkmark belongs. The tag-style selector on this page ships as a separate registry item.",
    parts: {
      MultiSelect: "The composed control — trigger, search, checkbox list, and the Select all / Clear row.",
    },
    propDescriptions: {
      "MultiSelect.surface": "What the trigger sits on — default inside a card, sheet, dialog or table row, where it rests clear so the surface shows through; page straight on the shell's muted content area, where it rests and hovers like an outline Button so a filter row reads as one surface.",
    },
  },
  "circular-progress": {
    summary:
      "A determinate ring, for a single figure that has a ceiling — a meter's share of its site total, or a job's completion.",
    parts: {
      CircularProgress: "The ring, its track, and the optional value in the centre.",
    },
  },
  "radial-gauge": {
    summary:
      "A radial gauge — one figure against its ceiling, drawn as an arc on a 100-unit ring with a 10-unit stroke and a 15% track, both in currentColor, at card and tile sizes.",
    parts: {
      RadialGauge: "The ring, its track, and the figure in the centre — a caption under it at card size, or any children in its place. Tone it with a text colour: a status -emphasis token when the figure is judged against a target, nothing for a neutral reading.",
    },
    propDescriptions: {
      "RadialGauge.size": "card (11rem) is the gauge as a card's own content, with the figure in display type and a caption; tile (4rem) is the glanceable one in a list row or a metric tile, with the figure alone.",
    },
  },
  "application-shell": {
    summary:
      "The portal page frame from data — a collapsible icon-rail sidebar with the logo, navigation and account menu, a top bar with the rail toggle, search, location switcher, app actions and theme toggle, and the scrolling content area — composed from the registry's sidebar, dropdown-menu, popover, input-group, badge, avatar and button.",
    parts: {
      ApplicationShell: "The whole frame, bound to the viewport (h-svh) so the top bar stays and the content area is the one scrollport. Pass nav, activeItem, user, locations, the page's breadcrumb as heading, and the page as children; the parts below are what it composes, exported for a custom header or footer.",
      ApplicationShellSidebar: "The rail: logo header (mark only when collapsed), the navigation passed as children, which scrolls on its own when it outgrows the rail, and footer, docked under it outside that scroll so a long open menu never moves it. headerContent sits under the logo, hidden on the collapsed rail; the shell puts the location switcher there on a phone.",
      ApplicationShellNav: "One navigation group from items — pass nav as an array of groups to draw a separator between them. An item with sub-items renders as a collapsible submenu that becomes a hover flyout on the collapsed rail; sub-items carry icons too, and a sub-item with items of its own renders as an ApplicationShellNavSection. It holds each section's open state, so a section the user opened stays open as they navigate. `bare` drops the group padding, for the footer.",
      ApplicationShellNavSection: "The third level: a sub-item that holds pages of its own. On the expanded rail and the phone's sheet it is a group row — a button with aria-expanded that opens and closes its pages and never navigates, its chevron at the row's end — with the pages one step further in on the same faces as the rows above. It opens by default when activeItem is one of its pages and takes the medium weight while it holds it; only the page row is highlighted and carries aria-current. In the collapsed rail's flyout it is a labelled block of its pages, ruled off from its neighbours, never a flyout of its own. Pass open and onOpenChange to hold its state.",
      ApplicationShellSidebarFooter: "The bottom of the rail — footer navigation (Settings) and the account menu.",
      ApplicationShellUserMenu: "The signed-in user, docked bottom-left, opening a dropdown-menu with the app's account items as children.",
      ApplicationShellHeader: "The top bar: the sidebar trigger, the heading slot beside it — the page's breadcrumb, which the page itself does not repeat — then search and the actions cluster.",
      ApplicationShellSearch: "Global search in the top bar — an input-group with a leading icon, hidden on phones.",
      ApplicationShellActions: "The right-hand cluster of the top bar; the app's own icon buttons go here, before the theme toggle.",
      ApplicationShellLocationSwitcher: "An outline pill naming the location in focus. Several locations open a popover with a heading, a search field and the rows, with the current row on the selected fill and no tick. One location is a pill that does not open, and pending shows a skeleton in its place.",
      ApplicationShellThemeToggle: "A ghost icon button that flips .dark on <html>.",
      ApplicationShellContent: "The frame's one scrollport beside the rail, on muted. It already pads the page (p-4, md:p-6): a page adds no padding and no max-width of its own.",
    },
  },
  input: {
    summary: "A single-line text field with focus, disabled, and invalid states.",
    parts: {
      Input: "Styled text input element.",
    },
    propDescriptions: {
      "Input.size": "Control height — default (2rem) or sm (1.75rem). Match the other controls in the same toolbar.",
      "Input.surface": "What the field sits on — default inside a card, sheet, dialog or table row, where it rests clear so the surface shows through; page straight on the shell's muted content area, where it takes the outline Button's face so a filter row reads as one surface.",
    },
  },
  "navigation-menu": {
    summary:
      "A horizontal nav bar: a List of items whose Triggers open Content panels, with an indicator arrow and a portalled viewport.",
    parts: {
      NavigationMenu: "Root wrapper that also mounts the positioner.",
      NavigationMenuList: "Horizontal row of menu items.",
      NavigationMenuItem: "One menu entry container.",
      NavigationMenuTrigger: "Toggles a content panel; shows a rotating chevron.",
      NavigationMenuContent: "Panel shown for an open item.",
      NavigationMenuLink: "A styled navigable link row.",
      NavigationMenuIndicator: "Animated arrow marking the active trigger.",
      NavigationMenuPositioner: "Portalled positioner holding the popup and viewport.",
    },
  },
  popover: {
    summary:
      "A floating panel anchored to a trigger: PopoverContent can hold a header (title + description) and a close button.",
    parts: {
      Popover: "Root managing the popover's open state.",
      PopoverTrigger: "Element that toggles the popover on click.",
      PopoverContent: "Portalled, positioned popup panel.",
      PopoverHeader: "Div stacking the title and description.",
      PopoverTitle: "Accessible heading for the popover.",
      PopoverDescription: "Muted supporting text.",
      PopoverClose: "Button that closes the popover.",
    },
  },
  progress: {
    summary:
      "A progress bar: the root auto-renders a Track containing an Indicator, with optional Label and Value.",
    parts: {
      Progress: "Root holding the value; auto-renders the track and indicator.",
      ProgressTrack: "The rounded bar background containing the indicator.",
      ProgressIndicator: "The filled bar, sized to the current value.",
      ProgressLabel: "Text label naming the progress bar.",
      ProgressValue: "Right-aligned text showing the formatted value.",
    },
  },
  "radio-group": {
    summary:
      "A set of mutually-exclusive options: a RadioGroup coordinates its RadioGroupItems.",
    parts: {
      RadioGroup: "Root coordinating selection across its items.",
      RadioGroupItem: "A single circular radio with a checked-dot indicator.",
    },
  },
  resizable: {
    summary:
      "Draggable split layouts: a PanelGroup arranges Panels separated by Handles.",
    parts: {
      ResizablePanelGroup: "Container arranging panels horizontally or vertically.",
      ResizablePanel: "An individual resizable region within the group.",
      ResizableHandle: "Draggable divider between panels; optional grip icon.",
    },
  },
  skeleton: {
    summary:
      "A muted placeholder block for loading states; pulses by default, or shimmers with a sweeping highlight.",
    parts: {
      Skeleton: "Muted placeholder block for loading states.",
    },
    propDescriptions: {
      "Skeleton.animation":
        "Loading motion: pulse (default), shimmer (a highlight sweeps across), or none (static). All stop under prefers-reduced-motion.",
    },
  },
  slider: {
    summary:
      "A track-and-thumb control for a value or range; renders one thumb per value.",
    parts: {
      Slider: "All-in-one slider: track, filled range, and thumbs from value/defaultValue.",
    },
  },
  sortable: {
    summary:
      "Drag-and-drop reordering: Sortable provides context, SortableItem wraps each entry, and SortableOverlay renders the dragged preview.",
    parts: {
      Sortable: "Root managing drag context, sensors, and reordering.",
      SortableItem: "A draggable list entry, keyed by its value.",
      SortableItemHandle: "A grip element that binds the drag listeners.",
      SortableOverlay: "Portalled floating preview of the dragged item.",
    },
  },
  spinner: {
    summary: "A spinning loading indicator with role=status.",
    parts: {
      Spinner: "Animated spinning loader icon with an accessible label.",
    },
  },
  stepper: {
    summary:
      "A multi-step progress flow: a nav of items (trigger, indicator, separator, title, description) with switchable content panels.",
    parts: {
      Stepper: "Root holding the steps, orientation, and navigation state.",
      StepperNav: "Flex nav laying out the stepper items.",
      StepperItem: "Wraps one step, deriving its active/completed state.",
      StepperTrigger: "Clickable tab that navigates to its step.",
      StepperIndicator: "Circular badge showing the step number, icon, or state.",
      StepperSeparator: "Connector line between steps; fills when completed.",
      StepperTitle: "Heading label for a step.",
      StepperDescription: "Muted secondary text for a step.",
      StepperPanel: "Container region for the active step's content.",
      StepperContent: "Content shown only when its value is the current step.",
    },
  },
  switch: {
    summary: "An on/off toggle with a sliding thumb.",
    parts: {
      Switch: "Toggleable on/off switch; supports default and sm sizes.",
    },
  },
  tabs: {
    summary:
      "A tabbed interface: a List of Triggers reveals matching Content panels.",
    parts: {
      Tabs: "Root managing the orientation and active tab value.",
      TabsList:
        "Container arranging the tab triggers. It is also the scroll port: a strip wider than its container scrolls inside the list — horizontally when horizontal, vertically when vertical — instead of widening the page, fades whichever edge still hides a tab, and scrolls a newly activated tab into view. Don't wrap it in your own overflow container; that would put the scroll offset on the wrong side of the active bar.",
      TabsTrigger: "Clickable tab that activates its panel.",
      TabsIndicator:
        "Optional single bar that slides to the active tab. Render it as the last child of TabsList; the line variant's per-trigger bars switch off automatically when it is present.",
      TabsContent: "Panel content shown for the active tab.",
    },
    propDescriptions: {
      "Tabs.variant":
        "TabsList style. `default` is the filled segmented strip — a `muted` track with the active tab raised on it — and reads as a group by lightness alone, so it wants a plain host (`background`, `card`). `adaptive` is that same strip in a second colour set: its `track`/`track-active` surfaces are an alpha over whatever is behind them, plus a hairline, so the strip keeps its step on a surface the `muted` track would collide with — a `muted`/`secondary` panel, a `bg-muted/50` card footer, a selected row, or (in dark) inside any overlay, where `popover` and `elevated` sit within a hair of `muted`. `line` replaces the strip with an underline bar and needs no lightness step at all.",
      "TabsIndicator.renderBeforeHydration":
        "Paint the bar before hydration to avoid a flash after SSR. Injects an inline script — leave it off under a strict CSP.",
    },
  },
  "tags-input": {
    summary:
      "A field for entering and removing multiple tag chips, with paste-splitting and validation.",
    parts: {
      TagsInput: "Multi-tag input with removable chips, delimiters, and validation.",
    },
    propDescriptions: {
      "TagsInput.surface": "What the field sits on — default inside a card, sheet, dialog or table row, where it rests clear so the surface shows through; page straight on the shell's muted content area, where it takes the outline Button's face so a filter row reads as one surface.",
    },
  },
  toggle: {
    summary: "A two-state button that holds a pressed/on state — the control for a horizon or overlay switch (\"Previous week\", \"Compare\"), never a Button swapping variants to fake one.",
    parts: {
      Toggle: "Pressable button toggling a pressed/on state. The outline variant casts no shadow, so it sits level with the outline buttons and connected groups beside it in a toolbar.",
    },
    propDescriptions: {
      "Toggle.variant": "Style: default (transparent) or outline (bordered).",
      "Toggle.size": "Size: default, sm, or lg.",
      "Toggle.surface": "What the toggle sits on — default inside a card, sheet, dialog or table row, where an outline toggle rests clear so the surface shows through; page straight on the shell's muted content area, where it rests and hovers like an outline Button so a toolbar reads as one surface. Only the outline variant has a face to swap; the ghost default needs nothing on either.",
    },
  },
  "toggle-group": {
    summary: "A set of toggles sharing one pressed value — joined into one connected strip, or spaced inside a padded frame.",
    parts: {
      ToggleGroup: "Root holding the value; passes variant, size, surface and layout to its items.",
      ToggleGroupItem: "One pressable option, styled from the group's variant, size, surface and layout.",
    },
    propDescriptions: {
      "ToggleGroup.layout": "The group's shape. connected joins the items into one strip with no frame — the range presets or interval switcher in a chart header or toolbar, the same height as the controls beside it — and is the default for an outline group. spaced sets the items a gap apart inside a padded, bordered frame — a formatting toolbar of ghost icon toggles, where the frame is what groups them — and is the default for a ghost group. A string, so a design cites it and a canvas passes it as an attribute.",
      "ToggleGroup.spacing": "Alias of layout for code that already passes a number: 0 is connected, any other value spaced. layout wins when both are set.",
      "ToggleGroup.surface": "What the group sits on — default inside a card, sheet, dialog or table row; page straight on the shell's muted content area, where it takes the outline Button's face. A connected group puts it on its outline items; a spaced group puts it on its frame and the items inside stay default.",
    },
  },
  tooltip: {
    summary:
      "A hover hint: a Provider shares timing, a Trigger reveals a portalled Content on hover/focus.",
    parts: {
      Tooltip: "Root managing a single tooltip's open state.",
      TooltipTrigger: "Element that shows the tooltip on hover or focus.",
      TooltipContent: "Portalled, positioned popup with an arrow.",
      TooltipProvider: "Shares the hover delay across tooltips (defaults to 200ms).",
    },
  },
  list: {
    summary:
      "Structured rows built from the Item primitive — media, content (title + description), and trailing actions, grouped by ItemGroup.",
    parts: {
      Item: "A single row laying out media, content, and actions.",
      ItemGroup: "Wraps a set of items as one list.",
      ItemMedia: "Leading icon, avatar, or image slot.",
      ItemContent: "Main column holding the title and description.",
      ItemTitle: "The row's primary line.",
      ItemDescription: "Muted secondary line under the title.",
      ItemActions: "Trailing slot for buttons or a menu.",
      ItemHeader: "Optional header row above the content.",
      ItemFooter: "Optional footer row below the content.",
      ItemSeparator: "A divider between rows.",
    },
    propDescriptions: {
      "Item.variant": "Row surface style.",
      "Item.size": "Row density (padding).",
    },
  },
  toast: {
    summary:
      "App-wide notifications: mount one Toaster near the app root, then call the imperative toast() function to show messages.",
    base: { name: "Sonner", url: "https://sonner.emilkowal.ski" },
    parts: {
      Toaster: "The notifier region — mount once; renders queued toasts.",
    },
  },
  "label-textarea": {
    summary:
      "A labelled multi-line text field — associate a Label with a Textarea via htmlFor / id.",
    parts: {
      Label: "Accessible caption; link to a field with htmlFor.",
      Textarea: "Multi-line text input with focus and invalid states. Takes `surface` — page when it sits straight on the shell's muted content area.",
    },
  },
  avatar: {
    summary:
      "A user or contact image with a text fallback. Compose Avatar with AvatarImage + AvatarFallback; stack them in an AvatarGroup with an overflow count.",
    parts: {
      Avatar: "Rounded image container; accepts a size prop (default/sm/lg).",
      AvatarImage: "The photo; covers the avatar once it loads.",
      AvatarFallback: "Shown when no image loads — usually initials.",
      AvatarGroup: "Overlaps child avatars with ring separators.",
      AvatarGroupCount: "Trailing chip showing an overflow count (e.g. +3).",
      AvatarBadge: "A small status dot pinned to the avatar corner.",
    },
  },
  "icon-mark": {
    summary:
      "A product or area's mark: one lucide icon on a solid identity-colour fill, beside the title that names the area. Decorative — always aria-hidden.",
    parts: {
      IconMark: "Solid identity fill (a span) holding one lucide icon in the white glyph colour.",
    },
    propDescriptions: {
      "IconMark.tone": "Required. The identity hue: indigo, violet, plum, magenta, copper, umber, olive, pine, or the neutral slate — read from the app's one product-to-hue mapping.",
      "IconMark.size": "sm (20 px, 12 px glyph) in a dense row, default (24 px, 14 px glyph) in a card title, lg (32 px, 18 px glyph) in a page header.",
    },
  },
  field: {
    summary:
      "Form-field scaffolding: a Field wraps a control with a label, description, and error; group fields with FieldGroup or a FieldSet.",
    parts: {
      Field: "One field row; orientation sets vertical (default) or horizontal.",
      FieldLabel: "The field's label (wraps the Label primitive).",
      FieldContent: "Column holding a control plus its title/description.",
      FieldTitle: "A bold inline title for a field.",
      FieldDescription: "Muted helper text for a field.",
      FieldError: "Error message; pass children or an errors array.",
      FieldGroup: "Stacks multiple fields with consistent spacing.",
      FieldSet: "A fieldset grouping related fields.",
      FieldLegend: "The fieldset's heading (legend or label variant).",
      FieldSeparator: "A divider between fields, with optional centered text.",
    },
  },
  "input-group": {
    summary:
      "An input with attached add-ons. Wrap an InputGroupInput (or Textarea) with InputGroupAddon slots holding icons, text, or buttons.",
    parts: {
      InputGroup: "Bordered container that visually merges the control and add-ons.",
      InputGroupInput: "The text input control inside the group.",
      InputGroupTextarea: "A multi-line control variant inside the group.",
      InputGroupAddon: "An add-on slot; align sets inline/block start or end.",
      InputGroupText: "Muted text inside an add-on (e.g. a unit like kWh).",
      InputGroupButton: "A compact button inside an add-on.",
    },
    propDescriptions: {
      "InputGroup.surface": "What the field sits on — default inside a card, sheet, dialog or table row, where it rests clear so the surface shows through; page straight on the shell's muted content area, where it takes the outline Button's face so a filter row reads as one surface. The group owns the surface; its control stays clear.",
    },
  },
  "scroll-area": {
    summary:
      "A scrollable region with a custom overlay scrollbar. Set orientation to vertical, horizontal, or both.",
    parts: {
      ScrollArea: "Root + viewport; auto-renders scrollbars per orientation.",
      ScrollBar: "The draggable scrollbar track and thumb.",
    },
  },
  separator: {
    summary:
      "A thin divider line. Set orientation to horizontal (default) or vertical.",
    parts: {
      Separator: "Border-colored divider; orientation sets horizontal or vertical.",
    },
  },
  sheet: {
    summary:
      "A dialog panel that slides in from an edge. A Trigger opens a portalled Content with header/footer, title, description, and close.",
    parts: {
      Sheet: "Root managing the sheet's open state.",
      SheetTrigger: "Opens the sheet; pass a Button via the render prop.",
      SheetContent:
        "The sliding panel; takes a side prop (default right). 420px wide for left/right, uncapped for top/bottom — resize with a plain sm:max-w-* class, or set the --sheet-width custom property.",
      SheetHeader: "Top section for the title and description.",
      SheetFooter: "Bottom section for action buttons.",
      SheetTitle: "Accessible heading for the panel.",
      SheetDescription: "Muted supporting text under the title.",
      SheetClose: "Closes the sheet; wrap a Button via the render prop.",
    },
  },
  select: {
    summary:
      "Choose one value from a list. A Root holds the value and wraps a Trigger plus a portalled, positioned Content of Items.",
    propDescriptions: {
      "SelectTrigger.size": "Control height — default (2rem) or sm (1.75rem). Match the other controls in the same toolbar.",
      "SelectTrigger.surface": "What the trigger sits on — default inside a card, sheet, dialog or table row, where it rests clear so the surface shows through; page straight on the shell's muted content area, where it rests and hovers like an outline Button so a filter row reads as one surface.",
    },
    parts: {
      Select: "Root. Owns the value state and wraps the trigger and content.",
      SelectTrigger: "The button that opens the listbox and shows the current value.",
      SelectValue: "Renders the selected item's label, or the placeholder when empty.",
      SelectContent: "The popup listbox — portalled, positioned below the trigger.",
      SelectGroup: "Wraps related items. Required around a SelectLabel.",
      SelectLabel: "A non-interactive heading for a group. Must be inside SelectGroup.",
      SelectItem: "A selectable option; shows a check when selected.",
      SelectSeparator: "A thin divider between groups or items.",
      SelectScrollUpButton: "Scroll-up affordance shown when the list overflows.",
      SelectScrollDownButton: "Scroll-down affordance shown when the list overflows.",
    },
  },
  "category-bar": {
    summary:
      "A single horizontal bar split into proportional colored segments, with an optional marker and numeric labels.",
    propDescriptions: {
      "CategoryBar.values": "Segment magnitudes; each width is its share of their sum.",
      "CategoryBar.colors": "Tailwind background classes, one per segment (use semantic tokens).",
      "CategoryBar.marker": "Optional pointer at a value, with an optional tooltip.",
      "CategoryBar.showLabels": "Show the numeric scale above the bar.",
    },
  },
  command: {
    summary:
      "A searchable command palette; type to filter grouped, keyboard-navigable items. Wrap in CommandDialog for a ⌘K overlay.",
    parts: {
      Command: "Root container owning the filter state and keyboard navigation.",
      CommandDialog: "Dialog wrapper that renders the menu as a ⌘K overlay.",
      CommandInput: "Search field that filters the list as you type.",
      CommandList: "Scrollable results region.",
      CommandEmpty: "Fallback shown when nothing matches.",
      CommandGroup: "A labelled group of related items (via heading).",
      CommandItem: "A selectable action or navigation target.",
      CommandSeparator: "A divider between groups.",
      CommandShortcut: "Right-aligned keyboard-shortcut hint on an item.",
    },
  },
  pagination: {
    summary:
      "Page navigation for long lists and tables — previous/next controls, numbered links, and an ellipsis.",
    parts: {
      Pagination: "Root nav landmark labelled for assistive tech.",
      PaginationContent: "The row that lays out the page items.",
      PaginationItem: "A single slot wrapping a link or control.",
      PaginationLink: "A page-number link; mark the current page with isActive.",
      PaginationPrevious: "Link to the previous page.",
      PaginationNext: "Link to the next page.",
      PaginationEllipsis: "Indicates skipped page ranges.",
    },
    propDescriptions: {
      "PaginationLink.isActive": "Marks the current page (aria-current + active styling).",
      "PaginationLink.disabled":
        "Marks an edge control unavailable — aria-disabled, out of the tab order, and the click blocked. Use it on PaginationPrevious at the first page and PaginationNext at the last.",
    },
  },
  sidebar: {
    summary:
      "A composable application sidebar. SidebarProvider supplies collapse state; Sidebar holds a header, a scrollable body of grouped menus, and a footer, alongside a SidebarInset for the main area.",
    parts: {
      SidebarProvider: "Context provider owning open/collapsed state; wrap the whole layout.",
      Sidebar: "The sidebar container; collapsible offcanvas, icon, or none.",
      SidebarHeader: "Top region, typically the logo or workspace switcher.",
      SidebarContent: "Scrollable body holding the navigation groups.",
      SidebarGroup: "A titled section of menu items.",
      SidebarGroupLabel: "Heading for a group.",
      SidebarMenu: "The list of menu items within a group.",
      SidebarMenuItem: "A single menu row.",
      SidebarMenuButton: "The interactive nav button; set isActive for the current page.",
      SidebarMenuSubmenu: "A parent with subpages: an inline collapsible submenu when expanded, and an off-rail hover/focus flyout when the rail is collapsed to icons. Pass the parent button as `trigger` and the SidebarMenuSubItem rows as children. If the trigger renders something other than a <button> — a SidebarMenuButton with render={<Link />}, say — pass nativeButton={false} so Base UI does not warn on the collapsed-rail flyout.",
      SidebarFooter: "Bottom region, e.g. settings or the account menu.",
      SidebarInset: "The main content area beside the sidebar.",
      SidebarTrigger: "Button that toggles the sidebar open/collapsed.",
    },
  },
  table: {
    summary:
      "A styled HTML table wrapped for horizontal overflow — header, body, optional footer, rows, cells, and a caption. In a card it follows one recipe: CardContent without horizontal padding, a strong header, edge cells on --card-spacing, right-aligned tabular numbers.",
    parts: {
      Table: "Root table, wrapped in an overflow-x container that names the host surface for pinned cells and a sticky header.",
      TableHeader: "The thead grouping header rows; `strong` (or `muted`, on `background` only) fills it as a band above the body. `sticky` keeps it in view while the rows scroll.",
      TableBody: "The tbody grouping data rows.",
      TableFooter: "Optional tfoot for totals or summaries.",
      TableRow: "A single row with hover and selected states.",
      TableHead: "A header cell (th); `pinned` keeps it at the left or right edge while the other columns scroll.",
      TableCell: "A data cell (td); `pinned` keeps it at the left or right edge while the other columns scroll.",
      TableCaption: "A caption describing the table.",
    },
    propDescriptions: {
      "Table.density": "Row density: default (8px cell padding) or compact (tighter 4px vertical) for dense, text-heavy datasets.",
      "Table.surface": "The surface the table sits on — card (default), background, or popover. Pinned cells and a sticky header paint it under the row tint so they cover the columns scrolling beneath them.",
      "TableHeader.variant": "Header surface: default (the table's own surface), strong (the default fill — a light, relative `table-header` band that steps from any host, a `card` included), or muted (an absolute `muted` fill, for a table on `background` only; on a `card` it repeats the page surface).",
      "TableHeader.sticky": "Keeps the header at the top of the table's vertical scroll container, above the pinned cells (`z-20`, in the Page layer). The container needs a height and `overflow-y`.",
      "TableHead.pinned": "Sticks the cell to the left or right edge of the table's scroll container, painting the host surface under the row tint. Several pinned columns on one side stack on their own — the container measures each one.",
      "TableCell.pinned": "Sticks the cell to the left or right edge of the table's scroll container, painting the host surface under the row tint. Several pinned columns on one side stack on their own — the container measures each one.",
    },
  },
  "scroll-rail": {
    summary:
      "A horizontal rail of `Card size=\"sm\"` tiles that snaps and pages by whole tiles, carries the pill scrollbar in its foot, and bleeds 2px so no tile's ring is clipped by the scroll box.",
    parts: {
      ScrollRail:
        "The rail — a `ul` carrying the `scroll-rail` utility, `snap-x snap-mandatory`, the 2px bleed and the 6px foot the bar runs in. Give it a ref and page it with `scrollBy` from the host card's arrows.",
      ScrollRailItem:
        "One stop — an `li` that snaps at its start edge and sets the tile's width; it holds a `Card size=\"sm\"` at `h-full rounded-lg`.",
    },
  },
  timeline: {
    summary:
      "A vertical sequence of events. Each TimelineItem pairs a status TimelineDot with a TimelineHeading and TimelineContent, connected by a TimelineLine.",
    parts: {
      Timeline: "Root list; positions dots left, right, or center.",
      TimelineItem: "One event row; status tints the text done or default.",
      TimelineDot: "The status marker: default, current, done, error, or custom.",
      TimelineLine: "The connector drawn between consecutive dots.",
      TimelineHeading: "The event title.",
      TimelineContent: "The event body / description.",
      TimelineTag: "An optional side label aligned to the dot.",
    },
  },
};
