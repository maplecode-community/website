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

// 24×24 brand marks (same paths as the TechTank site's icons).
const ICON = {
  luma: "M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
};

// Rooted in <g> (not <a>) so Solid builds the template in the SVG namespace.
function WindowLink(props: { href: string; label: string; icon: string; pane: Pane }) {
  const halo = 10;
  const iconSize = 44;
  return (
    <g class="window-link">
      <a href={props.href} target="_blank" rel="noopener noreferrer" aria-label={props.label}>
        {/* Native hover tooltip, like an HTML title attribute. */}
        <title>{props.label}</title>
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
        {/* The brand mark, hung in the window like a sign on the glass. */}
        {/* Wrapped in <g>: CSS transforms on nested <svg> aren't reliable. */}
        <g class="window-link__icon">
          <svg
            x={props.pane.x + (props.pane.width - iconSize) / 2}
            y={props.pane.y + (props.pane.height - iconSize) / 2}
            width={iconSize}
            height={iconSize}
            viewBox="0 0 24 24"
          >
            <path d={props.icon} />
          </svg>
        </g>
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
        label="Follow us on Luma"
        icon={ICON.luma}
        pane={{ x: 1519, y: 318, width: 95, height: 97 }}
      />
      <WindowLink
        href={LINKEDIN}
        label="Follow us on LinkedIn"
        icon={ICON.linkedin}
        pane={{ x: 1519, y: 714, width: 95, height: 97 }}
      />
    </svg>
  );
}
