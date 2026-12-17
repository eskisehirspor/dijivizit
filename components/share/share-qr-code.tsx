"use client";

import { useTranslations } from "next-intl";
import { useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { buildQrSvg, isHexColor, isScannable, type QrStyle } from "@/lib/qr/branded";

const QR_PREVIEW_SIZE = 220;
const QR_EXPORT_SIZE = 1024;
/** Logos are read in the browser only and never uploaded; keep them small. */
const MAX_LOGO_BYTES = 2 * 1024 * 1024;

const PRESETS = ["#0a0a0a", "#1d3557", "#0b5d3b", "#7a1f2b", "#5b2a86", "#8a5a00"] as const;

function triggerDownload(filename: string, href: string) {
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.download = filename;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

function svgToPng(svg: string, size: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("no canvas"));
      ctx.drawImage(img, 0, 0, size, size);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = () => reject(new Error("render failed"));
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  });
}

export function ShareQrCode({ url }: { url: string }) {
  const t = useTranslations("dashboard.share.qr");
  const [color, setColor] = useState<string>(PRESETS[0]);
  const [style, setStyle] = useState<QrStyle>("square");
  const [logo, setLogo] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const safeColor = isHexColor(color) ? color : PRESETS[0];
  const scannable = isScannable(safeColor, "#ffffff");

  const preview = useMemo(
    () =>
      buildQrSvg({
        url,
        color: safeColor,
        background: "#ffffff",
        style,
        logo,
        size: QR_PREVIEW_SIZE,
      }),
    [url, safeColor, style, logo],
  );

  function exportSvg() {
    return buildQrSvg({
      url,
      color: safeColor,
      background: "#ffffff",
      style,
      logo,
      size: QR_EXPORT_SIZE,
    });
  }

  async function downloadPng() {
    try {
      triggerDownload("dijivizit-qr.png", await svgToPng(exportSvg(), QR_EXPORT_SIZE));
    } catch {
      toast.error(t("errors.failed"));
    }
  }

  function downloadSvg() {
    try {
      const blob = new Blob([exportSvg()], { type: "image/svg+xml;charset=utf-8" });
      const objectUrl = URL.createObjectURL(blob);
      triggerDownload("dijivizit-qr.svg", objectUrl);
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1_000);
    } catch {
      toast.error(t("errors.failed"));
    }
  }

  function onLogo(file: File | undefined) {
    if (!file) return;
    if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(file.type) || file.size > MAX_LOGO_BYTES) {
      toast.error(t("errors.logo"));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setLogo(typeof reader.result === "string" ? reader.result : null);
    reader.onerror = () => toast.error(t("errors.logo"));
    reader.readAsDataURL(file);
  }

  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
      <div
        role="img"
        aria-label={t("previewLabel")}
        className="flex size-[220px] shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border/60 bg-white"
        // Generated locally from the profile URL and the user's own colour/logo choices.
        dangerouslySetInnerHTML={{ __html: preview }}
      />

      <div className="flex flex-col gap-5">
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-xs font-medium text-muted-foreground">{t("color")}</legend>
          <div className="flex flex-wrap items-center gap-2">
            {PRESETS.map((c) => (
              <button
                key={c}
                type="button"
                aria-label={c}
                aria-pressed={safeColor === c}
                onClick={() => setColor(c)}
                className="size-7 rounded-full ring-offset-2 ring-offset-background transition-transform active:scale-95 aria-pressed:ring-2 aria-pressed:ring-foreground"
                style={{ background: c }}
              />
            ))}
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <input
                type="color"
                value={safeColor}
                onChange={(e) => setColor(e.target.value)}
                className="size-7 cursor-pointer rounded-full border border-border bg-transparent p-0"
              />
              {t("custom")}
            </label>
          </div>
          {!scannable ? <p className="text-xs text-destructive">{t("lowContrast")}</p> : null}
        </fieldset>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-xs font-medium text-muted-foreground">{t("style")}</legend>
          <div className="flex gap-2">
            {(["square", "dots"] as const).map((s) => (
              <Button
                key={s}
                type="button"
                size="sm"
                variant={style === s ? "default" : "outline"}
                aria-pressed={style === s}
                onClick={() => setStyle(s)}
              >
                {t(`styles.${s}`)}
              </Button>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium text-muted-foreground">{t("logo")}</p>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => fileRef.current?.click()}
            >
              {logo ? t("changeLogo") : t("addLogo")}
            </Button>
            {logo ? (
              <Button type="button" size="sm" variant="ghost" onClick={() => setLogo(null)}>
                {t("removeLogo")}
              </Button>
            ) : null}
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              className="sr-only"
              onChange={(e) => {
                onLogo(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </div>
          <p className="text-xs text-pretty text-muted-foreground">{t("logoHint")}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" variant="outline" onClick={downloadPng}>
            {t("downloadPng")}
          </Button>
          <Button type="button" variant="outline" onClick={downloadSvg}>
            {t("downloadSvg")}
          </Button>
        </div>
      </div>
    </div>
  );
}
