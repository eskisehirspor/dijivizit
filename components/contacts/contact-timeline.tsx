import {
  CalendarCheck,
  CalendarPlus,
  FileText,
  Mail,
  MessageCircle,
  Mic,
  MoveRight,
  Phone,
  UserPlus,
  Users,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { isStage } from "@/lib/contacts/pipeline";
import { formatDay } from "@/lib/contacts/format";
import type { Interaction } from "@/lib/dal/contacts";

const STAMP = new Intl.DateTimeFormat("tr-TR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Europe/Istanbul",
});

const ICONS = {
  created: UserPlus,
  form_submitted: UserPlus,
  note_added: FileText,
  follow_up_scheduled: CalendarPlus,
  follow_up_done: CalendarCheck,
  stage_changed: MoveRight,
  whatsapp_opened: MessageCircle,
  phone_opened: Phone,
  email_opened: Mail,
  voice_note: Mic,
  assigned: Users,
} as const;

function str(detail: unknown, key: string): string | null {
  if (detail && typeof detail === "object" && key in detail) {
    const v = (detail as Record<string, unknown>)[key];
    return typeof v === "string" && v ? v : null;
  }
  return null;
}

/** The contact's recorded history, newest first. */
export async function ContactTimeline({ items }: { items: Interaction[] }) {
  const t = await getTranslations("contacts");

  const label = (item: Interaction): string => {
    const d = item.detail;
    switch (item.kind) {
      case "form_submitted": {
        const card = str(d, "card");
        return card ? t("timeline.form_submitted_card", { card }) : t("timeline.form_submitted");
      }
      case "follow_up_scheduled": {
        const due = str(d, "due_on");
        return t("timeline.follow_up_scheduled", { date: due ? formatDay(due) : "" });
      }
      case "stage_changed": {
        const from = str(d, "from");
        const to = str(d, "to");
        return t("timeline.stage_changed", {
          from: isStage(from) ? t(`stages.${from}`) : "",
          to: isStage(to) ? t(`stages.${to}`) : "",
        });
      }
      case "assigned":
        return t("timeline.assigned", { from: str(d, "from") ?? "—", to: str(d, "to") ?? "—" });
      case "whatsapp_opened": {
        const template = str(d, "template");
        return template
          ? t("timeline.whatsapp_opened_template", { template })
          : t("timeline.whatsapp_opened");
      }
      default:
        return item.kind in ICONS ? t(`timeline.${item.kind as keyof typeof ICONS}`) : item.kind;
    }
  };

  const extra = (item: Interaction): string | null =>
    str(item.detail, "preview") ?? str(item.detail, "note") ?? str(item.detail, "summary");

  return (
    <section className="flex flex-col gap-4 rounded-lg border border-border/60 p-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-sm font-medium">{t("timeline.title")}</h2>
        <p className="text-xs text-pretty text-muted-foreground">{t("timeline.hint")}</p>
      </div>
      {items.length === 0 ? (
        <p className="text-xs text-muted-foreground">{t("timeline.empty")}</p>
      ) : (
        <ol className="relative flex flex-col gap-5 border-l border-border/60 pl-6">
          {items.map((item) => {
            const Icon = ICONS[item.kind as keyof typeof ICONS] ?? FileText;
            const more = extra(item);
            return (
              <li key={item.id} className="relative">
                <span className="absolute top-0.5 -left-[2.1rem] flex size-6 items-center justify-center rounded-full border border-border/60 bg-background">
                  <Icon aria-hidden="true" className="size-3.5 text-muted-foreground" />
                </span>
                <p className="text-sm">{label(item)}</p>
                {more ? (
                  <p className="mt-0.5 line-clamp-2 text-xs text-pretty text-muted-foreground">
                    {more}
                  </p>
                ) : null}
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {STAMP.format(new Date(item.created_at))}
                </p>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
