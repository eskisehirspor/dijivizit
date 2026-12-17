"use client";

import { Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";

import { summarizeContactAction } from "@/app/actions/contact-summary";
import { Button } from "@/components/ui/button";
import type { ContactSummary } from "@/lib/contacts/summary";

export function ContactSummaryPanel({ contactId, locked }: { contactId: string; locked: boolean }) {
  const t = useTranslations("summary");
  const tRoot = useTranslations();
  const [result, setResult] = useState<ContactSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const run = () =>
    start(async () => {
      setError(null);
      const res = await summarizeContactAction(contactId);
      if (res.ok) setResult(res.data);
      else setError(tRoot(res.code as never));
    });

  return (
    <section className="flex flex-col gap-4 rounded-lg border border-border/60 p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="flex items-center gap-2 text-sm font-medium">{t("title")}</h2>
          <p className="text-xs text-pretty text-muted-foreground">{t("hint")}</p>
          {locked ? (
            <p className="text-xs text-muted-foreground">{tRoot("plan.errors.proRequired")}</p>
          ) : null}
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={run}
          disabled={pending || locked}
        >
          <Sparkles aria-hidden="true" className="size-4" />
          {pending ? t("working") : result ? t("again") : t("run")}
        </Button>
      </div>
      {result ? (
        <div aria-live="polite" className="flex flex-col gap-3 text-sm">
          <p className="leading-relaxed text-pretty">{result.summary}</p>
          <p>
            <span className="font-medium">{t("next")}</span> {result.nextStep}
          </p>
          {result.openQuestions.length ? (
            <div>
              <p className="font-medium">{t("questions")}</p>
              <ul className="mt-1 list-disc pl-5 text-muted-foreground">
                {result.openQuestions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <p className="text-xs text-muted-foreground">{t("disclaimer")}</p>
        </div>
      ) : null}
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </section>
  );
}
