import QRCode from "qrcode";

export type QrStyle = "square" | "dots";

export type BrandedQrOptions = {
  url: string;
  /** Module colour, #rrggbb. */
  color: string;
  /** Background colour, #rrggbb. */
  background: string;
  style: QrStyle;
  /** Image data URL drawn in the centre on a padded tile; needs error correction H. */
  logo?: string | null;
  /** Output size in px (the SVG is square). */
  size: number;
};

const MARGIN = 2;
/** Logo tile as a share of the code width; H error correction recovers up to ~30%. */
export const LOGO_SHARE = 0.22;

const HEX = /^#[0-9a-f]{6}$/i;

export function isHexColor(value: string): boolean {
  return HEX.test(value);
}

/** Relative luminance (WCAG) of a #rrggbb colour. */
export function luminance(hex: string): number {
  const channel = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

export function contrastRatio(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Phone cameras read reliably from about 4:1 with dark modules on a light background. */
export function isScannable(color: string, background: string): boolean {
  return contrastRatio(color, background) >= 4 && luminance(color) < luminance(background);
}

const escapeAttr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/** Is (r, c) inside one of the three 7×7 finder patterns? */
function inFinder(r: number, c: number, n: number) {
  return (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
}

function roundedRect(x: number, y: number, size: number, r: number): string {
  if (!r) return `M${x} ${y}h${size}v${size}h${-size}Z`;
  const s = size - 2 * r;
  return (
    `M${x + r} ${y}h${s}a${r} ${r} 0 0 1 ${r} ${r}v${s}a${r} ${r} 0 0 1 ${-r} ${r}` +
    `h${-s}a${r} ${r} 0 0 1 ${-r} ${-r}v${-s}a${r} ${r} 0 0 1 ${r} ${-r}Z`
  );
}

/** A standalone SVG of the QR code with colours, module style and an optional centre logo. */
export function buildQrSvg(opts: BrandedQrOptions): string {
  const color = isHexColor(opts.color) ? opts.color : "#0a0a0a";
  const background = isHexColor(opts.background) ? opts.background : "#ffffff";
  const qr = QRCode.create(opts.url, { errorCorrectionLevel: "H" });
  const n = qr.modules.size;
  const total = n + MARGIN * 2;
  const logoModules = opts.logo ? Math.ceil(n * LOGO_SHARE) | 1 : 0;
  const logoStart = (n - logoModules) / 2;

  const parts: string[] = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!qr.modules.get(r, c)) continue;
      if (
        logoModules &&
        r >= logoStart - 1 &&
        r < logoStart + logoModules + 1 &&
        c >= logoStart - 1 &&
        c < logoStart + logoModules + 1
      )
        continue;
      // Finder patterns are drawn whole below, so they have no seams.
      if (inFinder(r, c, n)) continue;
      const x = c + MARGIN;
      const y = r + MARGIN;
      if (opts.style === "dots") {
        parts.push(`<circle cx="${x + 0.5}" cy="${y + 0.5}" r="0.42"/>`);
      } else {
        parts.push(`<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`);
      }
    }
  }

  const round = opts.style === "dots";
  const finders: [number, number][] = [
    [0, 0],
    [0, n - 7],
    [n - 7, 0],
  ];
  for (const [fr, fc] of finders) {
    const x = fc + MARGIN;
    const y = fr + MARGIN;
    const [o, m, i] = round ? [1, 0.6, 0.5] : [0, 0, 0];
    parts.push(
      `<path fill-rule="evenodd" d="${roundedRect(x, y, 7, o)}${roundedRect(x + 1, y + 1, 5, m)}"/>`,
      `<rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx="${i}"/>`,
    );
  }

  let logo = "";
  if (opts.logo && logoModules) {
    const at = logoStart + MARGIN;
    logo =
      `<rect x="${at - 0.5}" y="${at - 0.5}" width="${logoModules + 1}" height="${logoModules + 1}" rx="1.2" fill="${background}"/>` +
      `<image href="${escapeAttr(opts.logo)}" x="${at}" y="${at}" width="${logoModules}" height="${logoModules}" preserveAspectRatio="xMidYMid meet"/>`;
  }

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${opts.size}" height="${opts.size}" shape-rendering="${opts.style === "dots" ? "geometricPrecision" : "crispEdges"}">` +
    `<rect width="${total}" height="${total}" fill="${background}"/>` +
    `<g fill="${color}">${parts.join("")}</g>` +
    logo +
    `</svg>`
  );
}
