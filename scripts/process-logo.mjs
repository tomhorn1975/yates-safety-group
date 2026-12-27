// One-off: trims the supplied logo.png, makes the white background transparent,
// and cuts out the Y mark. Run: npm run build:logo
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const SRC = "assets-source/logo-original.png";
mkdirSync("public/brand", { recursive: true });

// white -> transparent with a soft ramp so anti-aliased edges stay clean on light backgrounds
async function whiteToAlpha(input) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const m = Math.min(data[i], data[i + 1], data[i + 2]);
    const a = Math.max(0, Math.min(1, (246 - m) / (246 - 190)));
    data[i + 3] = Math.round(a * 255);
  }
  return sharp(data, { raw: info });
}

const full = await whiteToAlpha(SRC);
const fullBuf = await full.png().toBuffer();
await sharp(fullBuf).trim({ threshold: 8 }).png({ compressionLevel: 9 }).toFile("public/brand/logo-full.png");

// Y mark only (top block of the 1024px source)
const markBuf = await sharp(fullBuf).extract({ left: 300, top: 170, width: 424, height: 310 }).png().toBuffer();
await sharp(markBuf).trim({ threshold: 8 }).png({ compressionLevel: 9 }).toFile("public/brand/logo-mark.png");

for (const f of ["logo-full", "logo-mark"]) {
  const m = await sharp(`public/brand/${f}.png`).metadata();
  console.log(f, m.width + "x" + m.height);
}

// sample brand colours from the original
const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const px = (x, y) => {
  const i = (y * info.width + x) * 3;
  return "#" + [data[i], data[i + 1], data[i + 2]].map((v) => v.toString(16).padStart(2, "0")).join("");
};
console.log("navy (triangle)", px(512, 215));
console.log("red (right block)", px(640, 330));
console.log("gray (left block)", px(360, 300));
console.log("wordmark gray", px(250, 560));
console.log("safety group navy", px(330, 665));
console.log("tagline red", px(300, 750));
