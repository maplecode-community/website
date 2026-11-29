import sceneSvg from "./assets/cityscape-background-desktop.svg?raw";

// The artwork is optimized by `pnpm optimize:svg`. Here we only strip the
// outer <svg> wrapper so the paths can be inlined into ours.
function inlineArt(raw: string) {
  return raw.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
}

// Art is only rendered on the server. Solid skips innerHTML while hydrating,
// so the client bundle doesn't need the (large) path data at all —
// import.meta.env.SSR is replaced at build time, letting it tree-shake away.
const art = import.meta.env.SSR ? inlineArt(sceneSvg) : "";

const LUMA = "https://luma.com/maplecode";
const LINKEDIN = "https://www.linkedin.com/company/maplecode-toronto/";

// One scene serves every screen. All coordinates are in the artwork's viewBox
// units, so the title and links stay glued to the painting at any size.
//
// Desktop and tablet: `xMaxYMin slice` fills the screen (like object-fit: cover) while
// pinning the top-right corner; excess is trimmed from the bottom and left.
// Phones: App.css sizes the SVG to the full art height and shifts it right,
// cropping the right edge at x≈1700 so the balcony and the left window column
// stay in view; narrower screens progressively lose the left side.
//
// The links sit in the left window column (beside the balcony), the only one
// that stays visible on phones. Only the upper pane of each window glows and
// is clickable.

type Pane = { x: number; y: number; width: number; height: number };

// Rooted in <g> (not <a>) so Solid builds the template in the SVG namespace.
function WindowLink(props: { href: string; label: string; pane: Pane }) {
  const halo = 10;
  return (
    <g class="window-link">
      <a href={props.href} target="_blank" rel="noopener noreferrer" aria-label={props.label}>
        <rect
          class="window-link__glow"
          x={props.pane.x - halo}
          y={props.pane.y - halo}
          width={props.pane.width + halo * 2}
          height={props.pane.height + halo * 2}
          filter="url(#window-glow)"
        />
        {/* The exact pane: the only clickable area, and the focus ring. */}
        <rect
          class="window-link__pane"
          x={props.pane.x}
          y={props.pane.y}
          width={props.pane.width}
          height={props.pane.height}
        />
      </a>
    </g>
  );
}

export function Scene() {
  return (
    <svg class="scene" viewBox="0 0 2048 1536" preserveAspectRatio="xMaxYMin slice">
      <defs>
        <filter id="window-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* oxlint-disable-next-line solid/no-innerhtml -- our own build-time asset */}
      <g innerHTML={art} />

      {/* Landscape title: one line in the open sky. */}
      <text class="title title--wide" x="880" y="520" text-anchor="middle" font-size="170">
        Maple Code
      </text>

      {/* Tablet/phone title: stacked in the sky, "Code" resting level with the
          top floor's fire-escape platform (y≈565). */}
      <text class="title title--narrow" x="1200" y="447" text-anchor="middle" font-size="118">
        <tspan x="1200">Maple</tspan>
        <tspan x="1200" dy="118">
          Code
        </tspan>
      </text>

      <WindowLink
        href={LUMA}
        label="Events on Luma"
        pane={{ x: 1519, y: 318, width: 95, height: 97 }}
      />
      <WindowLink
        href={LINKEDIN}
        label="Maple Code on LinkedIn"
        pane={{ x: 1519, y: 714, width: 95, height: 97 }}
      />
    </svg>
  );
}
