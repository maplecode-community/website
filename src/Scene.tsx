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

// Hotspot coordinates are in each artwork's own viewBox units, so they stay
// glued to the painted windows at any viewport size.
// `xMaxYMin slice` fills the screen (like object-fit: cover) while pinning the
// top-right corner: the roofline and building edge never get cropped; any
// excess is trimmed from the bottom and left.
//
// Both links sit in the left window column (the one beside the balcony),
// because the mobile artwork only shows that column.

export function DesktopScene() {
  return (
    <svg class="scene scene--desktop" viewBox="0 0 2048 1536" preserveAspectRatio="xMaxYMin slice">
      {/* oxlint-disable-next-line solid/no-innerhtml -- our own build-time asset */}
      <g innerHTML={desktopArt} />

      <text id="title-desktop" class="title" x="880" y="520" text-anchor="middle" font-size="170">
        Maple Code
      </text>

      <a
        class="hotspot"
        href={LUMA}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Events on Luma"
      >
        <rect x="1503" y="300" width="130" height="236" />
      </a>
      <a
        class="hotspot"
        href={LINKEDIN}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Maple Code on LinkedIn"
      >
        <rect x="1503" y="697" width="130" height="242" />
      </a>
    </svg>
  );
}

export function MobileScene() {
  return (
    <svg class="scene scene--mobile" viewBox="0 0 1152 2048" preserveAspectRatio="xMaxYMin slice">
      {/* oxlint-disable-next-line solid/no-innerhtml -- our own build-time asset */}
      <g innerHTML={mobileArt} />

      <text id="title-mobile" class="title" x="450" y="330" text-anchor="middle" font-size="150">
        <tspan x="450">Maple</tspan>
        <tspan x="450" dy="150">
          Code
        </tspan>
      </text>

      <a
        class="hotspot"
        href={LUMA}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Events on Luma"
      >
        <rect x="866" y="393" width="178" height="308" />
      </a>
      <a
        class="hotspot"
        href={LINKEDIN}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Maple Code on LinkedIn"
      >
        <rect x="866" y="920" width="178" height="326" />
      </a>
    </svg>
  );
}
