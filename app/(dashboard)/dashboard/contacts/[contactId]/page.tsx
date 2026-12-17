import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { z } from "zod";

import {
  DeleteContactButton,
  FollowUpsPanel,
  NotesPanel,
} from "@/components/contacts/contact-activity";
import { ContactForm } from "@/components/contacts/contact-form";
import { ContactSummaryPanel } from "@/components/contacts/contact-summary";
import { ContactTimeline } from "@/components/contacts/contact-timeline";
import { VoiceNotePanel } from "@/components/contacts/voice-note-panel";
import {
  DealValueForm,
  StageSelect,
  TrackedContactLink,
  WhatsAppComposer,
} from "@/components/contacts/pipeline-controls";
import { ProBadge } from "@/components/plan/plan-banner";
import { Badge } from "@/components/ui/badge";
import { displayPhone, istanbulToday } from "@/lib/contacts/format";
import { isStage } from "@/lib/contacts/pipeline";
import { DEFAULT_TEMPLATES } from "@/lib/contacts/templates";
import { getOwnContact, listOwnInteractions, listOwnTemplates } from "@/lib/dal/contacts";
import { getOwnPlan } from "@/lib/dal/plan";
import { getOwnProfile } from "@/lib/dal/profile";
import { clientEnv } from "@/lib/env/client";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ contactId: string }> };

export async function generateMetadata({ params }: Props) {
  const { contactId } = await params;
  const contact = z.uuid().safeParse(contactId).success ? await getOwnContact(contactId) : null;
  return { title: contact?.full_name ?? "Kişi" };
}

export default async function ContactPage({ params }: Props) {
  const { contactId } = await params;
  if (!z.uuid().safeParse(contactId).success) notFound();

  const [t, contact, profile, interactions, ownTemplates, plan] = await Promise.all([
    getTranslations("contacts"),
    getOwnContact(contactId),
    getOwnProfile(),
    listOwnInteractions(contactId),
    listOwnTemplates(),
    getOwnPlan(),
  ]);
  if (!contact) notFound();

  const today = istanbulToday();
  const cardUrl = profile
    ? `${clientEnv.NEXT_PUBLIC_SITE_URL}${routes.publicCard(profile.public_id)}`
    : clientEnv.NEXT_PUBLIC_SITE_URL;
  const templates =
    ownTemplates.length > 0
      ? ownTemplates.map((tpl) => ({ key: tpl.id, name: tpl.name, body: tpl.body }))
      : DEFAULT_TEMPLATES;
  const stage = isStage(contact.stage) ? contact.stage : "new";
  const sub = [contact.title, contact.company].filter(Boolean).join(" · ");

  return (
    <div className="flex animate-rise flex-col gap-10">
      <div className="flex flex-col gap-2">
        <p>
          <Link
            href={routes.contacts}
            className="text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
          >
            {t("back")}
          </Link>
        </p>
        <h1 className="pt-3 text-2xl font-semibold tracking-tight text-balance">
          {contact.full_name}
        </h1>
        {sub ? <p className="text-sm text-muted-foreground">{sub}</p> : null}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Badge variant={contact.source === "card_form" ? "secondary" : "outline"}>
            {t(
              `source.${contact.source === "card_form" || contact.source === "import" ? contact.source : "manual"}`,
            )}
          </Badge>
          {contact.met_where ? (
            <span className="text-xs text-muted-foreground">{contact.met_where}</span>
          ) : null}
          {contact.tags.map((tag) => (
            <Link
              key={tag}
              href={`${routes.contacts}?etiket=${encodeURIComponent(tag)}`}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              #{tag}
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 pt-4">
          {contact.phone ? (
            <TrackedContactLink
              contactId={contact.id}
              kind="phone_opened"
              href={`tel:${contact.phone}`}
              label={displayPhone(contact.phone)}
            />
          ) : null}
          {contact.email ? (
            <TrackedContactLink
              contactId={contact.id}
              kind="email_opened"
              href={`mailto:${contact.email}`}
              label={contact.email}
            />
          ) : null}
        </div>
      </div>

      <section className="grid gap-6 rounded-lg border border-border/60 p-6 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <span className="flex items-center gap-2 text-xs text-muted-foreground">
            {t("pipeline.stage")}
            {plan.isPro ? null : <ProBadge />}
          </span>
          <StageSelect contactId={contact.id} stage={stage} locked={!plan.isPro} />
        </div>
        <DealValueForm
          contactId={contact.id}
          value={contact.deal_value === null ? null : Number(contact.deal_value)}
          locked={!plan.isPro}
        />
      </section>

      <section className="flex flex-col gap-4 rounded-lg border border-border/60 p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-sm font-medium">{t("whatsapp.title")}</h2>
          <Link
            href={routes.messageTemplates}
            className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            {t("whatsapp.manage")}
          </Link>
        </div>
        <WhatsAppComposer
          contactId={contact.id}
          phone={contact.phone}
          templates={templates}
          context={{
            contactName: contact.full_name,
            company: contact.company,
            ownerName: profile?.full_name ?? null,
            cardUrl,
          }}
        />
      </section>

      {contact.message ? (
        <section className="flex flex-col gap-2 rounded-lg bg-muted/40 p-6">
          <h2 className="text-xs font-medium text-muted-foreground">{t("message")}</h2>
          <p className="text-sm text-pretty whitespace-pre-line">{contact.message}</p>
        </section>
      ) : null}

      <FollowUpsPanel contactId={contact.id} followUps={contact.followUps} today={today} />
      <ContactSummaryPanel contactId={contact.id} locked={!plan.isPro} />
      <VoiceNotePanel contactId={contact.id} phone={contact.phone} locked={!plan.isPro} />
      <NotesPanel contactId={contact.id} notes={contact.notes} />
      <ContactTimeline items={interactions} />

      <details className="group rounded-lg border border-border/60 p-6">
        <summary className="cursor-pointer text-sm font-medium">{t("edit")}</summary>
        <div className="pt-6">
          <ContactForm
            contactId={contact.id}
            values={{
              fullName: contact.full_name,
              phone: contact.phone,
              email: contact.email,
              company: contact.company,
              title: contact.title,
              metWhere: contact.met_where,
              tags: contact.tags,
            }}
          />
        </div>
      </details>

      <DeleteContactButton contactId={contact.id} />
    </div>
  );
}
