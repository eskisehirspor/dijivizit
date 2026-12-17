import { Camera, Download, LayoutList, Plus, Search, SquareKanban, Upload } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { StageSelect } from "@/components/contacts/pipeline-controls";
import { WeeklyDigestToggle } from "@/components/contacts/weekly-digest-toggle";
import { PlanBanner } from "@/components/plan/plan-banner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { displayPhone, formatDay, istanbulToday } from "@/lib/contacts/format";
import {
  formatMoney,
  isStage,
  OPEN_STAGES,
  STAGES,
  summarizePipeline,
  type Stage,
} from "@/lib/contacts/pipeline";
import {
  type ContactListItem,
  listOwnContacts,
  listOwnPipeline,
  listOwnTags,
} from "@/lib/dal/contacts";
import { getOwnPlan } from "@/lib/dal/plan";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

export async function generateMetadata() {
  const t = await getTranslations("contacts");
  return { title: t("title") };
}

export default async function ContactsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; etiket?: string; asama?: string; gorunum?: string }>;
}) {
  const { q = "", etiket = "", asama = "", gorunum = "" } = await searchParams;
  const query = q.slice(0, 60);
  const tag = etiket.slice(0, 30);
  const stage = isStage(asama) ? asama : undefined;
  const board = gorunum === "kanban";
  const [t, contacts, tags, pipelineRows, plan] = await Promise.all([
    getTranslations("contacts"),
    listOwnContacts({ q: query, tag: tag || undefined, stage: board ? undefined : stage }),
    listOwnTags(),
    listOwnPipeline(),
    getOwnPlan(),
  ]);
  const summary = summarizePipeline(pipelineRows);
  const today = istanbulToday();
  const href = (next: { etiket?: string; asama?: string; gorunum?: string }) => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    const e = next.etiket ?? tag;
    const a = next.asama ?? stage ?? "";
    const g = next.gorunum ?? (board ? "kanban" : "");
    if (e) params.set("etiket", e);
    if (a && g !== "kanban") params.set("asama", a);
    if (g) params.set("gorunum", g);
    const str = params.toString();
    return str ? `${routes.contacts}?${str}` : routes.contacts;
  };
  const tagHref = (value: string) => href({ etiket: value });
  const pct = (v: number | null) =>
    v === null ? t("pipeline.none") : `%${Math.round(v * 100).toLocaleString("tr-TR")}`;
  const chip = (active: boolean) =>
    cn(
      "rounded-full border px-3 py-1 text-xs transition-colors",
      active
        ? "border-foreground bg-foreground text-background"
        : "border-border/60 text-muted-foreground hover:border-border hover:text-foreground",
    );

  return (
    <div className="flex animate-rise flex-col gap-10">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl font-semibold tracking-tight text-balance">{t("title")}</h1>
        <p className="text-sm text-pretty text-muted-foreground">{t("subtitle")}</p>
        <div className="flex flex-wrap gap-2 pt-4">
          <Button asChild className="h-10">
            <Link href={routes.contactNew}>
              <Plus aria-hidden="true" className="size-4" />
              {t("new")}
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-10">
            <Link href={routes.scanCard}>
              <Camera aria-hidden="true" className="size-4" />
              {t("scan")}
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-10">
            <Link href={routes.contactsImport}>
              <Upload aria-hidden="true" className="size-4" />
              {t("importButton")}
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-10">
            <a href={routes.contactsExport} download>
              <Download aria-hidden="true" className="size-4" />
              {t("export")}
            </a>
          </Button>
        </div>
      </div>

      <PlanBanner plan={plan} />
      <WeeklyDigestToggle on={plan.weeklyDigest} />

      {summary.total > 0 ? (
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border/60 bg-border/60 sm:grid-cols-4">
          {[
            { label: t("pipeline.open"), value: formatMoney(summary.openValue) },
            { label: t("pipeline.won"), value: formatMoney(summary.wonValue) },
            {
              label: t("pipeline.winRate"),
              value: pct(summary.winRate),
              hint: t("pipeline.winRateHint"),
            },
            { label: t("pipeline.conversion"), value: pct(summary.conversionRate) },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-1 bg-background px-4 py-3"
              title={item.hint}
            >
              <dt className="text-xs text-muted-foreground">{item.label}</dt>
              <dd className="text-lg font-semibold tracking-tight tabular-nums">{item.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-lg border border-border/60 p-0.5" role="group">
            <Link
              href={href({ gorunum: "" })}
              aria-current={board ? undefined : "page"}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs transition-colors",
                board ? "text-muted-foreground hover:text-foreground" : "bg-muted font-medium",
              )}
            >
              <LayoutList aria-hidden="true" className="size-3.5" />
              {t("pipeline.list")}
            </Link>
            <Link
              href={href({ gorunum: "kanban" })}
              aria-current={board ? "page" : undefined}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs transition-colors",
                board ? "bg-muted font-medium" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <SquareKanban aria-hidden="true" className="size-3.5" />
              {t("pipeline.board")}
            </Link>
          </div>
          <Link
            href={routes.messageTemplates}
            className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            {t("whatsapp.manage")}
          </Link>
        </div>
        {!board ? (
          <div className="flex flex-wrap gap-2">
            <Link href={href({ asama: "" })} className={chip(!stage)}>
              {t("pipeline.allStages")}
            </Link>
            {STAGES.map((s) => (
              <Link key={s} href={href({ asama: s })} className={chip(stage === s)}>
                {t(`stages.${s}`)} · {summary.counts[s]}
              </Link>
            ))}
          </div>
        ) : null}
        <form action={routes.contacts} className="flex gap-2" role="search">
          {tag ? <input type="hidden" name="etiket" value={tag} /> : null}
          {stage && !board ? <input type="hidden" name="asama" value={stage} /> : null}
          {board ? <input type="hidden" name="gorunum" value="kanban" /> : null}
          <Input
            name="q"
            defaultValue={query}
            placeholder={t("search")}
            aria-label={t("search")}
            className="h-10"
            maxLength={60}
          />
          <Button type="submit" variant="outline" className="h-10" aria-label={t("searchSubmit")}>
            <Search aria-hidden="true" className="size-4" />
          </Button>
        </form>
        {tags.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {["", ...tags].map((value) => (
              <Link key={value || "all"} href={tagHref(value)} className={chip(value === tag)}>
                {value ? `#${value}` : t("allTags")}
              </Link>
            ))}
          </div>
        ) : null}
      </div>

      {contacts.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-pretty text-muted-foreground">
          {query || tag || stage ? t("emptySearch") : t("empty")}
        </p>
      ) : board ? (
        <Board contacts={contacts} today={today} t={t} locked={!plan.isPro} />
      ) : (
        <section className="flex flex-col gap-3">
          <p className="text-xs text-muted-foreground">{t("count", { count: contacts.length })}</p>
          <ul className="flex flex-col divide-y divide-border/60 rounded-lg border border-border/60">
            {contacts.map((c) => {
              const sub = [c.title, c.company].filter(Boolean).join(" · ");
              const reach = c.phone ? displayPhone(c.phone) : (c.email ?? "");
              const overdue = c.nextFollowUp !== null && c.nextFollowUp <= today;
              return (
                <li key={c.id}>
                  <Link
                    href={routes.contact(c.id)}
                    className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-muted/40"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate text-sm font-medium">{c.full_name}</span>
                        <Badge variant="outline" className="shrink-0">
                          {t(`stages.${isStage(c.stage) ? c.stage : "new"}`)}
                        </Badge>
                        {c.source === "card_form" ? (
                          <Badge variant="secondary" className="shrink-0">
                            {t("fromCard")}
                          </Badge>
                        ) : null}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                        {[sub, reach].filter(Boolean).join(" · ")}
                      </span>
                    </span>
                    {c.deal_value !== null && Number(c.deal_value) > 0 ? (
                      <span className="hidden shrink-0 text-xs text-muted-foreground tabular-nums sm:inline">
                        {formatMoney(Number(c.deal_value))}
                      </span>
                    ) : null}
                    {c.nextFollowUp ? (
                      <span
                        className={cn(
                          "shrink-0 text-xs",
                          overdue ? "font-medium text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {t("next", { date: formatDay(c.nextFollowUp, today) })}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}

type T = Awaited<ReturnType<typeof getTranslations<"contacts">>>;

/** Kanban: one column per stage, a stage picker on every card (works on touch screens too). */
function Board({
  contacts,
  today,
  t,
  locked,
}: {
  contacts: ContactListItem[];
  today: string;
  t: T;
  locked: boolean;
}) {
  const byStage = new Map<Stage, ContactListItem[]>(STAGES.map((s) => [s, []]));
  for (const c of contacts) byStage.get(isStage(c.stage) ? c.stage : "new")!.push(c);

  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
      <div className="grid auto-cols-[16rem] grid-flow-col gap-3">
        {STAGES.map((s) => {
          const items = byStage.get(s)!;
          const value = items.reduce((sum, c) => sum + Number(c.deal_value ?? 0), 0);
          return (
            <section key={s} className="flex flex-col gap-2 rounded-lg bg-muted/40 p-2">
              <header className="flex items-baseline justify-between gap-2 px-1.5 pt-1">
                <h2 className="text-xs font-medium">
                  {t(`stages.${s}`)} <span className="text-muted-foreground">{items.length}</span>
                </h2>
                {value > 0 && (OPEN_STAGES.includes(s) || s === "won") ? (
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {formatMoney(value)}
                  </span>
                ) : null}
              </header>
              {items.length === 0 ? (
                <p className="px-1.5 pb-2 text-xs text-muted-foreground">
                  {t("pipeline.emptyColumn")}
                </p>
              ) : (
                <ul className="flex flex-col gap-2">
                  {items.map((c) => (
                    <li
                      key={c.id}
                      className="flex flex-col gap-2 rounded-md border border-border/60 bg-background p-3"
                    >
                      <Link
                        href={routes.contact(c.id)}
                        className="flex flex-col gap-0.5 hover:underline"
                      >
                        <span className="truncate text-sm font-medium">{c.full_name}</span>
                        {c.company ? (
                          <span className="truncate text-xs text-muted-foreground">
                            {c.company}
                          </span>
                        ) : null}
                      </Link>
                      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                        <span className="tabular-nums">
                          {c.deal_value !== null && Number(c.deal_value) > 0
                            ? formatMoney(Number(c.deal_value))
                            : ""}
                        </span>
                        {c.nextFollowUp ? (
                          <span
                            className={
                              c.nextFollowUp <= today ? "font-medium text-foreground" : undefined
                            }
                          >
                            {t("next", { date: formatDay(c.nextFollowUp, today) })}
                          </span>
                        ) : null}
                      </div>
                      <StageSelect contactId={c.id} stage={s} compact locked={locked} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
