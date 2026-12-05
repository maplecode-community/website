"use client";

import "./reset.css";
import "./App.css";
import { createEffect, createMemo, createSignal } from "solid-js";
import { isServer } from "@solidjs/web";
import { Scene } from "./Scene";

const IMAGE_WIDTH = 4608;
const IMAGE_HEIGHT = 3456;

const IMAGE_ASPECT_RATIO = IMAGE_WIDTH / IMAGE_HEIGHT;

const SCALE_X = 1050;
const SCALE_Y = 1000;

const LUMA = {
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
};

const LINKEDIN = {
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
};

type Content = typeof LUMA;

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
  const isWiderThanImageAspectRatio = createMemo(() => windowAspectRatio() > IMAGE_ASPECT_RATIO);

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

  const lumaBox = createMemo(() => calculate(LUMA, size(), isWiderThanImageAspectRatio()));
  const linkedInBox = createMemo(() => calculate(LINKEDIN, size(), isWiderThanImageAspectRatio()));

  createEffect(
    () => isWiderThanImageAspectRatio(),
    (value) => {
      console.log(value);
    },
  );

  return (
    <main class="stage">
      <h1 class="sr-only">Maple Code</h1>
      <img class="backdrop" src="/backdrop-desktop.png" alt="" />
      <Scene />
      <a
        class="window-luma"
        style={{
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
