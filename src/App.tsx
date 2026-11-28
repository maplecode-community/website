"use client";

import "./reset.css";
import "./App.css";
import { createEffect, createMemo, createSignal } from "solid-js";
import { isServer } from "@solidjs/web";

const IMAGE_WIDTH = 4608;
const IMAGE_HEIGHT = 3456;

const IMAGE_ASPECT_RATIO = IMAGE_WIDTH / IMAGE_HEIGHT;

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

  const lumaBox = createMemo(() => {
    if (isWiderThanImageAspectRatio()) {
      return {
        top: (150 / 1050) * size().width,
        right: (214 / 1050) * size().width,
        width: (65 / 1050) * size().width,
        height: (126 / 1050) * size().width,
      };
    }

    return {
      top: (195 / 1000) * size().height,
      right: (270 / 1000) * size().height,
      width: (87 / 1000) * size().height,
      height: (156 / 1000) * size().height,
    };
  });

  const linkedInBox = createMemo(() => {
    if (isWiderThanImageAspectRatio()) {
      return {
        top: (150 / 1050) * size().width,
        right: (86 / 1050) * size().width,
        width: (65 / 1050) * size().width,
        height: (126 / 1050) * size().width,
      };
    }

    return {
      top: (195 / 1000) * size().height,
      right: (108 / 1000) * size().height,
      width: (87 / 1000) * size().height,
      height: (156 / 1000) * size().height,
    };
  });

  createEffect(
    () => isWiderThanImageAspectRatio(),
    (value) => {
      console.log(value);
    },
  );

  return (
    <>
      <img class="backdrop" src="/backdrop-desktop.png" alt="" />
      <h1 class="title style-script-regular">Maple Code</h1>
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
      />
      <a
        class="window-linkedin"
        style={{
          top: `${linkedInBox().top}px`,
          right: `${linkedInBox().right}px`,
          width: `${linkedInBox().width}px`,
          height: `${linkedInBox().height}px`,
        }}
        href="https://www.linkedin.com/company/maplecode-toronto/?viewAsMember=true"
        target="_blank"
      />
    </>
  );
}
