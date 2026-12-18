// One-off: asks the Internet Archive to exclude the previous owner's captures
// of dijivizit.com. Run via .github/workflows/wayback-removal.yml (manual).
const { RESEND_API_KEY, DRY_RUN } = process.env;
if (!RESEND_API_KEY && !DRY_RUN) throw new Error("RESEND_API_KEY missing");

const text = `Hello Internet Archive team,

I am writing as the current owner of the domain dijivizit.com.

The domain previously belonged to an unrelated company (an Istanbul-based agency that ran a digital business card service under the same name). We acquired the domain in 2026 and relaunched it from scratch as Dijivizit, operated by ASD Tasarim Ltd. Sti. (Eskisehir, Turkiye). We have no relationship with the previous owner.

The archived captures of the previous owner's site, including their customers' personal business card pages (which contain names, phone numbers and bank account details of private individuals), are being confused with our business and our customers.

We kindly request that you exclude from the Wayback Machine all captures of dijivizit.com and its subdomains that were made before our relaunch in 2026, i.e. every capture showing the previous owner's website or its customers' pages. Captures of our current site may remain.

Ownership can be verified through the domain's DNS (Cloudflare) or by replying to this address, which is on the domain itself. We are happy to add a DNS TXT record or a file on the site if you need further proof.

Contact: talep@dijivizit.com, +90 540 626 19 65
ASD Tasarim Ltd. Sti., Osmangazi Mah. Basin Sehitleri Cad. No:174, Odunpazari/Eskisehir, Turkiye

Thank you,
Gorkem Sonmez
Dijivizit`;

const msg = {
  from: "Dijivizit <talep@dijivizit.com>",
  to: ["info@archive.org"],
  reply_to: "talep@dijivizit.com",
  subject: "Exclusion request for previous owner's captures: dijivizit.com",
  text,
};
if (DRY_RUN) console.log(text);
else {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(msg),
  });
  console.log(`archive.org: ${res.status} ${await res.text()}`);
}
