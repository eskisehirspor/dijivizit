// Dijivizit Instagram — "Pro" series (posts 30–76): bold product-hero posts.
//
//   node marketing/instagram/pro.mjs <renders-dir> <out-dir> [id,id,...]
//
// <renders-dir> holds render/noir.py output: cut-*.png (CUTOUT=1, transparent)
// and noir-*.png (full-bleed). Reads marketing/instagram/pro/posts.json.
// Writes <out>/posts/<id>.png (1080x1350) and <out>/stories/<id>.png (1080x1920).
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const [, , RENDERS = "", OUT = "out", ONLY = ""] = process.argv;
const F = (n) => `file://${path.join(HERE, "fonts", n)}`;
const IMG = (n) => (n.includes("/") ? `file://${path.join(ROOT, n)}` : `file://${path.resolve(RENDERS, n + ".png")}`);
const UI = (n) => `file://${path.join(ROOT, "public/landing/ui", n + ".webp")}`;
const POSTS = JSON.parse(fs.readFileSync(path.join(HERE, "pro", "posts.json"), "utf8"));
const TOTAL = 76;

// Bounding boxes of the products in the cutout renders (alpha > 0.5).
const BBOX = JSON.parse(
  execFileSync("python3", ["-c", `
import glob, json, os, sys
from PIL import Image
out = {}
for f in glob.glob(os.path.join(sys.argv[1], "cut-*.png")):
    a = Image.open(f).getchannel("A").point(lambda v: 255 if v > 128 else 0)
    out[os.path.basename(f)[:-4]] = a.getbbox()
print(json.dumps(out))`, RENDERS]).toString(),
);

// Finish palettes: glow colour, deep ground, accent for type.
const PAL = {
  gold: { glow: "#d39a3c", deep: "#140d05", a1: "#f6dea4", a2: "#c8913b" },
  silver: { glow: "#8fa6c0", deep: "#070a0f", a1: "#f2f5f8", a2: "#9fb0c2" },
  black: { glow: "#b8894a", deep: "#0a0908", a1: "#f0d9a8", a2: "#b88a4a" },
  wood: { glow: "#c46c2c", deep: "#130904", a1: "#f3cf9f", a2: "#c47a3c" },
  "wood-light": { glow: "#d49a55", deep: "#130c06", a1: "#f6e0b8", a2: "#d2a066" },
  "pvc-black": { glow: "#6d7fa3", deep: "#08090d", a1: "#e6ecf7", a2: "#8e9cbb" },
};

const ICON = {
  nfc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="6" cy="12" r="1.6" fill="currentColor"/><path d="M10 8.5a5 5 0 0 1 0 7"/><path d="M13.5 5.5a9.5 9.5 0 0 1 0 13"/><path d="M17 3a13 13 0 0 1 0 18"/></svg>`,
  qr: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3h-3zM20 14v1M14 20h1M18 18h3v3"/></svg>`,
  app: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M4 4l16 16"/></svg>`,
  truck: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 6h11v10H2zM13 9h4.5l3.5 3.5V16h-8z"/><circle cx="6" cy="17.5" r="1.8" fill="#000"/><circle cx="17" cy="17.5" r="1.8" fill="#000"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c3 3 3 16 0 19M12 2.5c-3 3-3 16 0 19"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>`,
  ig: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  card: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M6 14.5h5"/></svg>`,
};
const MARK = (fg, cut) =>
  `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="2" y="2" width="20" height="20" rx="6" fill="${fg}"/><circle cx="8.6" cy="12" r="1.35" fill="${cut}"/><g fill="none" stroke="${cut}" stroke-width="1.6" stroke-linecap="round"><path d="M12.1 8.3a4.6 4.6 0 0 1 0 7.4"/><path d="M15.4 5.9a8.6 8.6 0 0 1 0 12.2"/></g></svg>`;

const CSS = `
@font-face{font-family:G;src:url(${F("Geist-Variable.woff2")}) format("woff2");font-weight:100 900}
@font-face{font-family:GM;src:url(${F("GeistMono-Variable.woff2")}) format("woff2");font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;overflow:hidden}
body{font-family:G;color:#fff;-webkit-font-smoothing:antialiased;position:relative;background:var(--deep)}
.frame{position:absolute;left:0;width:1080px;height:1350px;overflow:hidden}
.L{position:absolute}
.bg{inset:0;background:
  radial-gradient(ellipse 62% 42% at 50% var(--gy,60%),color-mix(in srgb,var(--glow) 70%,transparent),transparent 70%),
  radial-gradient(ellipse 120% 70% at 50% 110%,color-mix(in srgb,var(--glow) 28%,transparent),transparent 70%),
  linear-gradient(180deg,#000 0%,var(--deep) 45%,#000 100%)}
.beam{width:240px;height:2000px;top:-300px;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--a1) 9%,transparent),transparent);filter:blur(24px);transform-origin:top center}
.vig{inset:0;background:radial-gradient(ellipse 85% 75% at 50% 50%,transparent 55%,rgba(0,0,0,.55))}
.dots{display:none;inset:0;background-image:radial-gradient(rgba(255,255,255,.10) 1.2px,transparent 1.3px);background-size:28px 28px;-webkit-mask-image:radial-gradient(ellipse 70% 55% at 50% 55%,#000,transparent 75%)}
.ghost{left:0;right:0;text-align:center;font-weight:900;letter-spacing:-.05em;line-height:.8;white-space:nowrap;color:transparent;
  background:linear-gradient(180deg,color-mix(in srgb,var(--a1) 30%,transparent),color-mix(in srgb,var(--a2) 3%,transparent) 78%);-webkit-background-clip:text;background-clip:text}
.ghost.o{background:none;-webkit-text-stroke:2px color-mix(in srgb,var(--a1) 28%,transparent)}
.prod{filter:drop-shadow(0 40px 60px rgba(0,0,0,.75)) drop-shadow(0 0 80px color-mix(in srgb,var(--glow) 35%,transparent))}
.refl{transform:scaleY(-1);opacity:.22;-webkit-mask-image:linear-gradient(to top,#000 0%,transparent 28%)}
.floor{left:140px;right:140px;height:90px;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.85),transparent)}
.top{left:64px;right:64px;top:54px;display:flex;align-items:center;justify-content:space-between}
.brand{display:flex;align-items:center;gap:14px;font-size:34px;font-weight:700;letter-spacing:-.02em}
.brand i{width:44px;height:44px;display:block}
.pill{display:flex;align-items:center;gap:10px;padding:12px 22px;border-radius:99px;border:1.5px solid rgba(255,255,255,.22);background:rgba(255,255,255,.05);backdrop-filter:blur(8px);font-size:19px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
.pill svg{width:22px;height:22px;color:var(--a1)}
.eb{display:flex;align-items:center;gap:16px;font-size:22px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:var(--a1)}
.eb:before{content:"";width:44px;height:3px;border-radius:2px;background:linear-gradient(90deg,var(--a1),var(--a2))}
.h{display:inline-block;font-weight:800;text-transform:uppercase;letter-spacing:-.032em;line-height:.92;white-space:nowrap}
.h .l1{display:block;color:#fff}
.h .l2{display:block;background:linear-gradient(180deg,var(--a1) 15%,var(--a2) 95%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 30px color-mix(in srgb,var(--glow) 45%,transparent))}
.sub{font-size:29px;line-height:1.38;color:rgba(255,255,255,.74);font-weight:400}
.badge{padding:20px 26px 18px;border-radius:22px;display:flex;flex-direction:column;gap:6px;background:linear-gradient(160deg,rgba(20,18,16,.82),rgba(8,8,8,.72));border:1px solid color-mix(in srgb,var(--a1) 40%,transparent);backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.5)}
.badge small{font-size:15px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.6)}
.badge b{font-size:52px;font-weight:800;letter-spacing:-.035em;line-height:1;background:linear-gradient(180deg,var(--a1),var(--a2));-webkit-background-clip:text;background-clip:text;color:transparent}
.chips{left:64px;right:64px;display:flex;gap:10px;justify-content:center}
.chip{display:flex;align-items:center;gap:10px;padding:12px 20px;border-radius:99px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(10px);font-size:20px;font-weight:500;color:rgba(255,255,255,.88)}
.chip svg{width:22px;height:22px;color:var(--a1)}
.foot{left:64px;right:64px;bottom:0;height:96px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid rgba(255,255,255,.14)}
.foot div{display:flex;align-items:center;gap:10px;font-size:21px;font-weight:500;letter-spacing:.02em;color:rgba(255,255,255,.82)}
.foot svg{width:22px;height:22px;color:var(--a1)}
.cta{display:inline-flex;align-items:center;gap:14px;padding:20px 34px;border-radius:99px;background:linear-gradient(180deg,var(--a1),var(--a2));color:#120c05;font-size:26px;font-weight:800;letter-spacing:.02em;box-shadow:0 14px 40px color-mix(in srgb,var(--glow) 45%,transparent)}
.num{font-weight:900;letter-spacing:-.07em;line-height:.78;background:linear-gradient(180deg,#fff 10%,var(--a1) 45%,var(--a2) 95%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 18px 50px color-mix(in srgb,var(--glow) 55%,transparent))}
.phone{width:440px;height:952px;border-radius:66px;padding:13px;background:linear-gradient(145deg,#4a4a4f,#111 40%,#2b2b2f);box-shadow:0 50px 120px rgba(0,0,0,.8),0 0 120px color-mix(in srgb,var(--glow) 40%,transparent),inset 0 0 0 2px rgba(255,255,255,.12)}
.phone div{width:100%;height:100%;border-radius:54px;background-size:cover;background-position:top center}
.feat{display:flex;flex-direction:column;gap:18px}
.feat div{display:flex;align-items:center;gap:18px;font-size:27px;font-weight:600;line-height:1.2}
.feat i{flex:none;width:58px;height:58px;border-radius:16px;display:grid;place-items:center;background:linear-gradient(180deg,var(--a1),var(--a2));color:#120c05}
.feat i svg{width:30px;height:30px}
.feat span{color:var(--a1);font-family:GM;font-size:20px;font-weight:600}
.grid6{left:64px;right:64px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px}
.grid6 div{padding:18px 20px;border-radius:18px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}
.grid6 b{display:block;font-size:22px;font-weight:700}
.grid6 span{display:block;margin-top:6px;font-size:30px;font-weight:850;letter-spacing:-.02em;color:var(--a1)}
.shade{left:0;right:0;bottom:0;height:820px;background:linear-gradient(transparent,rgba(0,0,0,.75) 45%,#000)}
.shadeT{left:0;right:0;top:0;height:420px;background:linear-gradient(#000,transparent)}
.grain{position:absolute;inset:0;opacity:.05;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
`;

const head = (t) => {
  const [a, b = ""] = t.split("<br>");
  return `<span class="l1">${a.replace(/<\/?em>/g, "")}</span>${b ? `<span class="l2">${b.replace(/<\/?em>/g, "")}</span>` : ""}`;
};
const H = (p, size, fit = 952, align = "left") => `<div class="h" data-fit="${fit}" style="font-size:${size}px;text-align:${align}">${head(p.title)}</div>`;
const topbar = (p) => `<div class="L top"><div class="brand"><i>${MARK("#fff", "#000")}</i>Dijivizit</div><div class="pill">${ICON.nfc}NFC Kartvizit</div></div>`;
const foot = () => `<div class="L foot"><div>${ICON.globe}dijivizit.com</div><div>${ICON.phone}0540 626 19 65</div><div>${ICON.ig}@dijivizit</div></div>`;
const chips = (list, y) =>
  `<div class="L chips" style="top:${y}px">${list.map(([i, t]) => `<div class="chip">${ICON[i]}${t}</div>`).join("")}</div>`;
const DEFAULT_CHIPS = [["nfc", "NFC + QR"], ["app", "Uygulama yok"], ["truck", "72 saatte kargo"]];

// Place a cutout so its product box is `w` px wide, centred on (cx, cy).
function product(p, img, { w = 860, h = 0, cx = 540, cy = 860, refl = true, rot = 0, maxBottom = 9999 } = {}) {
  const bb = BBOX[img];
  if (!bb) throw new Error("no cutout " + img);
  const s = h ? h / (bb[3] - bb[1]) : w / (bb[2] - bb[0]);
  if (h) w = (bb[2] - bb[0]) * s;
  const W = 1080 * s, Hh = 1350 * s;
  const left = cx - ((bb[0] + bb[2]) / 2) * s;
  let top = cy - ((bb[1] + bb[3]) / 2) * s;
  if (top + bb[3] * s > maxBottom) top = maxBottom - bb[3] * s;
  const bottom = top + bb[3] * s;
  const src = IMG(img);
  return `
  <div class="L floor" style="top:${bottom - 50}px;left:${cx - w * 0.42}px;right:auto;width:${w * 0.84}px"></div>
  ${refl ? `<img class="L refl" src="${src}" style="left:${left}px;top:${2 * bottom - top - Hh}px;width:${W}px;height:${Hh}px">` : ""}
  <img class="L prod" src="${src}" style="left:${left}px;top:${top}px;width:${W}px;height:${Hh}px;transform:rotate(${rot}deg)">`;
}

const beams = `<div class="L beam" style="left:120px;transform:rotate(24deg)"></div><div class="L beam" style="left:700px;transform:rotate(-22deg);opacity:.7"></div>`;

const LAYOUT = {
  hero(p) {
    const ghostSize = p.ghost.length <= 2 ? 560 : p.ghost.length <= 4 ? 400 : p.ghost.length <= 6 ? 300 : 230;
    const isFloat = /float|tap|fan|stack|duo/.test(p.image);
    return `<div class="L bg"></div>${beams}<div class="L dots"></div>
      <div class="L ghost" style="top:${640 - ghostSize * 0.5}px;font-size:${ghostSize}px">${p.ghost}</div>
      <div class="L" style="left:64px;top:170px"><div class="eb">${p.eyebrow}</div></div>
      <div class="L" style="left:64px;top:226px">${H(p, 118)}</div>
      ${product(p, p.image, { w: p.w || 800, cy: p.cy || 830, refl: !isFloat, rot: p.rot || 0, maxBottom: 1100 })}
      ${p.price ? `<div class="L badge" style="right:60px;top:${p.by || 560}px"><small>Fiyat</small><b>${p.price} TL</b><small>KDV dahil</small></div>` : ""}
      ${chips(p.chips || DEFAULT_CHIPS, 1150)}${foot()}`;
  },
  side(p) {
    // Tap shots: phone + card on the right, copy and features on the left.
    return `<div class="L bg" style="--gy:58%"></div>${beams}<div class="L dots"></div>
      ${product(p, p.image, { h: p.h || 900, cx: 800, cy: 700, refl: false })}
      <div class="L" style="left:64px;top:170px"><div class="eb">${p.eyebrow}</div></div>
      <div class="L" style="left:64px;top:226px">${H(p, 104, 600)}</div>
      <div class="L sub" style="left:64px;top:${p.subY || 470}px;width:470px">${p.body}</div>
      <div class="L feat" style="left:64px;top:${(p.subY || 470) + 200}px;width:500px">${(p.feats || []).map(([i, t]) => `<div><i>${ICON[i]}</i>${t}</div>`).join("")}</div>
      ${foot()}`;
  },
  detail(p) {
    // Macro renders: zoom in so the logo sits in the lower half; back and edge
    // renders: push down so the card clears the headline.
    const m = /macro/.test(p.image), y = m ? -627 : /edge/.test(p.image) ? 200 : 170;
    const sc = m ? 1.45 : 1;
    return `<div class="L" style="left:${540 - 540 * sc}px;top:${y}px;width:${1080 * sc}px;height:${1350 * sc}px;background:url('${IMG(p.image)}') center/cover"></div>
      <div class="L" style="left:0;right:0;top:0;height:${m ? 720 : 600}px;background:linear-gradient(#000 ${m ? 48 : 38}%,transparent)"></div>
      <div class="L" style="left:0;right:0;bottom:0;height:360px;background:linear-gradient(transparent,#000 70%)"></div>
      <div class="L" style="left:64px;top:170px"><div class="eb">${p.eyebrow}</div></div>
      <div class="L" style="left:64px;top:226px">${H(p, 118)}</div>
      ${chips(p.chips, 1150)}${foot()}`;
  },
  number(p) {
    return `<div class="L bg" style="--gy:36%"></div>${beams}<div class="L dots"></div>
      <div class="L num" style="left:0;right:0;text-align:center;top:190px;font-size:${p.num.length > 1 ? 520 : 600}px">${p.num}</div>
      <div class="L" style="left:0;right:0;top:600px;text-align:center"><span class="cta" style="font-size:34px;padding:16px 40px">${p.unit}</span></div>
      <div class="L" style="left:0;right:0;top:760px;text-align:center">${H(p, 104, 952, "center")}</div>
      <div class="L sub" style="left:120px;right:120px;top:${p.title.includes("<br>") ? 975 : 900}px;text-align:center">${p.body}</div>
      ${chips(p.chips || DEFAULT_CHIPS, 1110)}${foot()}`;
  },
  screen(p) {
    return `<div class="L bg" style="--gy:52%"></div>${beams}<div class="L dots"></div>
      <div class="L phone" style="left:628px;top:200px;transform:rotate(4deg) scale(.94);transform-origin:top left"><div style="background-image:url('${UI(p.image)}')"></div></div>
      <div class="L" style="left:64px;top:170px"><div class="eb">${p.eyebrow}</div></div>
      <div class="L" style="left:64px;top:226px">${H(p, 100, 520)}</div>
      <div class="L sub" style="left:64px;top:470px;width:520px;font-size:27px">${p.body}</div>
      <div class="L feat" style="left:64px;top:690px;width:500px">${p.feats.map(([i, t], k) => `<div><i>${ICON[i]}</i><div><span>0${k + 1}</span><br>${t}</div></div>`).join("")}</div>
      ${foot()}`;
  },
  statement(p) {
    return `<div class="L bg" style="--gy:78%"></div>${beams}<div class="L dots"></div>
      <div class="L ghost" style="top:${p.ghost.length <= 3 ? 600 : 700}px;font-size:${p.ghost.length <= 3 ? 420 : 300}px">${p.ghost}</div>
      <div class="L" style="left:64px;top:200px"><div class="eb">${p.eyebrow}</div></div>
      <div class="L" style="left:64px;top:262px">${H(p, 112)}</div>
      <div class="L sub" style="left:64px;top:${p.subY || 520}px;width:860px">${p.body}</div>
      ${product(p, p.image, { w: p.w || 620, cx: p.cx || 540, cy: p.cy || 900, refl: false, rot: p.rot || 0 })}
      <div class="L" style="left:0;right:0;top:1112px;text-align:center"><span class="cta">dijivizit.com'da sipariş ver →</span></div>${foot()}`;
  },
  index(p) {
    const items = [["Siyah metal", "2.799"], ["Gümüş metal", "2.799"], ["Gold metal", "2.799"], ["Koyu ahşap", "1.399"], ["Açık ahşap", "1.399"], ["Mat siyah PVC", "1.600"]];
    return `<div class="L bg" style="--gy:48%"></div>${beams}<div class="L dots"></div>
      <div class="L ghost" style="top:430px;font-size:520px">06</div>
      <div class="L" style="left:64px;top:170px"><div class="eb">${p.eyebrow}</div></div>
      <div class="L" style="left:64px;top:226px">${H(p, 112)}</div>
      ${product(p, p.image, { w: p.w || 700, cy: 700, refl: false })}
      <div class="L grid6" style="top:930px">${items.map(([k, v]) => `<div><b>${k}</b><span>${v} TL</span></div>`).join("")}</div>
      ${foot()}`;
  },
  photo(p) {
    return `<div class="L" style="inset:0;background:url('${IMG(p.image)}') center/cover;filter:brightness(.7) contrast(1.15) saturate(.85)"></div><div class="L shadeT"></div><div class="L shade"></div>
      <div class="L" style="left:64px;bottom:250px;display:flex;flex-direction:column;gap:22px"><div class="eb">${p.eyebrow}</div>${H(p, 120)}</div>
      ${p.price ? `<div class="L badge" style="right:60px;top:180px"><small>Fiyat</small><b>${p.price} TL</b><small>KDV dahil</small></div>` : ""}
      ${chips(p.chips || DEFAULT_CHIPS, 1132)}${foot()}`;
  },
};

function page(p, story) {
  const pal = PAL[p.finish || "black"];
  const vars = `--glow:${pal.glow};--deep:${pal.deep};--a1:${pal.a1};--a2:${pal.a2}`;
  const h = story ? 1920 : 1350;
  const off = story ? 285 : 0;
  const body = LAYOUT[p.layout](p);
  // Stories: same composition in the middle band; the band's edges fade into the ground.
  // Stories: the post sits in the middle band on black; the vignette and the
  // dark ground make its edges melt into the band.
  const fade = "";
  return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>${CSS} html,body{height:${h}px}</style></head>
  <body style="${vars};background:#000"><div class="frame" style="top:${off}px">${body}<div class="L vig"></div>${topbar(p)}</div>${fade}<div class="grain"></div></body></html>`;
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
const tmp = path.resolve(OUT, ".page.html");
for (const p of POSTS) {
  if (only && !only.has(p.id)) continue;
  for (const story of [false, true]) {
    await pg.setViewportSize({ width: 1080, height: story ? 1920 : 1350 });
    fs.writeFileSync(tmp, page(p, story));
    await pg.goto("file://" + tmp, { waitUntil: "load" });
    await pg.evaluate(() => document.fonts.ready);
    await pg.evaluate(FIT);
    await pg.screenshot({ path: path.join(OUT, story ? "stories" : "posts", p.id + ".png") });
  }
  console.log("built", p.id);
}
fs.rmSync(tmp, { force: true });
await b.close();
