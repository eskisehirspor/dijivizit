"use client";

import { Check, Minus } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FREE_CONTACT_LIMIT } from "@/lib/plan";

/** Mirrors what the server actions and database triggers really gate. */
const ROWS = [
  { key: "profile", free: true },
  { key: "form", free: true },
  { key: "notes", free: true },
  { key: "contacts", free: "limit" },
  { key: "stages", free: false },
  { key: "templates", free: false },
  { key: "campaigns", free: false },
  { key: "ai", free: false },
] as const;

/** The banner text itself; tapping it opens the Free vs Pro table. */
export function PlanCompare({ children }: { children: ReactNode }) {
  const t = useTranslations("plan.compare");
  const mark = (on: boolean) => (
    <>
      {on ? (
        <Check aria-hidden="true" className="mx-auto size-4" />
      ) : (
        <Minus aria-hidden="true" className="mx-auto size-4 text-muted-foreground/60" />
      )}
      <span className="sr-only">{on ? t("included") : t("excluded")}</span>
    </>
  );

  return (
    <Dialog>
      <DialogTrigger className="group flex cursor-pointer flex-col gap-1 rounded-md text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        {children}
        <span className="mt-1 text-xs font-medium underline underline-offset-4 group-hover:no-underline">
          {t("link")}
        </span>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto p-5 sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="pr-8">{t("title")}</DialogTitle>
          <DialogDescription>{t("description")}</DialogDescription>
        </DialogHeader>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/60 text-xs text-muted-foreground">
              <th scope="col" className="py-2 text-left font-medium">
                {t("feature")}
              </th>
              <th scope="col" className="w-20 px-1 py-2 text-center font-medium">
                {t("free")}
              </th>
              <th scope="col" className="w-20 px-1 py-2 text-center font-medium text-foreground">
                {t("pro")}
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.key} className="border-b border-border/40 last:border-0">
                <th scope="row" className="py-2.5 pr-2 text-left font-normal text-pretty">
                  {t(`rows.${row.key}`)}
                </th>
                <td className="px-1 py-2.5 text-center text-xs">
                  {row.free === "limit"
                    ? t("contactsFree", { limit: FREE_CONTACT_LIMIT })
                    : mark(row.free)}
                </td>
                <td className="px-1 py-2.5 text-center text-xs font-medium">
                  {row.free === "limit" ? t("contactsPro") : mark(true)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-col gap-1.5 text-xs text-pretty text-muted-foreground">
          <p>{t("price")}</p>
          <p>{t("after", { limit: FREE_CONTACT_LIMIT })}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
