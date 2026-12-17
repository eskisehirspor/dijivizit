// Mondays: email each user the open contacts nobody has touched for 14+ days
// and their overdue follow-ups. Only real data from the CRM; nothing is sent
// when there is nothing to do. Users turn it off on the Kişiler page.
import { createClient } from "@supabase/supabase-js";

const { SUPABASE_URL, SUPABASE_SECRET_KEY, RESEND_API_KEY, DRY_RUN } = process.env;
if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) throw new Error("Supabase env missing");
if (!RESEND_API_KEY && !DRY_RUN) throw new Error("RESEND_API_KEY missing");

const APP = "https://app.dijivizit.com";
const STALE_DAYS = 14;
const MAX_ITEMS = 10;
const OPEN = ["new", "contacted", "qualified", "meeting", "proposal"];
const STAGE_TR = {
  new: "Yeni",
  contacted: "İletişime geçildi",
  qualified: "Nitelikli",
  meeting: "Görüşme",
  proposal: "Teklif",
};
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date());
const staleBefore = new Date(Date.now() - STALE_DAYS * 86400000).toISOString();
const db = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const money = (n) =>
  n ? `${new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 }).format(n)} TL` : "";
const daysAgo = (iso) => Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 86400000));
const font = "font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;";

const { data: owners, error } = await db
  .from("profiles")
  .select("id, full_name")
  .eq("weekly_digest", true)
  .limit(5000);
if (error) throw new Error(`profiles query failed: ${error.message}`);

let sent = 0;
for (const owner of owners ?? []) {
  const [{ data: contacts }, { data: pending }] = await Promise.all([
    db
      .from("contacts")
      .select("id, full_name, company, stage, deal_value, created_at, last_interaction_at")
      .eq("profile_id", owner.id)
      .in("stage", OPEN)
      .limit(2000),
    db
      .from("follow_ups")
      .select("contact_id, due_on, note, contacts(full_name)")
      .eq("profile_id", owner.id)
      .is("done_at", null)
      .limit(2000),
  ]);
  const scheduled = new Set(
    (pending ?? []).filter((f) => f.due_on >= today).map((f) => f.contact_id),
  );
  const overdue = (pending ?? [])
    .filter((f) => f.due_on < today)
    .sort((a, b) => a.due_on.localeCompare(b.due_on))
    .slice(0, MAX_ITEMS);
  const stale = (contacts ?? [])
    .filter((c) => (c.last_interaction_at ?? c.created_at) < staleBefore && !scheduled.has(c.id))
    .sort(
      (a, b) =>
        (b.deal_value ?? 0) - (a.deal_value ?? 0) ||
        (a.last_interaction_at ?? a.created_at).localeCompare(
          b.last_interaction_at ?? b.created_at,
        ),
    );
  if (!stale.length && !overdue.length) continue;

  const { data: auth } = await db.auth.admin.getUserById(owner.id);
  const email = auth?.user?.email;
  if (!email) continue;
  const first = owner.full_name?.trim().split(/\s+/)[0];

  const row = (inner) =>
    `<tr><td style="padding:12px 0;border-bottom:1px solid #e5e5e5;${font}">${inner}</td></tr>`;
  const staleHtml = stale
    .slice(0, MAX_ITEMS)
    .map((c) =>
      row(`<div style="font-size:15px;font-weight:600;color:#0a0a0a;">${esc(c.full_name)}${c.company ? ` <span style="font-weight:400;color:#737373;">· ${esc(c.company)}</span>` : ""}</div>
<div style="font-size:13px;color:#525252;margin-top:3px;">${esc(STAGE_TR[c.stage] ?? "")}${c.deal_value ? ` · ${esc(money(c.deal_value))}` : ""} · ${daysAgo(c.last_interaction_at ?? c.created_at)} gündür işlem yok · <a href="${APP}/dashboard/contacts/${c.id}" style="color:#0a0a0a;">Aç</a></div>`),
    )
    .join("");
  const overdueHtml = overdue
    .map((f) =>
      row(`<div style="font-size:15px;font-weight:600;color:#0a0a0a;">${esc(f.contacts?.full_name)}</div>
<div style="font-size:13px;color:#b45309;margin-top:3px;">Hatırlatma ${esc(f.due_on.split("-").reverse().join("."))} günündeydi${f.note ? ` · <span style="color:#525252;">${esc(f.note)}</span>` : ""} · <a href="${APP}/dashboard/contacts/${f.contact_id}" style="color:#0a0a0a;">Aç</a></div>`),
    )
    .join("");
  const more = stale.length > MAX_ITEMS ? stale.length - MAX_ITEMS : 0;

  const section = (title, body) =>
    body
      ? `<h2 style="margin:24px 0 4px;${font}font-size:16px;color:#0a0a0a;">${title}</h2><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${body}</table>`
      : "";
  const html = `<!doctype html><html lang="tr"><body style="margin:0;background:#fafafa;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:40px 16px;">
<table role="presentation" width="100%" style="max-width:560px;background:#fff;border:1px solid #e5e5e5;border-radius:12px;" cellpadding="0" cellspacing="0"><tr><td style="padding:32px 24px;">
<h1 style="margin:0 0 8px;${font}font-size:22px;color:#0a0a0a;">${first ? `Günaydın ${esc(first)},` : "Günaydın,"}</h1>
<p style="margin:0;${font}font-size:15px;line-height:1.6;color:#737373;">Bu hafta unutulmaması gerekenler.</p>
${section("Geciken hatırlatmalar", overdueHtml)}
${section(`${STALE_DAYS}+ gündür dokunulmayan açık kişiler`, staleHtml)}
${more ? `<p style="margin:12px 0 0;${font}font-size:13px;color:#737373;">ve ${more} kişi daha. <a href="${APP}/dashboard/contacts?gorunum=kanban" style="color:#0a0a0a;">Satış hattını aç</a></p>` : ""}
<p style="margin:24px 0 0;${font}font-size:12px;color:#a3a3a3;">Bu e-postayı her pazartesi alırsın. <a href="${APP}/dashboard/contacts#haftalik-ozet" style="color:#a3a3a3;">Kapatmak için Kişiler sayfasındaki ayarı kullan.</a></p>
</td></tr></table></td></tr></table></body></html>`;
  const text = [
    ...overdue.map((f) => `- Geciken: ${f.contacts?.full_name} (${f.due_on})`),
    ...stale.slice(0, MAX_ITEMS).map((c) => `- ${c.full_name}: ${APP}/dashboard/contacts/${c.id}`),
  ].join("\n");
  const count = stale.length + overdue.length;
  const subject =
    overdue.length > 0
      ? `${overdue.length} geciken takip, ${stale.length} unutulan kişi`
      : `Bu hafta ${count} kişiye dönmeyi unutma`;

  if (DRY_RUN) {
    console.log(
      `[dry] owner ${owner.id.slice(0, 8)}: ${overdue.length} overdue, ${stale.length} stale`,
    );
    continue;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Dijivizit <merhaba@dijivizit.com>",
      to: email,
      subject,
      html,
      text: `Bu hafta unutulmaması gerekenler:\n${text}`,
    }),
  });
  if (!res.ok) console.error(`Resend failed for owner ${owner.id.slice(0, 8)}: ${res.status}`);
  else sent += 1;
}
console.log(`sent ${sent} weekly digests (${today})`);
