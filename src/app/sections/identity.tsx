// Content for the "identity" section. Loaded lazily by DocsShell — see
// sections.tsx and .claude/rules/docs-site.md.

import * as React from "react"
import { BookOpenIcon } from "lucide-react";
import { Link } from "@/components/docs/link"
import { IconMark, type IconMarkTone } from "@/components/ui/icon-mark"
import { cn } from "@/lib/utils";
import { Code, Snippet, contrastRatio, resolveRgb } from "./shared";

const SLOTS: IconMarkTone[] = ["indigo", "violet", "plum", "magenta", "copper", "umber", "olive", "pine", "slate"];
const STATUS = ["destructive", "warning", "success", "info", "primary"] as const;
const THEMES = ["light", "dark"] as const;
type Theme = (typeof THEMES)[number];

// The bars every slot is held to, in both themes.
const BAR = { glyph: 4.5, card: 3, status: 0.08, identity: 0.065 };

type Rgb = [number, number, number];
type Measured = {
  glyph: number;
  card: number;
  status: [string, number];
  identity: [string, number];
};

/**
 * Every custom property the `:root` and `.dark` blocks declare, read off the
 * page's own stylesheet, so both themes can be shown and measured side by side
 * whichever one the page is in. Dark overrides only what differs.
 */
function readThemeVars(): Record<Theme, Record<string, string>> {
  const out: Record<Theme, Record<string, string>> = { light: {}, dark: {} };
  const take = (style: CSSStyleDeclaration, into: Record<string, string>) => {
    for (const prop of Array.from(style))
      if (prop.startsWith("--")) into[prop] = style.getPropertyValue(prop).trim();
  };
  // The compiled block is not flat: a `color-mix()` token becomes an
  // `@supports` rule, and the declarations after it nested declarations. Take
  // them in source order, a guarded one only where the browser applies it.
  const takeNested = (rules: CSSRuleList, into: Record<string, string>) => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSSupportsRule) {
        if (CSS.supports(rule.conditionText)) takeNested(rule.cssRules, into);
      } else if (!(rule instanceof CSSStyleRule) && "style" in rule) {
        take((rule as CSSRule & { style: CSSStyleDeclaration }).style, into);
      }
    }
  };
  const visit = (rules: CSSRuleList) => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSStyleRule) {
        const sel = rule.selectorText.trim();
        const theme = sel === ":root" ? "light" : sel === ".dark" ? "dark" : null;
        if (theme) {
          take(rule.style, out[theme]);
          takeNested(rule.cssRules, out[theme]);
          continue;
        }
      }
      if ("cssRules" in rule) visit((rule as CSSGroupingRule).cssRules);
    }
  };
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      visit(sheet.cssRules);
    } catch {
      // A cross-origin sheet holds no tokens of ours.
    }
  }
  out.dark = { ...out.light, ...out.dark };
  return out;
}

/** OKLab from painted 8-bit sRGB — the space the separation bars are set in. */
function oklab([r, g, b]: Rgb): Rgb {
  const lin = (v: number) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const [R, G, B] = [lin(r), lin(g), lin(b)];
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
const distance = (a: Rgb, b: Rgb) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

function measure(vars: Record<string, string>): Record<IconMarkTone, Measured> | null {
  const rgb = (name: string) => (vars[`--${name}`] ? resolveRgb(vars[`--${name}`]) : null);
  const card = rgb("card");
  if (!card) return null;
  const fills = Object.fromEntries(SLOTS.map((t) => [t, rgb(`identity-${t}`)])) as Record<IconMarkTone, Rgb | null>;
  const status = STATUS.map((s) => [s, rgb(s)] as const);
  const out = {} as Record<IconMarkTone, Measured>;
  for (const t of SLOTS) {
    const fill = fills[t];
    const glyph = rgb(`identity-${t}-foreground`);
    if (!fill || !glyph) return null;
    const lab = oklab(fill);
    const nearest = (list: (readonly [string, Rgb | null])[]) =>
      list
        .filter((e): e is readonly [string, Rgb] => e[1] !== null)
        .map(([n, c]) => [n, distance(lab, oklab(c))] as [string, number])
        .sort((a, b) => a[1] - b[1])[0];
    out[t] = {
      glyph: contrastRatio(glyph, fill),
      card: contrastRatio(card, fill),
      status: nearest(status),
      identity: nearest(SLOTS.filter((o) => o !== t).map((o) => [o, fills[o]] as const)),
    };
  }
  return out;
}

function useMeasurements() {
  const [state, setState] = React.useState<{
    vars: Record<Theme, Record<string, string>>;
    measured: Record<Theme, Record<IconMarkTone, Measured> | null>;
  } | null>(null);
  React.useEffect(() => {
    const compute = () => {
      const vars = readThemeVars();
      setState({ vars, measured: { light: measure(vars.light), dark: measure(vars.dark) } });
    };
    compute();
  }, []);
  return state;
}

function Figure({ label, value, pass }: { label: string; value: string; pass: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1 rounded-md px-1.5 py-0.5 text-caption tabular",
        pass
          ? "bg-success-subtle text-success-subtle-foreground"
          : "bg-destructive-subtle text-destructive-subtle-foreground"
      )}
    >
      {label} {value}
    </span>
  );
}

function SlotCell({
  tone,
  vars,
  m,
}: {
  tone: IconMarkTone;
  vars: Record<string, string>;
  m: Measured | undefined;
}) {
  // The cell re-declares every token of its theme, so the real IconMark and the
  // card around it paint that theme's values whichever theme the page is in.
  return (
    <div
      style={vars as React.CSSProperties}
      className="flex items-center gap-3 rounded-lg border border-border bg-card p-3 text-card-foreground"
    >
      <IconMark tone={tone} size="lg">
        <BookOpenIcon />
      </IconMark>
      {m ? (
        <div className="flex flex-wrap gap-1.5">
          <Figure label="glyph" value={`${m.glyph.toFixed(2)}:1`} pass={m.glyph >= BAR.glyph} />
          <Figure label="card" value={`${m.card.toFixed(2)}:1`} pass={m.card >= BAR.card} />
          <Figure label={m.status[0]} value={`Δ ${m.status[1].toFixed(3)}`} pass={m.status[1] >= BAR.status} />
          <Figure label={m.identity[0]} value={`Δ ${m.identity[1].toFixed(3)}`} pass={m.identity[1] >= BAR.identity} />
        </div>
      ) : null}
    </div>
  );
}

function Slots() {
  const state = useMeasurements();
  return (
    <div className="flex flex-col gap-3">
      <div className="hidden gap-3 text-caption text-muted-foreground sm:grid sm:grid-cols-[8rem_1fr_1fr]">
        <span />
        <span>Light</span>
        <span>Dark</span>
      </div>
      {SLOTS.map((tone) => (
        <div key={tone} className="grid items-center gap-3 sm:grid-cols-[8rem_1fr_1fr]">
          <div className="flex flex-col">
            <span className="text-body-sm font-medium">{tone}</span>
            <span className="font-mono text-caption text-muted-foreground">identity-{tone}</span>
          </div>
          {state
            ? THEMES.map((theme) => (
                <SlotCell key={theme} tone={tone} vars={state.vars[theme]} m={state.measured[theme]?.[tone]} />
              ))
            : null}
        </div>
      ))}
    </div>
  );
}

const MAPPING = `// areas.ts — the one place this app maps its areas to identity hues.
import type { IconMarkTone } from "@/components/ui/icon-mark"

export const areaTone = {
  library: "indigo",
  music: "violet",
  garden: "olive",
  settings: "slate",
} satisfies Record<string, IconMarkTone>

// Every mark reads through it — the sidebar, the card title, the page header.
<IconMark tone={areaTone.library}>
  <BookOpenIcon />
</IconMark>`;

const linkClass = "font-medium text-primary underline underline-offset-4 dark:text-primary-emphasis";

function IdentityPage() {
  return (
    <div className="flex flex-col gap-10">
      <section id="identity-usage" className="flex scroll-mt-24 flex-col gap-3">
        <h3 className="text-title">A mark, and nothing else</h3>
        <p className="max-w-2xl text-body text-muted-foreground">
          Identity colour says which product or area you are in. It appears only as an{" "}
          <Link className={linkClass} href="/components/icon-mark/">
            icon mark
          </Link>
          : a solid fill with its white glyph, beside the title that names the area.
        </p>
        <ul className="ml-4 flex max-w-2xl list-disc flex-col gap-1.5 text-body text-muted-foreground marker:text-muted-foreground/60">
          <li>
            <span className="font-medium text-foreground">Never anything but a mark</span> — not a wash,
            a gradient, a tinted surface, a text colour, a row&rsquo;s own icon, a border or a chart
            series. The card, row or header around a mark keeps its own neutral colours.
          </li>
          <li>
            <span className="font-medium text-foreground">One hue per product or area, everywhere</span>{" "}
            — its sidebar entry, its card heading and its page header, in every app.
          </li>
          <li>
            <span className="font-medium text-foreground">Identity is not status.</span> Never pick a
            hue to suggest good or bad, and never use a status colour or the brand blue as an identity.
          </li>
          <li>
            <span className="font-medium text-foreground">At most one mark</span> per card or row.
          </li>
        </ul>
      </section>

      <section id="identity-slots" className="flex scroll-mt-24 flex-col gap-3">
        <h3 className="text-title">The nine slots</h3>
        <p className="max-w-2xl text-body text-muted-foreground">
          Eight hues and one neutral, <Code>slate</Code>. Each is a fill, <Code>identity-*</Code>, with
          its glyph colour, <Code>identity-*-foreground</Code>, and its own light and dark values. Every
          figure below is measured live from the painted pixels, both themes at once, against the bars
          each slot has to clear.
        </p>
        <Slots />
        <p className="max-w-2xl text-caption text-muted-foreground">
          <span className="font-medium text-foreground">glyph</span> — the white glyph on the fill, ≥ 4.5:1.{" "}
          <span className="font-medium text-foreground">card</span> — the fill against <Code>card</Code>, ≥
          3:1. Then the nearest status or brand colour (<Code>destructive</Code>, <Code>warning</Code>,{" "}
          <Code>success</Code>, <Code>info</Code>, <Code>primary</Code>), ≥ 0.08 apart, and the nearest
          other identity fill, ≥ 0.065 apart, so neighbours stay distinct side by side. Distances are
          OKLab. <Code>umber</Code> and <Code>pine</Code> sit darker than the rest in light: the hues
          left between the status colours only clear every bar a step down in lightness.
        </p>
      </section>

      <section id="identity-mapping" className="flex scroll-mt-24 flex-col gap-3">
        <h3 className="text-title">One mapping per app</h3>
        <p className="max-w-2xl text-body text-muted-foreground">
          The slots are named by hue, never by product, so the design system never says which product
          is which. Each app keeps its own product-to-hue mapping in one module and reads every mark
          through it — never a tone chosen at the call site. Utilities: <Code>bg-identity-violet</Code>,{" "}
          <Code>text-identity-violet-foreground</Code>, and the same for every slot; the{" "}
          <Code>IconMark</Code> component already pairs them.
        </p>
        <Snippet>{MAPPING}</Snippet>
      </section>
    </div>
  );
}

const content = {
  node: <IdentityPage />,
};

export default content;
