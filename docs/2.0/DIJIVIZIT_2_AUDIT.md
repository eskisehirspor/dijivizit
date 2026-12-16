# Dijivizit 2.0 — Existing product audit

Date: 2026-12-16. Read-only audit of the repository, the production database
(Supabase project `mtspxgxgtvivkrbvlbuq`) and the live site before any 2.0 work.

## 1. Architecture

| Layer       | What is there                                                                                      |
| ----------- | -------------------------------------------------------------------------------------------------- |
| Framework   | Next.js 16.4 (App Router, server actions), React 19.2, TypeScript strict                           |
| Hosting     | Cloudflare Workers via OpenNext; GitHub Actions deploys `main` (CI: prettier, eslint, tsc, vitest) |
| Data        | Supabase Postgres + Auth + Storage; 36 migrations; RLS on every public table                       |
| UI          | Tailwind 4, shadcn/radix primitives (`components/ui`), Geist font, `UI_STANDARDS.md`               |
| i18n        | next-intl; dashboard Turkish (`messages/tr.json`), public card Turkish + English                   |
| Email       | Resend (transactional), Cloudflare Email Routing (inbound)                                         |
| Payments    | Shopier fixed products per card finish; webhook writes `order_requests`                            |
| AI          | Anthropic API (server-only key) for paper business-card OCR (`app/actions/scan-card.ts`)           |
| Rate limits | Cloudflare rate-limit bindings `FORM_LIMITER` (5/min) and `CARD_LIMITER` (60/min)                  |

Code size: about 40k lines in `app/`, `components/`, `lib/`; 32 test files, 215 tests.

## 2. Features that exist and work

**Digital identity**

- Profile (name, title, company, about, address, avatar, cover, theme of 9, vanity slug).
- Links (phone, WhatsApp, email, web, socials), skills, products grid (≤20), documents/CV,
  bank account (IBAN), billing info — each with its own visibility switch.
- Public card `/p/<id>` with vCard download, Apple Wallet pass, English for foreign browsers.
- Cryptographically random public ids (`generate_public_id`), physical cards with their own
  11-char slug (`cards`), resolved by `resolve_card()`.

**Contacts (light CRM)**

- `contacts` with tags, `met_where`, source (`card_form` | `manual`), consent timestamp.
- Contact exchange form on the public card (`submit_card_contact`, rate limited, KVKK consent).
- Notes (`contact_notes`), follow-ups with daily email reminder (`follow_ups.reminded_at`).
- Paper business-card scanner (Claude vision), CSV export, WhatsApp follow-up link with a
  fixed message.

**Analytics**

- `record_card_event` stores views and clicks (phone, WhatsApp, email, web, vCard, wallet,
  contact_left) with country, city, device and source; 30-minute visitor de-duplication;
  13-month retention. Owner dashboard with daily chart, weekday×hour grid, funnel, per-card views.

**Teams**

- `organizations`, `organization_members` (owner/admin/member), invites by email,
  team-owned cards assigned to members, admins read contacts collected by team cards,
  cards unassigned when a member leaves.

## 3. Usage (production, 16 Dec 2026)

15 profiles, 0 new in the last 30 days, 1 card, 1 contact, 0 organizations, 0 paid orders.
The product is ahead of its usage: acquisition, not feature count, is the current bottleneck.

## 4. Missing for 2.0

| Area           | Gap                                                                                                            |
| -------------- | -------------------------------------------------------------------------------------------------------------- |
| CRM            | No pipeline stage, deal value, kanban, conversion rate, last interaction                                       |
| CRM            | No timeline: notes and follow-ups are separate lists; no record of stage changes or CTA clicks                 |
| WhatsApp       | One hard-coded message; no templates or variables; opening WhatsApp is not recorded                            |
| Attribution    | Cards attribute views and leads, but a user cannot create extra QR sources or group them into campaigns/events |
| AI             | Only OCR; no voice-to-note, no contact summary                                                                 |
| Teams          | No departments, no lead assignment, no team pipeline report                                                    |
| Integrations   | CSV export only; no webhooks, no import                                                                        |
| Profile editor | Fixed section order; no block reordering or per-block visibility beyond the existing switches                  |

## 5. Technical debt

- `integration_tokens`, `invitation_codes`, `order_requests`, `site_events` have RLS with no
  policies — correct (service role only) but undocumented; keep.
- `analytics_events` has two near-duplicate indexes on `(profile_id, created_at desc)`.
- Contact list loads up to 500 rows without pagination (fine at current volume).

## 6. Security findings

| Finding                                                                                                                                                                           | Risk                                                                                        | Action                                                                       |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Trigger functions (`add_org_owner`, `cards_guard`, `enforce_org_limit`, `protect_last_owner`, `unassign_cards_on_leave`) keep the default EXECUTE grant to `anon`/`authenticated` | Low: a trigger function cannot run outside a trigger, but the grant is noise in the advisor | Revoke EXECUTE (2.0 migration)                                               |
| Leaked-password protection is off in Supabase Auth                                                                                                                                | Medium                                                                                      | Owner turns it on in Supabase → Auth → Password security (dashboard setting) |
| Public RPCs (`get_public_card`, `record_card_event`, `submit_card_contact`, `public_id_for_slug`) are callable by `anon`                                                          | By design; each validates input, is rate limited and returns only public data               | Keep                                                                         |
| Service role key                                                                                                                                                                  | Server-only (`lib/supabase/admin.ts`, `server-only` import)                                 | OK                                                                           |

## 7. Recommendations (priority order)

1. Relationship CRM on the existing `contacts`: stage, value, kanban, timeline, WhatsApp templates.
2. QR sources and campaigns on the existing `cards` model (no parallel concept).
3. Voice-to-note with confirmation, using the already configured Anthropic key.
4. Team pipeline report and lead assignment.
5. Webhooks + CSV import as the integration base.
