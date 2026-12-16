"use client";

import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { createTemplateAction, deleteTemplateAction } from "@/app/actions/contacts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ActionResult } from "@/lib/action-result";

type Template = { id: string; name: string; body: string };

export function TemplatesManager({
  templates,
  locked = false,
}: {
  templates: Template[];
  locked?: boolean;
}) {
  const t = useTranslations("contacts.templates");
  const tRoot = useTranslations();
  const router = useRouter();
  const [isPending, start] = useTransition();
  const [name, setName] = useState("");
  const [body, setBody] = useState("");

  const run = (fn: () => Promise<ActionResult>, onOk?: () => void) =>
    start(async () => {
      const result = await fn();
      if (!result.ok) {
        toast.error(tRoot(result.code as never));
        return;
      }
      onOk?.();
      router.refresh();
    });

  return (
    <section className="flex flex-col gap-4 rounded-lg border border-border/60 p-6">
      <h2 className="text-sm font-medium">{t("mine")}</h2>
      {templates.length === 0 ? (
        <p className="text-xs text-muted-foreground">{t("empty")}</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {templates.map((tpl) => (
            <li key={tpl.id} className="flex gap-3 rounded-lg bg-muted/40 p-4">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{tpl.name}</p>
                <p className="mt-1 text-sm text-pretty whitespace-pre-line text-muted-foreground">
                  {tpl.body}
                </p>
              </div>
              <button
                type="button"
                aria-label={t("delete")}
                className="shrink-0 self-start rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
                disabled={isPending}
                onClick={() => run(() => deleteTemplateAction(tpl.id))}
              >
                <Trash2 aria-hidden="true" className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {locked ? (
        <p className="border-t border-border/60 pt-4 text-xs text-muted-foreground">
          {tRoot("plan.errors.proRequired")}
        </p>
      ) : null}
      <form
        hidden={locked}
        className="flex flex-col gap-3 border-t border-border/60 pt-4"
        onSubmit={(event) => {
          event.preventDefault();
          run(
            () => createTemplateAction(name, body),
            () => {
              setName("");
              setBody("");
            },
          );
        }}
      >
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="tpl-name">{t("name")}</Label>
          <Input
            id="tpl-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={t("namePlaceholder")}
            maxLength={60}
            className="h-10"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="tpl-body">{t("body")}</Label>
          <Textarea
            id="tpl-body"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="Merhaba {ad}, ..."
            maxLength={1000}
            rows={4}
          />
        </div>
        <Button type="submit" variant="outline" className="h-9 w-fit" disabled={isPending}>
          {t("add")}
        </Button>
      </form>
    </section>
  );
}
