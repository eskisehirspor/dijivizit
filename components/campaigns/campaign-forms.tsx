"use client";

import { Check, Copy, QrCode, Unlink } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import {
  addSourceAction,
  attachCardAction,
  createCampaignAction,
  deleteCampaignAction,
  detachCardAction,
} from "@/app/actions/campaigns";
import { downloadQr } from "@/components/cards/card-list";
import { SELECT_CLASS } from "@/components/contacts/pipeline-controls";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ActionResult } from "@/lib/action-result";

function useRun() {
  const tRoot = useTranslations();
  const router = useRouter();
  const [isPending, start] = useTransition();
  const run = (fn: () => Promise<ActionResult>, onOk?: () => void) =>
    start(async () => {
      const result = await fn();
      if (result && !result.ok) {
        toast.error(tRoot(result.code as never));
        return;
      }
      onOk?.();
      router.refresh();
    });
  return { run, isPending };
}

export function NewCampaignForm({ locked }: { locked: boolean }) {
  const t = useTranslations("campaigns");
  const tRoot = useTranslations();
  const { run, isPending } = useRun();
  const [v, setV] = useState({ name: "", location: "", startsOn: "", endsOn: "" });
  if (locked) {
    return <p className="text-xs text-muted-foreground">{tRoot("plan.errors.proRequired")}</p>;
  }
  return (
    <form
      className="grid gap-3 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        run(() => createCampaignAction(v));
      }}
    >
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <Label htmlFor="c-name">{t("name")}</Label>
        <Input
          id="c-name"
          className="h-10"
          value={v.name}
          maxLength={80}
          placeholder={t("namePlaceholder")}
          onChange={(e) => setV({ ...v, name: e.target.value })}
        />
      </div>
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <Label htmlFor="c-loc">{t("location")}</Label>
        <Input
          id="c-loc"
          className="h-10"
          value={v.location}
          maxLength={120}
          placeholder={t("locationPlaceholder")}
          onChange={(e) => setV({ ...v, location: e.target.value })}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="c-start">{t("startsOn")}</Label>
        <Input
          id="c-start"
          type="date"
          className="h-10"
          value={v.startsOn}
          onChange={(e) => setV({ ...v, startsOn: e.target.value })}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="c-end">{t("endsOn")}</Label>
        <Input
          id="c-end"
          type="date"
          className="h-10"
          value={v.endsOn}
          onChange={(e) => setV({ ...v, endsOn: e.target.value })}
        />
      </div>
      <Button type="submit" className="h-10 w-fit" disabled={isPending}>
        {t("create")}
      </Button>
    </form>
  );
}

export type SourceRow = {
  id: string;
  slug: string;
  label: string | null;
  kind: string;
  views: number;
  visitors: number;
  contacts: number;
};

export function SourceList({
  campaignId,
  sources,
  baseUrl,
}: {
  campaignId: string;
  sources: SourceRow[];
  baseUrl: string;
}) {
  const t = useTranslations("campaigns.sources");
  const tc = useTranslations("cards");
  const { run, isPending } = useRun();
  const [copied, setCopied] = useState<string | null>(null);

  if (sources.length === 0) return <p className="text-xs text-muted-foreground">{t("empty")}</p>;
  return (
    <ul className="flex flex-col divide-y divide-border/60 rounded-lg border border-border/60">
      {sources.map((s) => {
        const url = `${baseUrl}/p/${s.slug}`;
        return (
          <li key={s.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 text-sm font-medium">
                {s.label ?? s.slug}
                <span className="rounded-full border border-border/60 px-2 py-0.5 text-[11px] font-normal text-muted-foreground">
                  {s.kind === "qr" ? t("kindQr") : t("kindNfc")}
                </span>
              </p>
              <p className="mt-0.5 truncate font-mono text-xs text-muted-foreground">{url}</p>
              <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                {t("views", { count: s.views })} · {t("visitors", { count: s.visitors })} ·{" "}
                {t("contacts", { count: s.contacts })}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                className="h-9"
                onClick={() =>
                  downloadQr(url, (s.label ?? s.slug).replace(/[^\w-]+/g, "-")).catch(() =>
                    toast.error(tc("qrFailed")),
                  )
                }
              >
                <QrCode aria-hidden="true" className="size-4" />
                {tc("qr")}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-9"
                aria-label={tc("copy")}
                onClick={() => {
                  void navigator.clipboard.writeText(url).then(() => {
                    setCopied(s.id);
                    setTimeout(() => setCopied(null), 1500);
                  });
                }}
              >
                {copied === s.id ? (
                  <Check aria-hidden="true" className="size-4" />
                ) : (
                  <Copy aria-hidden="true" className="size-4" />
                )}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="h-9"
                aria-label={t("detach")}
                title={t("detach")}
                disabled={isPending}
                onClick={() => run(() => detachCardAction(campaignId, s.id))}
              >
                <Unlink aria-hidden="true" className="size-4" />
              </Button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function AddSourceForm({
  campaignId,
  freeCards,
}: {
  campaignId: string;
  freeCards: { id: string; label: string | null; slug: string }[];
}) {
  const t = useTranslations("campaigns.sources");
  const { run, isPending } = useRun();
  const [label, setLabel] = useState("");
  const [kind, setKind] = useState<"qr" | "nfc">("qr");
  const [cardId, setCardId] = useState(freeCards[0]?.id ?? "");

  return (
    <div className="flex flex-col gap-4">
      <form
        className="flex flex-col gap-2 sm:flex-row sm:items-end"
        onSubmit={(e) => {
          e.preventDefault();
          run(
            () => addSourceAction(campaignId, label, kind),
            () => setLabel(""),
          );
        }}
      >
        <div className="flex flex-1 flex-col gap-1.5">
          <Label htmlFor="s-label">{t("label")}</Label>
          <Input
            id="s-label"
            className="h-10"
            value={label}
            maxLength={60}
            placeholder={t("labelPlaceholder")}
            onChange={(e) => setLabel(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="s-kind">{t("kind")}</Label>
          <select
            id="s-kind"
            className={`${SELECT_CLASS} h-10`}
            value={kind}
            onChange={(e) => setKind(e.target.value === "nfc" ? "nfc" : "qr")}
          >
            <option value="qr">{t("kindQr")}</option>
            <option value="nfc">{t("kindNfc")}</option>
          </select>
        </div>
        <Button type="submit" className="h-10" disabled={isPending}>
          {t("add")}
        </Button>
      </form>
      {freeCards.length > 0 ? (
        <form
          className="flex flex-col gap-2 sm:flex-row sm:items-end"
          onSubmit={(e) => {
            e.preventDefault();
            if (cardId) run(() => attachCardAction(campaignId, cardId));
          }}
        >
          <div className="flex flex-1 flex-col gap-1.5">
            <Label htmlFor="s-attach">{t("attach")}</Label>
            <select
              id="s-attach"
              className={`${SELECT_CLASS} h-10`}
              value={cardId}
              onChange={(e) => setCardId(e.target.value)}
            >
              {freeCards.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label ?? c.slug}
                </option>
              ))}
            </select>
          </div>
          <Button type="submit" variant="outline" className="h-10" disabled={isPending}>
            {t("attachButton")}
          </Button>
        </form>
      ) : null}
    </div>
  );
}

export function DeleteCampaignButton({ campaignId }: { campaignId: string }) {
  const t = useTranslations("campaigns");
  const { run, isPending } = useRun();
  return (
    <Button
      type="button"
      variant="ghost"
      className="h-9 w-fit text-muted-foreground"
      disabled={isPending}
      onClick={() => {
        if (window.confirm(t("deleteConfirm"))) run(() => deleteCampaignAction(campaignId));
      }}
    >
      {t("delete")}
    </Button>
  );
}
