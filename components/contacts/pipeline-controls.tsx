"use client";

import { Mail, MessageCircle, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { recordOpenedAction, setDealValueAction, setStageAction } from "@/app/actions/contacts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ActionResult } from "@/lib/action-result";
import { STAGES, type Stage } from "@/lib/contacts/pipeline";
import { fillTemplate, type TemplateContext } from "@/lib/contacts/templates";
import { cn } from "@/lib/utils";

export const SELECT_CLASS =
  "h-9 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50 dark:bg-input/30";

function useAction() {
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

/** Stage picker; used on the contact page and on every kanban card. */
export function StageSelect({
  contactId,
  stage,
  compact = false,
  locked = false,
}: {
  contactId: string;
  stage: Stage;
  compact?: boolean;
  /** Free plan: shown but not changeable (the server refuses it too). */
  locked?: boolean;
}) {
  const t = useTranslations("contacts");
  const { run, isPending } = useAction();
  const [value, setValue] = useState<Stage>(stage);

  return (
    <select
      aria-label={t("pipeline.moveTo")}
      className={cn(SELECT_CLASS, compact && "h-8 w-full text-xs")}
      value={value}
      disabled={isPending || locked}
      title={locked ? t("pipeline.locked") : undefined}
      onChange={(event) => {
        const next = event.target.value as Stage;
        const prev = value;
        setValue(next);
        run(
          async () => {
            const result = await setStageAction(contactId, next);
            if (!result.ok) setValue(prev);
            return result;
          },
          () => toast.success(t("pipeline.movedTo", { stage: t(`stages.${next}`) })),
        );
      }}
    >
      {STAGES.map((s) => (
        <option key={s} value={s}>
          {t(`stages.${s}`)}
        </option>
      ))}
    </select>
  );
}

export function DealValueForm({
  contactId,
  value,
  locked = false,
}: {
  contactId: string;
  value: number | null;
  locked?: boolean;
}) {
  const t = useTranslations("contacts.pipeline");
  const { run, isPending } = useAction();
  const [raw, setRaw] = useState(
    value === null
      ? ""
      : new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 }).format(value),
  );

  return (
    <form
      className="flex flex-col gap-1.5"
      onSubmit={(event) => {
        event.preventDefault();
        run(
          () => setDealValueAction(contactId, raw),
          () => toast.success(t("valueSaved")),
        );
      }}
    >
      <Label htmlFor="deal-value" className="text-xs text-muted-foreground">
        {t("value")}
      </Label>
      <div className="flex gap-2">
        <Input
          id="deal-value"
          inputMode="decimal"
          value={raw}
          onChange={(event) => setRaw(event.target.value)}
          placeholder={t("valuePlaceholder")}
          className="h-9 w-36"
          maxLength={20}
          disabled={locked}
        />
        <Button type="submit" variant="outline" className="h-9" disabled={isPending || locked}>
          {t("saveValue")}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">{t("valueHint")}</p>
    </form>
  );
}

type ComposerTemplate = { key: string; name: string; body: string };

/** Fills a template, lets the owner adjust it, then opens WhatsApp and records that it was opened. */
export function WhatsAppComposer({
  contactId,
  phone,
  templates,
  context,
}: {
  contactId: string;
  phone: string | null;
  templates: ComposerTemplate[];
  context: TemplateContext;
}) {
  const t = useTranslations("contacts.whatsapp");
  const [key, setKey] = useState(templates[0]?.key ?? "");
  const current = templates.find((tpl) => tpl.key === key);
  const [text, setText] = useState(current ? fillTemplate(current.body, context) : "");
  const digits = (phone ?? "").replace(/[^\d]/g, "");

  if (digits.length < 8) {
    return <p className="text-xs text-muted-foreground">{t("noPhone")}</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="wa-template" className="text-xs text-muted-foreground">
          {t("template")}
        </Label>
        <select
          id="wa-template"
          className={SELECT_CLASS}
          value={key}
          onChange={(event) => {
            const next = templates.find((tpl) => tpl.key === event.target.value);
            setKey(event.target.value);
            if (next) setText(fillTemplate(next.body, context));
          }}
        >
          {templates.map((tpl) => (
            <option key={tpl.key} value={tpl.key}>
              {tpl.name}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="wa-text" className="text-xs text-muted-foreground">
          {t("preview")}
        </Label>
        <Textarea
          id="wa-text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={4}
          maxLength={1500}
        />
        <p className="text-xs text-muted-foreground">{t("previewHint")}</p>
      </div>
      <Button asChild className="h-10 w-fit">
        <a
          href={`https://wa.me/${digits}?text=${encodeURIComponent(text)}`}
          target="_blank"
          rel="noreferrer"
          onClick={() => {
            void recordOpenedAction(contactId, "whatsapp_opened", current?.name);
          }}
        >
          <MessageCircle aria-hidden="true" className="size-4" />
          {t("open")}
        </a>
      </Button>
    </div>
  );
}

/** tel:/mailto: buttons that also note the attempt on the timeline. */
export function TrackedContactLink({
  contactId,
  kind,
  href,
  label,
}: {
  contactId: string;
  kind: "phone_opened" | "email_opened";
  href: string;
  label: string;
}) {
  const Icon = kind === "phone_opened" ? Phone : Mail;
  return (
    <Button asChild variant="outline" className="h-10">
      <a
        href={href}
        onClick={() => {
          void recordOpenedAction(contactId, kind);
        }}
      >
        <Icon aria-hidden="true" className="size-4" />
        {label}
      </a>
    </Button>
  );
}
