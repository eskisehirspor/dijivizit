import { describe, expect, it } from "vitest";

import { buildQrSvg, contrastRatio, isScannable } from "@/lib/qr/branded";

describe("branded QR", () => {
  it("rejects light or inverted colours", () => {
    expect(isScannable("#0a0a0a", "#ffffff")).toBe(true);
    expect(isScannable("#ffe066", "#ffffff")).toBe(false);
    expect(isScannable("#ffffff", "#0a0a0a")).toBe(false);
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 0);
  });

  it("falls back to black for a bad colour and escapes the logo", () => {
    const svg = buildQrSvg({
      url: "https://dijivizit.com/p/abc",
      color: 'red;"><script>',
      background: "#ffffff",
      style: "dots",
      logo: 'data:image/png;base64,AAA"onload="x',
      size: 200,
    });
    expect(svg).toContain('fill="#0a0a0a"');
    expect(svg).not.toContain("<script>");
    expect(svg).toContain("&quot;onload=&quot;x");
    expect(svg).toContain("<circle");
  });
});
