// Sends false-positive review requests for dijivizit.com to security vendors.
// Run via .github/workflows/fp-reports.yml (manual).
const { RESEND_API_KEY, DRY_RUN, ONLY } = process.env;
if (!RESEND_API_KEY && !DRY_RUN) throw new Error("RESEND_API_KEY missing");

const VENDORS = [
  ["Kaspersky", "newvirus@kaspersky.com"],
  ["Forcepoint ThreatSeeker", "suggest@forcepoint.com"],
  ["alphaMountain.ai", "support@alphamountain.ai"],
  ["CyRadar", "virustotal@cyradar.com"],
  ["Lionic", "support@lionic.com"],
  ["Bitdefender", "virus_submission@bitdefender.com"],
  ["Chong Lua Dao", "info@chongluadao.vn"],
  ["Gridinsoft", "legal@gridinsoft.com"],
];

const NOTES = {
  "Forcepoint ThreatSeeker":
    " We first wrote to you about this on 18 December 2026; the category is still Phishing and Other Frauds, so we kindly ask for a manual review.",
  Gridinsoft:
    " Your public report for the domain was last checked on 8 November 2026 and relies on third-party detections, nearly all of which have since been cleared.",
};

const body = (vendor) => `Hello ${vendor} team,

We are the owner of https://dijivizit.com (Dijivizit, a digital and NFC business card service operated by ASD Tasarim Ltd. Sti., Eskisehir, Turkiye). Our domain is currently flagged as phishing or suspicious by ${vendor} (seen on VirusTotal, rescanned on 28 December 2026).${NOTES[vendor] ?? ""}

We believe this is a false positive:
- The domain was previously used by an unrelated business card service. We acquired it and rebuilt the site from scratch. Old pages from the previous owner now return HTTP 410 Gone.
- The site hosts no downloads and collects no payment card data (payments are handled by Shopier, a licensed Turkish payment provider).
- Sign-in exists only on app.dijivizit.com, for our own customers' accounts.
- Company details, privacy policy (KVKK) and terms are published on the site.
- On that VirusTotal rescan, Forcepoint ThreatSeeker (Phishing) and Gridinsoft (Suspicious) were the only two negative verdicts. Google Search Console reports no security issues for the domain.

Please review and reclassify dijivizit.com and app.dijivizit.com as a legitimate business/software site.

Company: ASD Tasarim Ltd. Sti., Osmangazi Mah. Basin Sehitleri Cad. No:174, Odunpazari/Eskisehir, Turkiye
Contact: talep@dijivizit.com, +90 540 626 19 65

Thank you,
Gorkem Sonmez
Dijivizit`;

for (const [vendor, to] of VENDORS) {
  if (ONLY && vendor !== ONLY) continue;
  const msg = {
    from: "Dijivizit <talep@dijivizit.com>",
    to: [to],
    reply_to: "talep@dijivizit.com",
    subject: "False positive review request: dijivizit.com",
    text: body(vendor),
  };
  if (DRY_RUN) {
    console.log(`DRY ${vendor} -> ${to}`);
    continue;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(msg),
  });
  console.log(`${vendor} -> ${to}: ${res.status} ${await res.text()}`);
}
