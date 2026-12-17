/**
 * Contact import: CSV (Google, Outlook, iPhone exports, Excel, our own export) and vCard.
 * Pure functions, run in the browser; the server re-validates every row.
 */

export type ImportField =
  "fullName" | "firstName" | "lastName" | "phone" | "email" | "company" | "title";

export type ImportRow = {
  fullName: string;
  phone: string;
  email: string;
  company: string;
  title: string;
};

export const IMPORT_MAX_ROWS = 1000;
export const IMPORT_MAX_BYTES = 2 * 1024 * 1024;

/** Lower-case, Turkish-aware, without punctuation, for header matching. */
function norm(header: string): string {
  return header
    .replace(/^\uFEFF/, "")
    .toLocaleLowerCase("tr-TR")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Header aliases, normalized. First match per field wins. */
const ALIASES: Record<ImportField, string[]> = {
  fullName: [
    "ad soyad",
    "adi soyadi",
    "isim soyisim",
    "full name",
    "name",
    "display name",
    "kisi",
    "ad",
  ],
  firstName: ["first name", "given name", "isim", "adi"],
  lastName: ["last name", "family name", "surname", "soyad", "soyadi", "soyisim"],
  phone: [
    "telefon",
    "cep",
    "cep telefonu",
    "gsm",
    "phone",
    "mobile phone",
    "mobile",
    "phone 1 value",
    "primary phone",
    "business phone",
    "home phone",
    "telefon numarasi",
  ],
  email: [
    "e posta",
    "eposta",
    "email",
    "e mail",
    "mail",
    "e mail address",
    "email address",
    "e mail 1 value",
  ],
  company: [
    "sirket",
    "firma",
    "kurum",
    "company",
    "organization",
    "organization 1 name",
    "organization name",
  ],
  title: ["unvan", "gorev", "pozisyon", "title", "job title", "organization 1 title"],
};

/** Best-guess column index per field, or -1. */
export function guessMapping(headers: string[]): Record<ImportField, number> {
  const normalized = headers.map(norm);
  const used = new Set<number>();
  const out = {} as Record<ImportField, number>;
  // Specific fields before the loose "ad"/"name" aliases.
  const order: ImportField[] = [
    "email",
    "phone",
    "company",
    "title",
    "lastName",
    "firstName",
    "fullName",
  ];
  for (const field of order) {
    let idx = -1;
    for (const alias of ALIASES[field]) {
      idx = normalized.findIndex((h, i) => !used.has(i) && h === alias);
      if (idx !== -1) break;
    }
    if (idx === -1) {
      for (const alias of ALIASES[field]) {
        if (alias.length < 5) continue;
        idx = normalized.findIndex((h, i) => !used.has(i) && h.startsWith(alias));
        if (idx !== -1) break;
      }
    }
    if (idx !== -1) used.add(idx);
    out[field] = idx;
  }
  return out;
}

/** RFC 4180-ish CSV parser; detects `;`, `,` or tab from the first line. */
export function parseCsv(text: string): string[][] {
  const src = text.replace(/^\uFEFF/, "");
  const firstLine = src.slice(0, src.search(/\r?\n/) === -1 ? undefined : src.search(/\r?\n/));
  const counts = [";", ",", "\t"].map((d) => [d, firstLine.split(d).length] as const);
  const sep = counts.sort((a, b) => b[1] - a[1])[0]?.[0] ?? ",";

  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          cell += '"';
          i++;
        } else quoted = false;
      } else cell += ch;
      continue;
    }
    if (ch === '"' && cell === "") quoted = true;
    else if (ch === sep) {
      row.push(cell);
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && src[i + 1] === "\n") i++;
      row.push(cell);
      if (row.some((c) => c.trim())) rows.push(row);
      row = [];
      cell = "";
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((c) => c.trim())) rows.push(row);
  return rows;
}

export function rowsFromCsv(table: string[][], mapping: Record<ImportField, number>): ImportRow[] {
  const get = (r: string[], i: number) => (i >= 0 ? (r[i] ?? "").trim() : "");
  // "Ad" + "Soyad" columns: the name column holds only the first name.
  const first =
    mapping.firstName >= 0 ? mapping.firstName : mapping.lastName >= 0 ? mapping.fullName : -1;
  const full = mapping.firstName < 0 && mapping.lastName >= 0 ? -1 : mapping.fullName;
  return table.slice(1).map((r) => {
    const joined = [get(r, first), get(r, mapping.lastName)].filter(Boolean).join(" ");
    return {
      fullName: get(r, full) || joined,
      phone: get(r, mapping.phone),
      email: get(r, mapping.email),
      company: get(r, mapping.company),
      title: get(r, mapping.title),
    };
  });
}

function unescapeVcard(value: string): string {
  return value
    .replace(/\\n/gi, " ")
    .replace(/\\([,;\\])/g, "$1")
    .trim();
}

/** vCard 2.1 / 3.0 / 4.0, one or many cards; takes the first phone and e-mail. */
export function parseVcards(text: string): ImportRow[] {
  // Unfold continuation lines (RFC 6350 §3.2) and quoted-printable soft breaks.
  const unfolded = text
    .replace(/\r\n/g, "\n")
    .replace(/\n[ \t]/g, "")
    .replace(/=\n/g, "");
  const out: ImportRow[] = [];
  for (const block of unfolded.split(/BEGIN:VCARD/i).slice(1)) {
    const row: ImportRow = { fullName: "", phone: "", email: "", company: "", title: "" };
    let structured = "";
    for (const line of block.split("\n")) {
      const colon = line.indexOf(":");
      if (colon === -1) continue;
      const key = line.slice(0, colon).split(";")[0]?.split(".").pop()?.toUpperCase() ?? "";
      const params = line.slice(0, colon).toUpperCase();
      let value = line.slice(colon + 1);
      if (params.includes("QUOTED-PRINTABLE")) {
        try {
          value = decodeURIComponent(value.replace(/=([0-9A-F]{2})/gi, "%$1"));
        } catch {
          /* keep raw */
        }
      }
      if (key === "FN" && !row.fullName) row.fullName = unescapeVcard(value);
      else if (key === "N" && !structured) {
        const [last = "", first = "", middle = ""] = value.split(";").map(unescapeVcard);
        structured = [first, middle, last].filter(Boolean).join(" ");
      } else if (key === "TEL" && !row.phone) row.phone = value.replace(/^tel:/i, "").trim();
      else if (key === "EMAIL" && !row.email) row.email = value.trim();
      else if (key === "ORG" && !row.company)
        row.company = unescapeVcard(value.split(";")[0] ?? "");
      else if (key === "TITLE" && !row.title) row.title = unescapeVcard(value);
    }
    if (!row.fullName) row.fullName = structured;
    out.push(row);
  }
  return out;
}

/** Key used to skip people already in the list: e-mail, else phone digits. */
export function dedupeKeys(row: { email?: string | null; phone?: string | null }): string[] {
  const keys: string[] = [];
  if (row.email) keys.push(`e:${row.email.trim().toLowerCase()}`);
  const digits = (row.phone ?? "").replace(/\D/g, "").slice(-10);
  if (digits.length === 10) keys.push(`p:${digits}`);
  return keys;
}
