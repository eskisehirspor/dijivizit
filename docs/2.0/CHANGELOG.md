# Dijivizit 2.0 — Changelog

## 2026-12-17

- **Relationship CRM** — pipeline stage and deal value on contacts; list and kanban views;
  open value, win rate and contact→customer rate; contact timeline built only from recorded
  events (`contact_interactions`, written by triggers); WhatsApp/phone/email "opened" records
  (never "delivered"); message templates with `{ad}`, `{adsoyad}`, `{sirket}`, `{benim_adim}`,
  `{kartim}`.
- **Free plan** — signup without an invitation (free), invitation = 1 year Pro; paid Shopier
  orders extend Pro for an existing account (`grant_pro_by_email`); limits enforced in Postgres
  (25 contacts, stage/value, templates, campaigns are Pro). Existing 15 profiles set to Pro for a
  year from their signup date.
- **Campaigns** — `campaigns` table; `cards.kind` (nfc|qr) and `cards.campaign_id`; per-campaign
  funnel from recorded events (views, unique visitors, saves, contacts, qualified, meetings, won,
  won value); QR download per source; Pro personal card/QR limit 50.
- **AI voice note** — browser speech recognition (tr-TR) or keyboard dictation; only the text and
  the contact's first name go to the model (claude-haiku-5-5); schema-validated suggestions
  (note, tags, follow-up, stage, WhatsApp draft) saved only after confirmation.
- **Visitor receipt email** — a visitor who leaves an email on a card receives the owner's card
  and "save to contacts" link once; replies go to the owner.
- **Security** — EXECUTE revoked on trigger functions (advisor findings).
- **SEO** — five guides that competed with money pages merged with 301s; free-plan messaging on
  the create page, the free guide and the pricing FAQ.

## Migrations

`20261216100000_crm_pipeline.sql`, `20261217090000_free_plan.sql`, `20261217100000_campaigns.sql`.

## Verified

CI (prettier, eslint, tsc, 232 vitest tests) green on every push; Cloudflare deploys green.
RLS and limits checked in production inside a rolled-back transaction: timeline triggers, forged
interaction blocked, Pro campaign allowed, free stage change / campaign blocked, plan column not
writable by users, 25-contact limit.

## Not done yet

- UI check while signed in (needs a real account; passwords are not typed by the assistant).
- Supabase leaked-password protection (needs Supabase Pro and the owner's dashboard login).
- Campaign-specific qualifying question on the public form; team-level pipeline report;
  webhooks and CSV import; multiple profiles.
