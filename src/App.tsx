"use client";

import "./reset.css";
import "./App.css";
import { createEffect, createMemo, createSignal, Show } from "solid-js";
import { isServer } from "@solidjs/web";
import { Scene } from "./Scene";

const DESKTOP_IMAGE_WIDTH = 4608;
const DESKTOP_IMAGE_HEIGHT = 3456;
const MOBILE_IMAGE_WIDTH = 2880;
const MOBILE_IMAGE_HEIGHT = 5120;
const MOBILE_ASPECT_RATIO = MOBILE_IMAGE_WIDTH / MOBILE_IMAGE_HEIGHT;

const DESKTOP_IMAGE_ASPECT_RATIO = DESKTOP_IMAGE_WIDTH / DESKTOP_IMAGE_HEIGHT;

const SCALE_X = 1050;
const SCALE_Y = 1000;

const LUMA = {
  desktop: {
    referenceX: {
      top: 150,
      right: 214,
      width: 65,
      height: 126,
    },
    referenceY: {
      top: 195,
      right: 270,
      width: 87,
      height: 156,
    },
  },
  mobile: {
    referenceX: {
      top: 209,
      right: 57,
      width: 95,
      height: 169,
    },
    referenceY: {
      top: 192,
      right: 53,
      width: 86,
      height: 153,
    },
  },
};

const LINKEDIN = {
  desktop: {
    referenceX: {
      top: 150,
      right: 86,
      width: 65,
      height: 126,
    },
    referenceY: {
      top: 195,
      right: 108,
      width: 87,
      height: 156,
    },
  },
  mobile: {
    referenceX: {
      top: 150,
      right: 86,
      width: 65,
      height: 126,
    },
    referenceY: {
      top: 448,
      right: 53,
      width: 88,
      height: 160,
    },
  },
};

type Content = (typeof LUMA)["desktop"];

function calculate(content: Content, size: { width: number; height: number }, isWider: boolean) {
  if (isWider) {
    return {
      top: (content.referenceX.top / SCALE_X) * size.width,
      right: (content.referenceX.right / SCALE_X) * size.width,
      width: (content.referenceX.width / SCALE_X) * size.width,
      height: (content.referenceX.height / SCALE_X) * size.width,
    };
  }
  return {
    top: (content.referenceY.top / SCALE_Y) * size.height,
    right: (content.referenceY.right / SCALE_Y) * size.height,
    width: (content.referenceY.width / SCALE_Y) * size.height,
    height: (content.referenceY.height / SCALE_Y) * size.height,
  };
}

export default function App() {
  const [size, setSize] = createSignal({
    width: 0,
    height: 0,
  });

  createEffect(
    () => null,
    () => {
      const currentWidth = document.body.clientWidth;
      const currentHeight = document.body.clientHeight;

      setSize({
        width: currentWidth,
        height: currentHeight,
      });
    },
  );

  const windowAspectRatio = createMemo(() => size().width / size().height);
  const isWiderThanImageAspectRatio = createMemo(
    () => windowAspectRatio() > DESKTOP_IMAGE_ASPECT_RATIO,
  );
  const showMobileBackdrop = createMemo(() => windowAspectRatio() < MOBILE_ASPECT_RATIO);

  if (!isServer) {
    window.addEventListener("resize", () => {
      const currentWidth = document.body.clientWidth;
      const currentHeight = document.body.clientHeight;

      setSize({
        width: currentWidth,
        height: currentHeight,
      });
    });
  }

  const lumaBox = createMemo(() => {
    if (showMobileBackdrop()) {
      return calculate(LUMA.mobile, size(), isWiderThanImageAspectRatio());
    } else {
      return calculate(LUMA.desktop, size(), isWiderThanImageAspectRatio());
    }
  });
  const linkedInBox = createMemo(() => {
    if (showMobileBackdrop()) {
      return calculate(LINKEDIN.mobile, size(), isWiderThanImageAspectRatio());
    } else {
      return calculate(LINKEDIN.desktop, size(), isWiderThanImageAspectRatio());
    }
  });

  createEffect(
    () => isWiderThanImageAspectRatio(),
    (value) => {
      console.log(value);
    },
  );

  return (
    <main class="stage">
      <h1 class="sr-only">Maple Code</h1>
      <Show when={showMobileBackdrop()}>
        {(_) => <img class="backdrop" src="/backdrop-mobile.png" alt="" />}
      </Show>
      <Show when={!showMobileBackdrop()}>
        {(_) => <img class="backdrop" src="/backdrop-desktop.png" alt="" />}
      </Show>
      <Scene />
      <a
        class="window-luma"
        style={{
          background: "red",
          top: `${lumaBox().top}px`,
          right: `${lumaBox().right}px`,
          width: `${lumaBox().width}px`,
          height: `${lumaBox().height}px`,
        }}
        href="https://luma.com/maplecode"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on Luma"
      />
      <a
        class="window-linkedin"
        style={{
          background: "green",
          top: `${linkedInBox().top}px`,
          right: `${linkedInBox().right}px`,
          width: `${linkedInBox().width}px`,
          height: `${linkedInBox().height}px`,
        }}
        href="https://www.linkedin.com/company/maplecode-toronto/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on LinkedIn"
      />
    </main>
  );
}
