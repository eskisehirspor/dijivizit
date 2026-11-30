// Dijivizit Instagram — "Noir" series (posts 30–76).
//
//   node marketing/instagram/noir.mjs <renders-dir> <out-dir> [id,id,...]
//
// Renders come from render/noir.py (noir-*.png, 1080x1350). Writes
// <out>/posts/<id>.png (1080x1350) and <out>/stories/<id>.png (1080x1920).
// Type: Cormorant Garamond for display, Inter Tight for labels (both OFL).
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const [, , RENDERS = "", OUT = "out", ONLY = ""] = process.argv;
const F = (n) => `file://${path.join(HERE, "fonts", n)}`;
const R = (n) => (n.includes("/") ? `file://${path.join(ROOT, n)}` : `file://${path.resolve(RENDERS, n + ".png")}`);
const UI = (n) => `file://${path.join(ROOT, "public/landing/ui", n + ".webp")}`;
const POSTS = JSON.parse(fs.readFileSync(path.join(HERE, "noir", "posts.json"), "utf8"));
const TOTAL = 76;

const MARK = (fg, cut) =>
  `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="2" y="2" width="20" height="20" rx="6" fill="${fg}"/><circle cx="8.6" cy="12" r="1.35" fill="${cut}"/><g fill="none" stroke="${cut}" stroke-width="1.6" stroke-linecap="round"><path d="M12.1 8.3a4.6 4.6 0 0 1 0 7.4"/><path d="M15.4 5.9a8.6 8.6 0 0 1 0 12.2"/></g></svg>`;

const CSS = `
@font-face{font-family:Corm;src:url(${F("cormorant-garamond-latin-ext-500-normal.woff2")}) format("woff2");font-weight:500;unicode-range:U+0100-024F,U+1E00-1EFF,U+20A0-20CF}
@font-face{font-family:Corm;src:url(${F("cormorant-garamond-latin-500-normal.woff2")}) format("woff2");font-weight:500}
@font-face{font-family:Corm;src:url(${F("cormorant-garamond-latin-ext-500-italic.woff2")}) format("woff2");font-weight:500;font-style:italic;unicode-range:U+0100-024F,U+1E00-1EFF}
@font-face{font-family:Corm;src:url(${F("cormorant-garamond-latin-500-italic.woff2")}) format("woff2");font-weight:500;font-style:italic}
@font-face{font-family:Corm;src:url(${F("cormorant-garamond-latin-ext-400-normal.woff2")}) format("woff2");font-weight:400;unicode-range:U+0100-024F,U+1E00-1EFF}
@font-face{font-family:Corm;src:url(${F("cormorant-garamond-latin-400-normal.woff2")}) format("woff2");font-weight:400}
@font-face{font-family:Corm;src:url(${F("cormorant-garamond-latin-ext-400-italic.woff2")}) format("woff2");font-weight:400;font-style:italic;unicode-range:U+0100-024F,U+1E00-1EFF}
@font-face{font-family:Corm;src:url(${F("cormorant-garamond-latin-400-italic.woff2")}) format("woff2");font-weight:400;font-style:italic}
@font-face{font-family:IT;src:url(${F("inter-tight-latin-ext-wght-normal.woff2")}) format("woff2");font-weight:100 900;unicode-range:U+0100-024F,U+1E00-1EFF}
@font-face{font-family:IT;src:url(${F("inter-tight-latin-wght-normal.woff2")}) format("woff2");font-weight:100 900}
:root{--ink:#0b0a09;--paper:#efe9df;--mute:#a59d92;--gold:#c9ab7f;--line:rgba(239,233,223,.16);--m:72px}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;overflow:hidden;background:var(--ink)}
body{color:var(--paper);font-family:IT;-webkit-font-smoothing:antialiased;position:relative}
.frame{position:absolute;left:0;width:1080px;height:1350px;overflow:hidden}
.img{position:absolute;inset:0;background-size:cover;background-position:center}
.grain{position:absolute;inset:0;opacity:.06;mix-blend-mode:overlay;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.shade-t{position:absolute;left:0;right:0;top:0;height:640px;background:linear-gradient(rgba(11,10,9,.92),rgba(11,10,9,.55) 55%,rgba(11,10,9,0))}
.shade-b{position:absolute;left:0;right:0;bottom:0;height:760px;background:linear-gradient(rgba(11,10,9,0),rgba(11,10,9,.7) 40%,rgba(11,10,9,.96))}
.chrome{position:absolute;left:var(--m);right:var(--m);display:flex;align-items:center;justify-content:space-between}
.top{top:0;height:132px;border-bottom:1px solid var(--line)}
.bot{bottom:0;height:120px;border-top:1px solid var(--line)}
.brand{display:flex;align-items:center;gap:14px;font-size:19px;font-weight:600;letter-spacing:.34em;text-transform:uppercase}
.brand i{display:block;width:30px;height:30px}
.lab{font-size:16px;font-weight:500;letter-spacing:.3em;text-transform:uppercase;color:var(--mute)}
.lab b{color:var(--gold);font-weight:500}
.url{font-size:19px;font-weight:500;letter-spacing:.12em;color:var(--paper)}
.h{font-family:Corm;font-weight:500;line-height:.96;letter-spacing:-.012em;color:var(--paper);white-space:nowrap}
.h em{font-style:italic;font-weight:400;color:var(--gold)}
.body{font-size:27px;line-height:1.45;color:var(--mute);max-width:700px;margin-top:30px}
.blk{position:absolute;left:var(--m);right:var(--m)}
.rule{width:64px;height:1px;background:var(--gold);margin-bottom:34px}
.specs{margin-top:40px;border-top:1px solid var(--line)}
.specs div{display:flex;justify-content:space-between;padding:20px 0;border-bottom:1px solid var(--line);font-size:23px}
.specs span{letter-spacing:.24em;text-transform:uppercase;font-size:15px;color:var(--mute);align-self:center}
.glow{position:absolute;inset:0;background:radial-gradient(ellipse 70% 45% at 50% 62%,rgba(201,171,127,.13),rgba(11,10,9,0) 70%)}
.num{position:absolute;font-family:Corm;font-weight:400;line-height:.8;letter-spacing:-.04em;color:transparent;-webkit-text-stroke:1.5px rgba(201,171,127,.75)}
.unit{font-family:Corm;font-style:italic;font-size:64px;color:var(--gold)}
.phone{position:absolute;width:452px;height:978px;border-radius:64px;background:#000;padding:12px;box-shadow:0 0 0 1.5px #3b3631,0 60px 120px rgba(0,0,0,.6)}
.phone div{width:100%;height:100%;border-radius:52px;background-size:cover;background-position:top center}
.notes{list-style:none}
.notes li{display:flex;gap:22px;align-items:baseline;padding:22px 0;border-bottom:1px solid var(--line);font-size:25px;line-height:1.3}
.notes li:first-child{border-top:1px solid var(--line)}
.notes b{font-family:Corm;font-style:italic;font-weight:400;font-size:34px;color:var(--gold);min-width:44px}
.list{display:grid;grid-template-columns:1fr 1fr;column-gap:48px}
.list div{display:flex;justify-content:space-between;padding:17px 0;border-bottom:1px solid var(--line);font-size:23px}
.list span{color:var(--mute)}
`;

const no = (p) => `N° ${String(p.n).padStart(2, "0")} <b>/</b> ${TOTAL}`;
const top = (p) => `<div class="chrome top"><div class="brand"><i>${MARK("#efe9df", "#0b0a09")}</i>Dijivizit</div><div class="lab">${p.eyebrow}</div></div>`;
const bot = (p) => `<div class="chrome bot"><div class="url">dijivizit.com</div><div class="lab">${p.spec ? p.spec + " &nbsp;·&nbsp; " : ""}${no(p)}</div></div>`;
const H = (p, size) => `<div class="h" data-fit="936" style="font-size:${size}px">${p.title}</div>`;

const LAYOUT = {
  cover(p) {
    const bottom = p.pos === "bottom";
    if (p.pos === "left")
      return `<div class="img" style="background-image:url('${R(p.image)}')"></div>
      <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(11,10,9,.9),rgba(11,10,9,.5) 45%,rgba(11,10,9,0) 70%)"></div><div class="shade-b" style="height:300px"></div>
      <div class="blk" style="top:196px;right:500px">${H(p, 110).replace('data-fit="936"', 'data-fit="520"')}<div class="body" style="font-size:25px">${p.body}</div></div>`;
    return `<div class="img" style="background-image:url('${R(p.image)}');${bottom ? "" : "top:-64px;bottom:64px"}"></div>
      ${bottom ? '<div class="shade-b"></div><div class="shade-t" style="height:300px"></div>' : '<div class="shade-t"></div><div class="shade-b" style="height:300px"></div>'}
      <div class="blk" style="${bottom ? "bottom:170px" : "top:196px"}">${H(p, 132)}<div class="body">${p.body}</div></div>`;
  },
  detail(p) {
    const rows = p.specs.map(([k, v]) => `<div><span>${k}</span>${v}</div>`).join("");
    return `<div class="img" style="background-image:url('${R(p.image)}')"></div>
      <div class="shade-b" style="height:900px"></div><div class="shade-t" style="height:300px"></div>
      <div class="blk" style="bottom:168px"><div class="rule"></div>${H(p, 118)}<div class="specs">${rows}</div></div>`;
  },
  statement(p) {
    return `<div class="glow" style="background:radial-gradient(ellipse 80% 50% at 20% 40%,rgba(201,171,127,.10),rgba(11,10,9,0) 70%)"></div>
      <div class="blk" style="top:300px"><div class="rule"></div>${H(p, 168)}<div class="body" style="font-size:30px;margin-top:46px;max-width:760px">${p.body}</div></div>`;
  },
  numeral(p) {
    return `<div class="img" style="background-image:url('${R(p.image)}');opacity:.55"></div><div class="shade-t" style="height:900px"></div>
      <div class="num" style="font-size:${p.num.length > 1 ? 560 : 640}px;left:52px;top:170px">${p.num}</div>
      <div class="blk" style="top:560px;left:${p.num.length > 1 ? 640 : 380}px"><div class="unit">${p.unit}</div></div>
      <div class="blk" style="bottom:170px">${H(p, 112)}<div class="body">${p.body}</div></div>`;
  },
  screen(p) {
    const notes = p.notes.map((t, i) => `<li><b>0${i + 1}</b>${t}</li>`).join("");
    return `<div class="glow" style="background:radial-gradient(ellipse 55% 45% at 78% 55%,rgba(201,171,127,.16),rgba(11,10,9,0) 70%)"></div>
      <div class="phone" style="left:580px;top:220px"><div style="background-image:url('${UI(p.image)}')"></div></div>
      <div class="blk" style="top:200px;right:540px">${H(p, 104).replace('data-fit="936"', 'data-fit="470"')}<div class="body" style="font-size:24px">${p.body}</div></div>
      <div class="blk" style="bottom:170px;right:560px"><ul class="notes">${notes}</ul></div>`;
  },
  photo(p) {
    return `<div class="img" style="background-image:url('${R(p.image)}');filter:grayscale(.35) brightness(.62) contrast(1.15) sepia(.18)"></div>
      <div class="shade-b"></div><div class="shade-t" style="height:300px"></div>
      <div class="blk" style="bottom:170px">${H(p, 132)}<div class="body">${p.body}</div></div>`;
  },
  index(p) {
    const items = [["Siyah metal", "2.799"], ["Koyu ahşap", "1.399"], ["Gümüş metal", "2.799"], ["Açık ahşap", "1.399"], ["Gold metal", "2.799"], ["Mat siyah PVC", "1.600"]];
    const rows = items.map(([k, v]) => `<div>${k}<span>${v} TL</span></div>`).join("");
    return `<div class="img" style="background-image:url('${R(p.image)}');background-position:center 30%"></div>
      <div class="shade-b" style="height:820px"></div><div class="shade-t" style="height:520px"></div>
      <div class="blk" style="top:196px">${H(p, 120)}</div>
      <div class="blk" style="bottom:160px"><div class="lab" style="margin-bottom:18px">KDV dahil · Ücretsiz kargo</div><div class="list">${rows}</div></div>`;
  },
};

function page(p, story) {
  const h = story ? 1920 : 1350;
  const off = story ? 285 : 0;
  // Stories: the post sits in the middle band; its top and bottom chrome move
  // to the story's safe edges and the image fades into ink above and below.
  const inner = LAYOUT[p.layout](p);
  const fade = story
    ? `<div style="position:absolute;left:0;right:0;top:${off - 2}px;height:220px;background:linear-gradient(var(--ink),rgba(11,10,9,0))"></div><div style="position:absolute;left:0;right:0;top:${off + 1350 - 218}px;height:220px;background:linear-gradient(rgba(11,10,9,0),var(--ink))"></div>`
    : "";
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS} html,body{height:${h}px}</style></head><body>
    <div class="frame" style="top:${off}px">${inner}</div>${fade}
    <div class="frame" style="top:0;height:${h}px;pointer-events:none">${top(p)}${bot(p)}</div>
    <div class="grain"></div></body></html>`;
}

const FIT = () => {
  for (const el of document.querySelectorAll("[data-fit]")) {
    const max = +el.dataset.fit;
    let s = parseFloat(el.style.fontSize);
    while (el.scrollWidth > max && s > 40) el.style.fontSize = (s -= 2) + "px";
  }
};

const b = await chromium.launch();
const pg = await b.newPage({ deviceScaleFactor: 1 });
const only = ONLY ? new Set(ONLY.split(",")) : null;
for (const dir of ["posts", "stories"]) fs.mkdirSync(path.join(OUT, dir), { recursive: true });
for (const p of POSTS) {
  if (only && !only.has(p.id)) continue;
  for (const story of [false, true]) {
    await pg.setViewportSize({ width: 1080, height: story ? 1920 : 1350 });
    const tmp = path.resolve(OUT, ".page.html");
    fs.writeFileSync(tmp, page(p, story));
    await pg.goto("file://" + tmp, { waitUntil: "load" });
    await pg.evaluate(() => document.fonts.ready);
    await pg.evaluate(FIT);
    await pg.screenshot({ path: path.join(OUT, story ? "stories" : "posts", p.id + ".png") });
  }
  console.log("built", p.id);
}
fs.rmSync(path.resolve(OUT, ".page.html"), { force: true });
await b.close();
