// Optimizes the scene artwork in src/assets. Run with `pnpm optimize:svg`.
// Output stays pretty-printed so the markup is readable and diffable.
export default {
  multipass: true,
  floatPrecision: 2,
  js2svg: {
    pretty: true,
    indent: 2,
  },
  plugins: [
    "preset-default",
    {
      // Both scenes are inlined into one page, so their gradient ids must not
      // collide: cityscape-background-desktop.svg → "d-…", mobile → "m-…".
      name: "prefixIds",
      params: {
        delim: "-",
        prefix: (_node, info) => (info.path?.includes("mobile") ? "m" : "d"),
      },
    },
  ],
};
