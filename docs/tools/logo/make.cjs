/* eslint-disable */
// Sinh logo. Chạy trong một thư mục tạm:
//   npm i opentype.js @fontsource/roboto-condensed@5 @fontsource/alegreya@5
//   cp <dự án>/docs/tools/logo/make.cjs . && node make.cjs <dự án>
const fs = require("fs");
const opentype = require("opentype.js");
const root = process.argv[2];
const sharp = require(root + "/node_modules/sharp");

const load = (family, style) =>
  ["latin", "vietnamese"].map((subset) => {
    const b = fs.readFileSync(`node_modules/@fontsource/${family}/files/${family}-${subset}-${style}.woff`);
    return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
  });

// Chữ -> đường vẽ, co giãn cho vừa đúng bề ngang
function text(fonts, str, x, baseline, width, size) {
  const glyphs = [...str.normalize("NFC")].map((ch) => {
    const font = fonts.find((f) => f.charToGlyphIndex(ch) > 0);
    if (!font) throw new Error("Thiếu chữ " + ch);
    return { font, glyph: font.charToGlyph(ch) };
  });
  const advance = (s) => glyphs.reduce((w, g) => w + (g.glyph.advanceWidth * s) / g.font.unitsPerEm, 0);
  const s = Math.min(size, width / advance(1));
  let at = 0;
  const d = glyphs.map(({ font, glyph }) => {
    const p = glyph.getPath(at, 0, s).toPathData(1);
    at += (glyph.advanceWidth * s) / font.unitsPerEm;
    return p;
  }).join("");
  return `<path transform="translate(${x} ${baseline}) scale(${(width / at).toFixed(4)} 1)" d="${d}"/>`;
}

// Biểu tượng trong khung 400x402: vòng tròn hở, bàn tay, cây lớn và ngôi nhà cao bằng nửa cây
function mark(green) {
  const ring = `<path d="M106 330C62 292 55 232 66 176C84 82 164 14 262 12C318 12 366 32 400 66C360 42 314 30 262 34C172 40 102 104 88 188C80 240 86 290 106 330Z"/>
<path d="M418 92C442 126 454 166 452 214C446 318 362 394 258 396C214 396 176 384 146 364C180 376 214 380 252 376C350 368 424 300 432 204C436 164 430 126 418 92Z"/>`;
  const hand = `<path d="M98 268C128 250 160 244 196 252C222 260 244 262 276 262L326 264C358 266 360 292 330 296L252 300C240 300 240 308 252 308L338 304C356 296 378 268 398 250C414 236 436 244 424 262C400 298 372 336 340 352C312 366 276 362 244 354C214 348 188 350 160 368C136 344 114 310 98 268Z"/>`;
  // Cây: cao từ y=44 đến y=250 (206)
  const tree = `<g>
<circle cx="226" cy="90" r="46"/><circle cx="184" cy="112" r="38"/><circle cx="268" cy="112" r="38"/>
<circle cx="166" cy="148" r="32"/><circle cx="286" cy="146" r="30"/><circle cx="206" cy="152" r="40"/><circle cx="248" cy="152" r="38"/>
<path d="M214 250C217 222 217 196 214 170H238C235 196 235 222 238 250Z"/>
</g>`;
  const branches = `<path fill="none" stroke="HOLE" stroke-width="6" stroke-linecap="round" d="M226 196V104M226 164L196 134M226 142L256 114"/>`;
  // Nhà: cao 103 (y=147..250), viền trắng để tách khỏi tán cây
  const house = `<path stroke="HOLE" stroke-width="12" paint-order="stroke" d="M282 195L338 147L394 195H380V250H296V195Z"/>
<path fill="HOLE" d="M326 250V218H350V250ZM308 200H324V214H308ZM352 200H368V214H352Z"/>`;
  return `<g fill="${green}">${ring}${tree}${branches}${house}${hand}</g>`;
}

const name = load("roboto-condensed", "800-normal");
const slogan = load("alegreya", "700-italic");

const logo = (green, dark, ink, hole) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 402" width="1600" height="402">
${mark(green).replaceAll("HOLE", hole)}
<g fill="${dark}">${text(name, "VUONCAYTHUDO.VN", 490, 186, 1090, 160)}</g>
<g fill="${ink}">${text(slogan, "Cây Xanh Cho Mọi Không Gian", 494, 298, 1080, 110)}</g>
</svg>`;

const icon = (size) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="54 4 410 400" width="${size}" height="${size}"><rect x="54" y="4" width="410" height="400" fill="#fff"/>${mark("#169a45").replaceAll("HOLE", "#fff")}</svg>`;

(async () => {
  const dir = root + "/public";
  fs.writeFileSync(`${dir}/logo.svg`, logo("#169a45", "#146a33", "#111", "#fff"));
  // Bản trắng cho nền xanh đậm ở footer
  fs.writeFileSync(`${dir}/logo-light.svg`, logo("#fff", "#fff", "#fff", "#2b773b"));
  await sharp(Buffer.from(icon(512))).resize(512, 512, { fit: "contain", background: "#fff" }).png().toFile(`${root}/src/app/icon.png`);
  await sharp(Buffer.from(logo("#fff", "#fff", "#fff", "#2b773b"))).flatten({ background: "#2b773b" }).png().toFile("preview-light.png");
  await sharp(Buffer.from(logo("#169a45", "#146a33", "#111", "#fff"))).flatten({ background: "#fff" }).png().toFile("preview.png");
})();
