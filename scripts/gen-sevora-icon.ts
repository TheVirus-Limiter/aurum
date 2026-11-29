/* Renders the SEVORA favicon set into public/sevora/:
   an "S" with the gold wordmark dot on the espresso probe-cap color.
   Satori converts the text to vector paths, so the SVG needs no fonts.
   Run with: npx tsx scripts/gen-sevora-icon.ts */
import { readFileSync, writeFileSync } from "fs"
import { join } from "path"
import satori from "satori"
import { Resvg } from "@resvg/resvg-js"

const ROOT = process.cwd()
const OUT = join(ROOT, "public", "sevora")
const bold = readFileSync(join(ROOT, "lib", "og-fonts", "inter-700.woff"))

const SIZE = 512
const mark = {
  type: "div",
  props: {
    style: {
      width: SIZE,
      height: SIZE,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#2b1d13",
      borderRadius: 112,
      fontFamily: "Inter",
    },
    children: [
      {
        type: "div",
        props: {
          style: { display: "flex", alignItems: "baseline", marginLeft: 36 },
          children: [
            { type: "div", props: { style: { fontSize: 390, fontWeight: 700, color: "#f4ead9", lineHeight: 1, letterSpacing: -12 }, children: "S" } },
            { type: "div", props: { style: { width: 64, height: 64, borderRadius: 32, backgroundColor: "#b07a1e", marginLeft: 6 } } },
          ],
        },
      },
    ],
  },
}

async function run() {
  const svg = await satori(mark as never, {
    width: SIZE,
    height: SIZE,
    fonts: [{ name: "Inter", data: bold, weight: 700, style: "normal" }],
  })
  writeFileSync(join(OUT, "favicon.svg"), svg)
  for (const [name, px] of [["favicon-32.png", 32], ["apple-touch-icon.png", 180], ["icon-512.png", 512]] as const) {
    const png = new Resvg(svg, { fitTo: { mode: "width", value: px } }).render().asPng()
    writeFileSync(join(OUT, name), png)
  }
  console.log("wrote favicon.svg, favicon-32.png, apple-touch-icon.png, icon-512.png")
}

run()
