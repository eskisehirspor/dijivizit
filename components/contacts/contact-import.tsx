"use client";

import { FileUp } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useMemo, useRef, useState, useTransition } from "react";

import { type ImportSummary, importContactsAction } from "@/app/actions/contact-import";
import { SELECT_CLASS } from "@/components/contacts/pipeline-controls";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  guessMapping,
  IMPORT_MAX_BYTES,
  IMPORT_MAX_ROWS,
  type ImportField,
  type ImportRow,
  parseCsv,
  parseVcards,
  rowsFromCsv,
} from "@/lib/contacts/import";
import { routes } from "@/lib/routes";

const FIELDS: ImportField[] = [
  "fullName",
  "firstName",
  "lastName",
  "phone",
  "email",
  "company",
  "title",
];

type Parsed =
  | { kind: "csv"; table: string[][]; mapping: Record<ImportField, number> }
  | { kind: "vcf"; rows: ImportRow[] };

export function ContactImport() {
  const t = useTranslations("contacts.import");
  const fileRef = useRef<HTMLInputElement>(null);
  const [parsed, setParsed] = useState<Parsed | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tag, setTag] = useState("");
  const [result, setResult] = useState<ImportSummary | null>(null);
  const [pending, startTransition] = useTransition();

  const rows = useMemo<ImportRow[]>(() => {
    if (!parsed) return [];
    return parsed.kind === "vcf" ? parsed.rows : rowsFromCsv(parsed.table, parsed.mapping);
  }, [parsed]);

  async function onFile(file: File | undefined) {
    setError(null);
    setResult(null);
    setParsed(null);
    if (!file) return;
    if (file.size > IMPORT_MAX_BYTES || !/\.(csv|vcf|txt)$/i.test(file.name)) {
      setError(t("errors.file"));
      return;
    }
    const text = await file.text();
    if (/\.vcf$/i.test(file.name) || /BEGIN:VCARD/i.test(text.slice(0, 200))) {
      const vrows = parseVcards(text);
      if (!vrows.length) return setError(t("errors.empty"));
      if (vrows.length > IMPORT_MAX_ROWS) return setError(t("errors.tooMany"));
      setParsed({ kind: "vcf", rows: vrows });
      return;
    }
    const table = parseCsv(text);
    if (table.length < 2) return setError(t("errors.empty"));
    if (table.length - 1 > IMPORT_MAX_ROWS) return setError(t("errors.tooMany"));
    setParsed({ kind: "csv", table, mapping: guessMapping(table[0] ?? []) });
  }

  function setColumn(field: ImportField, index: number) {
    if (parsed?.kind !== "csv") return;
    setParsed({ ...parsed, mapping: { ...parsed.mapping, [field]: index } });
  }

  function submit() {
    if (parsed?.kind === "csv") {
      const m = parsed.mapping;
      if (m.fullName < 0 && m.firstName < 0 && m.lastName < 0) {
        setError(t("errors.noName"));
        return;
      }
    }
    setError(null);
    startTransition(async () => {
      const res = await importContactsAction({ rows, tag });
      if (res.ok) {
        setResult(res.data);
        setParsed(null);
      } else {
        setError(t(res.code.replace("contacts.import.", "") as "errors.invalid"));
      }
    });
  }

  if (result) {
    return (
      <section
        aria-live="polite"
        className="flex max-w-2xl flex-col gap-3 rounded-lg border border-border/60 p-6"
      >
        <p className="text-lg font-semibold">{t("done", { added: result.added })}</p>
        <p className="text-sm text-muted-foreground">
          {t("doneDetails", { duplicates: result.duplicates, invalid: result.invalid })}
        </p>
        {result.overLimit > 0 ? (
          <p className="text-sm text-destructive">
            {t("overLimit", { overLimit: result.overLimit })}
          </p>
        ) : null}
        <div className="flex flex-wrap gap-2 pt-2">
          <Button asChild>
            <Link href={routes.contacts}>{t("goToContacts")}</Link>
          </Button>
          <Button type="button" variant="outline" onClick={() => setResult(null)}>
            {t("again")}
          </Button>
        </div>
      </section>
    );
  }

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      {!parsed ? (
        <section className="flex flex-col gap-4 rounded-lg border border-dashed border-border p-6">
          <Button type="button" className="self-start" onClick={() => fileRef.current?.click()}>
            <FileUp aria-hidden="true" className="size-4" />
            {t("pick")}
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept=".csv,.vcf,.txt,text/csv,text/vcard,text/x-vcard"
            className="sr-only"
            onChange={(e) => {
              void onFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">{t("how")}</p>
            <p>{t("howIphone")}</p>
            <p>{t("howAndroid")}</p>
            <p>{t("howGoogle")}</p>
            <p>{t("howExcel")}</p>
          </div>
        </section>
      ) : (
        <section className="flex flex-col gap-6">
          <p className="text-sm font-medium">{t("found", { count: rows.length })}</p>

          {parsed.kind === "csv" ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {FIELDS.map((field) => (
                <label key={field} className="flex flex-col gap-1.5 text-sm">
                  <span className="text-xs font-medium text-muted-foreground">
                    {t(`fields.${field}`)}
                  </span>
                  <select
                    className={SELECT_CLASS}
                    value={parsed.mapping[field]}
                    onChange={(e) => setColumn(field, Number(e.target.value))}
                  >
                    <option value={-1}>{t("none")}</option>
                    {(parsed.table[0] ?? []).map((h, i) => (
                      <option key={i} value={i}>
                        {h.replace(/^\uFEFF/, "") || `${t("column")} ${i + 1}`}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          ) : null}

          <div className="flex flex-col gap-2">
            <p className="text-xs font-medium text-muted-foreground">{t("preview")}</p>
            <div className="overflow-x-auto rounded-lg border border-border/60">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/40 text-xs text-muted-foreground">
                  <tr>
                    {(["fullName", "phone", "email", "company", "title"] as const).map((f) => (
                      <th key={f} className="px-3 py-2 font-medium">
                        {t(`fields.${f}`)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {rows.slice(0, 5).map((r, i) => (
                    <tr key={i}>
                      <td className="px-3 py-2">{r.fullName}</td>
                      <td className="px-3 py-2 tabular-nums">{r.phone}</td>
                      <td className="px-3 py-2">{r.email}</td>
                      <td className="px-3 py-2">{r.company}</td>
                      <td className="px-3 py-2">{r.title}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex max-w-xs flex-col gap-1.5">
            <Label htmlFor="import-tag">{t("tag")}</Label>
            <Input
              id="import-tag"
              value={tag}
              maxLength={32}
              placeholder={t("tagPlaceholder")}
              onChange={(e) => setTag(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button type="button" onClick={submit} disabled={pending || !rows.length}>
              {pending ? t("importing") : t("submit", { count: rows.length })}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setParsed(null)}
              disabled={pending}
            >
              {t("again")}
            </Button>
          </div>
        </section>
      )}

      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}

      <p className="max-w-2xl text-xs text-pretty text-muted-foreground">{t("privacy")}</p>
    </div>
  );
}
