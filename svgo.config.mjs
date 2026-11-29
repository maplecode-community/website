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
      // The art is inlined into the page, so namespace its gradient ids
      // ("d-…") to keep them from colliding with anything else on the page.
      name: "prefixIds",
      params: {
        delim: "-",
        prefix: "d",
      },
    },
  ],
};
