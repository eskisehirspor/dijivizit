import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { TemplatesManager } from "@/components/contacts/templates-manager";
import { PlanBanner } from "@/components/plan/plan-banner";
import { DEFAULT_TEMPLATES } from "@/lib/contacts/templates";
import { listOwnTemplates } from "@/lib/dal/contacts";
import { getOwnPlan } from "@/lib/dal/plan";
import { routes } from "@/lib/routes";

export async function generateMetadata() {
  const t = await getTranslations("contacts.templates");
  return { title: t("title") };
}

export default async function TemplatesPage() {
  const [t, tc, templates, plan] = await Promise.all([
    getTranslations("contacts.templates"),
    getTranslations("contacts"),
    listOwnTemplates(),
    getOwnPlan(),
  ]);

  return (
    <div className="flex animate-rise flex-col gap-10">
      <div className="flex flex-col gap-2">
        <p>
          <Link
            href={routes.contacts}
            className="text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
          >
            {tc("back")}
          </Link>
        </p>
        <h1 className="pt-3 text-2xl font-semibold tracking-tight text-balance">{t("title")}</h1>
        <p className="text-sm text-pretty text-muted-foreground">{t("subtitle")}</p>
        <p className="text-xs text-pretty text-muted-foreground">{t("variables")}</p>
      </div>

      <PlanBanner plan={plan} />
      <TemplatesManager templates={templates} locked={!plan.isPro} />

      <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-medium">{t("defaults")}</h2>
          <p className="text-xs text-muted-foreground">{t("defaultsHint")}</p>
        </div>
        <ul className="flex flex-col gap-2">
          {DEFAULT_TEMPLATES.map((tpl) => (
            <li key={tpl.key} className="rounded-lg bg-muted/40 p-4">
              <p className="text-sm font-medium">{tpl.name}</p>
              <p className="mt-1 text-sm text-pretty text-muted-foreground">{tpl.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
