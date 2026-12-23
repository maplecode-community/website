import { For } from "solid-js";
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
// cropping the right edge at x≈1910, just past the second window column;
// narrower screens progressively lose the left side.
//
// The links sit in the left window column (beside the balcony). Only the
// upper pane of each window glows and is clickable.

type Pane = { x: number; y: number; width: number; height: number };

// 24×24 brand marks (same paths as the TechTank site's icons).
const ICON = {
  luma: "M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
};

// The Maple Code logo, {🍁}, from public/logo.svg. The viewBox is cropped to
// the artwork (x 51–973, y 181–842) so `width`/`top` describe what you see.
// Braces are white here to match the title; the leaf keeps its red.
const LOGO_BOX = { x: 51, y: 181, width: 922, height: 661 };

function Logo(props: { cx: number; top: number; width: number }) {
  return (
    <svg
      class="logo"
      x={props.cx - props.width / 2}
      y={props.top}
      width={props.width}
      height={(props.width * LOGO_BOX.height) / LOGO_BOX.width}
      viewBox={`${LOGO_BOX.x} ${LOGO_BOX.y} ${LOGO_BOX.width} ${LOGO_BOX.height}`}
      aria-hidden="true"
    >
      <path
        class="logo__brace"
        d="M 51.16 540.41 L 51.22 484.17 C 85.98 481.32 113.35 457.65 122.74 423.49 C 135.61 371.83 126.26 314.33 134.26 259.52 C 138.41 236.01 147.93 212.83 168.70 199.49 C 197.08 183.43 229.75 181.38 262.42 181.49 L 262.41 234.27 C 243.39 235.46 223.92 235.71 209.83 249.03 C 187.60 267.42 192.09 299.81 190.33 325.21 C 185.81 367.48 191.85 411.96 175.88 449.39 C 162.43 479.91 132.66 496.11 104.97 511.09 C 129.26 526.87 158.35 540.38 171.03 568.23 C 189.39 601.84 186.22 642.17 189.92 679.76 C 192.44 708.29 187.07 738.26 197.04 761.65 C 209.10 787.21 236.69 790.56 262.43 791.65 L 262.43 841.88 C 224.93 841.70 185.22 840.55 154.43 816.88 C 137.18 797.67 131.66 771.61 132.13 746.89 C 126.96 689.49 138.42 628.47 110.74 577.87 C 99.08 555.79 75.86 543.34 51.16 540.41 Z"
      />
      <path
        class="logo__brace"
        d="M 761.31 842.35 L 761.21 791.52 C 786.78 791.09 815.12 786.70 826.68 761.15 C 836.32 736.63 831.06 704.89 833.77 676.31 C 837.40 640.12 834.47 601.21 852.50 568.22 C 864.82 540.59 894.35 526.99 918.68 511.06 C 890.75 496.18 861.47 480.17 847.87 449.75 C 831.74 412.82 837.64 366.77 833.19 325.43 C 831.32 299.39 836.12 267.94 813.70 249.01 C 799.76 235.62 779.83 235.55 761.32 234.36 L 761.28 181.48 C 793.89 181.30 826.64 183.43 854.89 199.56 C 874.90 211.87 884.89 235.19 888.93 257.85 C 897.96 312.31 887.35 372.47 901.26 424.78 C 911.20 459.38 938.83 481.30 972.58 484.26 L 972.50 540.60 C 947.45 542.93 924.77 556.01 912.45 578.41 C 885.20 629.15 896.65 690.23 891.54 747.10 C 891.82 771.17 886.28 797.80 869.09 816.92 C 839.14 840.62 797.55 841.41 761.31 842.35 Z"
      />
      <path
        class="logo__leaf"
        d="M 514.39 795.53 L 492.30 795.56 L 494.64 653.56 L 366.41 675.21 L 375.81 624.74 L 245.53 521.10 L 279.64 503.52 L 255.62 413.40 L 338.16 430.31 L 349.76 386.77 L 427.12 464.89 L 402.49 312.97 L 448.23 335.41 L 501.42 244.61 L 558.31 335.25 L 602.00 313.22 L 581.83 464.83 L 654.16 387.57 L 669.59 430.36 L 749.29 413.36 L 725.73 503.66 L 761.21 520.45 L 628.50 624.66 L 642.31 675.15 L 510.18 653.64 Z"
      />
    </svg>
  );
}

// Glass of each rooftop screen in the skyline, in art units. Each breathes on
// its own rhythm (`dur`, `delay`) so the city never pulses in unison; a few
// also flicker now and then.
const SCREENS: (Pane & { dur: number; delay: number; flicker?: boolean })[] = [
  { x: 587, y: 678, width: 93, height: 70, dur: 5.2, delay: -1.1, flicker: true },
  { x: 234, y: 784, width: 104, height: 64, dur: 4.4, delay: -3.0 },
  { x: 440, y: 778, width: 114, height: 70, dur: 6.1, delay: -0.4 },
  { x: 934, y: 753, width: 149, height: 99, dur: 4.8, delay: -2.2 },
  { x: 100, y: 930, width: 61, height: 55, dur: 5.6, delay: -4.1 },
  { x: 169, y: 947, width: 31, height: 38, dur: 3.9, delay: -1.7 },
  { x: 776, y: 923, width: 94, height: 64, dur: 5.0, delay: -3.6 },
  { x: 1100, y: 924, width: 69, height: 51, dur: 4.2, delay: -0.9, flicker: true },
  { x: 519, y: 998, width: 61, height: 37, dur: 6.4, delay: -2.8 },
  { x: 959, y: 1048, width: 83, height: 56, dur: 4.6, delay: -5.0 },
  { x: 301, y: 1063, width: 84, height: 55, dur: 5.4, delay: -0.2 },
  { x: 596, y: 1110, width: 75, height: 50, dur: 4.0, delay: -2.5 },
  { x: 277, y: 1178, width: 43, height: 37, dur: 5.8, delay: -3.3 },
];

function ScreenGlows() {
  return (
    <g class="screen-glows" aria-hidden="true">
      <For each={SCREENS}>
        {(s) => (
          // The wrapper carries the flicker (opacity), so it can't clash with
          // the breathing animation on the rect.
          <g
            class={s.flicker ? "screen-flicker" : undefined}
            style={{ "--dur": `${s.dur}s`, "--delay": `${s.delay}s` }}
          >
            <rect
              class="screen-glow"
              x={s.x - 4}
              y={s.y - 4}
              width={s.width + 8}
              height={s.height + 8}
              rx="4"
              filter="url(#screen-glow)"
            />
          </g>
        )}
      </For>
    </g>
  );
}

// Cool light spilling from the girl's laptop onto her face and hands. The lid
// spans roughly (1233,779)–(1272,810) with its screen facing right, so the
// light sits right of it, over her face (≈1290,752) and hands (≈1275,808),
// not on the sky behind the lid.
// Two layers: a broad cyan bloom over her face and chest, and a brighter core
// right at the screen edge. They flicker irregularly, like a screen as its
// content changes.
function LaptopGlow() {
  return (
    <g class="laptop-glow" aria-hidden="true">
      <ellipse cx="1284" cy="784" rx="28" ry="40" fill="url(#laptop-light)" />
      <ellipse
        class="laptop-glow__core"
        cx="1274"
        cy="796"
        rx="10"
        ry="16"
        fill="url(#laptop-light)"
      />
    </g>
  );
}

// The sky, as the area left of the building: the outline traces the cornice
// profile from (1279,37) down to the wall at x≈1375. Flights are clipped to
// it, so they vanish "behind" the building instead of crossing over it.
const SKY_OUTLINE =
  "M0 0 H1279 V55 L1290 58 L1303 80 L1314 84 V96 L1324 101 L1334 108 L1332 120 " +
  "L1336 130 L1350 144 L1360 164 L1363 190 L1368 200 L1375 210 V1536 H0 Z";

// Faint planes crossing left to right. Higher/smaller/fainter ones read as
// farther away and move slower. Each animation ends with a long idle stretch
// (see `fly` in App.css), so the sky is usually quiet.
const FLIGHTS = [
  { y: 150, scale: 1, opacity: 0.55, dur: 34, delay: -6, dy: 18 },
  { y: 330, scale: 0.7, opacity: 0.4, dur: 48, delay: -31, dy: -14 },
  { y: 90, scale: 0.5, opacity: 0.3, dur: 62, delay: -50, dy: 8 },
];

function Flights() {
  return (
    <g class="flights" clip-path="url(#sky-clip)" aria-hidden="true">
      <For each={FLIGHTS}>
        {(f) => (
          <g
            class="flight"
            style={{
              "--fly-dur": `${f.dur}s`,
              "--fly-delay": `${f.delay}s`,
              "--fly-dy": `${f.dy}px`,
            }}
          >
            <g transform={`translate(0 ${f.y}) scale(${f.scale})`} opacity={f.opacity}>
              {/* contrail, fading out behind the plane */}
              <rect x="-230" y="-1.5" width="190" height="3" fill="url(#contrail)" />
              {/* side-view airliner, nose at the origin, flying right */}
              <path
                class="flight__body"
                d="M0 0 C-2 -2.6 -6 -3 -10 -3 L-34 -3 L-40 -11 L-44 -11 L-41 -2 L-43 1 L-36 3 L-10 3 C-6 3 -2 2.6 0 0 Z M-15 1 L-27 11 L-31 11 L-24 1 Z M-37 0 L-44 4 L-46 4 L-42 0 Z"
              />
              <circle class="flight__beacon" cx="-43" cy="-10" r="1.6" />
            </g>
          </g>
        )}
      </For>
    </g>
  );
}

// Phone masthead: a shop sign on the facade, replacing the sky masthead that
// the phone crop would clip. The board runs from partway up the cornice's
// dentil row (y≈132) to just above the window lintels (y≈264), centred at
// x≈1691 (midway between the lintels) and kept ~20 units inside the phone
// crop edge (x≈1910).
//
// Everything inside is derived from the board and font size, using Style
// Script's metrics measured in Chrome (per em): ascenders rise 0.77 above the
// baseline, the "p" descends 0.34, the ink of "Maple Code" is 4.205 wide and
// starts 0.07 right of the text's x.
//   - The logo is as tall as the ascenders and sits on the baseline, so its
//     top meets M/l/C/d and its bottom meets the baseline.
//   - The visual centre of the wordmark (≈0.36em above the baseline) sits at
//     the board's vertical centre; the descender reaches into the padding.
//   - Logo + gap + text ink are centred horizontally on the board.
const SIGN = { cx: 1691, top: 132, bottom: 261, width: 398, font: 58 };
const STYLE_SCRIPT = { ascent: 0.77, inkWidth: 4.205, inkStart: 0.07, opticalMid: 0.36 };

function Banner() {
  const f = SIGN.font;
  const board = {
    x: SIGN.cx - SIGN.width / 2,
    y: SIGN.top,
    w: SIGN.width,
    h: SIGN.bottom - SIGN.top,
  };
  const inset = 7;
  const bolt = 13;
  const baseline = board.y + board.h / 2 + STYLE_SCRIPT.opticalMid * f;
  const logoH = STYLE_SCRIPT.ascent * f;
  const logoW = (logoH * LOGO_BOX.width) / LOGO_BOX.height;
  const gap = 0.32 * f;
  const contentW = logoW + gap + STYLE_SCRIPT.inkWidth * f;
  const start = SIGN.cx - contentW / 2;
  const boltPts = [
    [board.x + bolt, board.y + bolt],
    [board.x + board.w - bolt, board.y + bolt],
    [board.x + bolt, board.y + board.h - bolt],
    [board.x + board.w - bolt, board.y + board.h - bolt],
  ];
  return (
    <g class="banner">
      <rect
        class="banner__shadow"
        x={board.x + 5}
        y={board.y + 5}
        width={board.w}
        height={board.h}
        rx="5"
      />
      <rect class="banner__board" x={board.x} y={board.y} width={board.w} height={board.h} rx="5" />
      <rect
        class="banner__trim"
        x={board.x + inset}
        y={board.y + inset}
        width={board.w - inset * 2}
        height={board.h - inset * 2}
        rx="3"
      />
      <For each={boltPts}>{(p) => <circle class="banner__bolt" cx={p[0]} cy={p[1]} r="2.4" />}</For>
      <Logo cx={start + logoW / 2} top={baseline - logoH} width={logoW} />
      <text
        class="title"
        x={start + logoW + gap - STYLE_SCRIPT.inkStart * f}
        y={baseline}
        font-size={`${f}`}
      >
        Maple Code
      </text>
    </g>
  );
}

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
        <filter id="screen-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <radialGradient id="laptop-light">
          <stop offset="0" stop-color="#bff4ff" stop-opacity="1" />
          <stop offset="0.5" stop-color="#8fe3ff" stop-opacity="0.5" />
          <stop offset="1" stop-color="#8fe3ff" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="contrail">
          <stop offset="0" stop-color="#ffffff" stop-opacity="0" />
          <stop offset="1" stop-color="#ffffff" stop-opacity="0.7" />
        </linearGradient>
        <clipPath id="sky-clip">
          <path d={SKY_OUTLINE} />
        </clipPath>
      </defs>

      {/* oxlint-disable-next-line solid/no-innerhtml -- our own build-time asset */}
      <g innerHTML={art} />

      <ScreenGlows />
      <LaptopGlow />
      {/* Before the masthead, so planes pass under the logo and title. */}
      <Flights />

      {/* Desktop masthead: logo over a one-line title in the open sky. */}
      <g class="masthead masthead--wide">
        {/* Nudged right of the text anchor (880): the script's light "M" swash
            pulls the geometric centre left of the optical one. */}
        <Logo cx={920} top={230} width={170} />
        <text class="title" x="880" y="520" text-anchor="middle" font-size="170">
          Maple Code
        </text>
      </g>

      {/* Tablet/phone masthead: stacked title, "Code" resting level with the
          top floor's fire-escape platform (y≈565). */}
      <g class="masthead masthead--narrow">
        {/* Optically centred, as above (text anchor is 1200). */}
        <Logo cx={1225} top={235} width={130} />
        <text class="title" x="1200" y="447" text-anchor="middle" font-size="118">
          <tspan x="1200">Maple</tspan>
          <tspan x="1200" dy="118">
            Code
          </tspan>
        </text>
      </g>

      <Banner />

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
