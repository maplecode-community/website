import desktopSvg from "./assets/cityscape-background-desktop.svg?raw";
import mobileSvg from "./assets/cityscape-background-mobile.svg?raw";

// The artwork files are optimized by `pnpm optimize:svg`, which also prefixes
// their ids ("d-…" / "m-…") so both scenes can share one document. Here we
// only strip the outer <svg> wrapper so the paths can be inlined into ours.
function inlineArt(raw: string) {
  return raw.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
}

// Art is only rendered on the server. Solid skips innerHTML while hydrating,
// so the client bundle doesn't need the (large) path data at all —
// import.meta.env.SSR is replaced at build time, letting it tree-shake away.
const desktopArt = import.meta.env.SSR ? inlineArt(desktopSvg) : "";
const mobileArt = import.meta.env.SSR ? inlineArt(mobileSvg) : "";

const LUMA = "https://luma.com/maplecode";
const LINKEDIN = "https://www.linkedin.com/company/maplecode-toronto/";

// All coordinates are in each artwork's own viewBox units, so they stay glued
// to the painted windows at any viewport size.
// `xMaxYMin slice` fills the screen (like object-fit: cover) while pinning the
// top-right corner: the roofline and building edge never get cropped; any
// excess is trimmed from the bottom and left.
//
// Both links sit in the left window column (the one beside the balcony),
// because the mobile artwork only shows that column. Only the upper pane of
// each window glows and is clickable.

type Pane = { x: number; y: number; width: number; height: number };

function GlowFilter(props: { id: string }) {
  return (
    <filter id={props.id} x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="10" />
    </filter>
  );
}

// Rooted in <g> (not <a>) so Solid builds the template in the SVG namespace.
function WindowLink(props: { href: string; label: string; pane: Pane; glow: string }) {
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
          filter={`url(#${props.glow})`}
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

export function DesktopScene() {
  return (
    <svg class="scene scene--desktop" viewBox="0 0 2048 1536" preserveAspectRatio="xMaxYMin slice">
      <defs>
        <GlowFilter id="d-window-glow" />
      </defs>

      {/* oxlint-disable-next-line solid/no-innerhtml -- our own build-time asset */}
      <g innerHTML={desktopArt} />

      <text class="title" x="880" y="520" text-anchor="middle" font-size="170">
        Maple Code
      </text>

      <WindowLink
        href={LUMA}
        label="Events on Luma"
        glow="d-window-glow"
        pane={{ x: 1519, y: 318, width: 95, height: 97 }}
      />
      <WindowLink
        href={LINKEDIN}
        label="Maple Code on LinkedIn"
        glow="d-window-glow"
        pane={{ x: 1519, y: 714, width: 95, height: 97 }}
      />
    </svg>
  );
}

export function MobileScene() {
  return (
    <svg class="scene scene--mobile" viewBox="0 0 1152 2048" preserveAspectRatio="xMaxYMin slice">
      <defs>
        <GlowFilter id="m-window-glow" />
      </defs>

      {/* oxlint-disable-next-line solid/no-innerhtml -- our own build-time asset */}
      <g innerHTML={mobileArt} />

      <text class="title" x="450" y="330" text-anchor="middle" font-size="150">
        <tspan x="450">Maple</tspan>
        <tspan x="450" dy="150">
          Code
        </tspan>
      </text>

      <WindowLink
        href={LUMA}
        label="Events on Luma"
        glow="m-window-glow"
        pane={{ x: 888, y: 416, width: 131, height: 128 }}
      />
      <WindowLink
        href={LINKEDIN}
        label="Maple Code on LinkedIn"
        glow="m-window-glow"
        pane={{ x: 888, y: 941, width: 131, height: 133 }}
      />
    </svg>
  );
}
