import { describe, expect, it } from "vitest";

import {
  dedupeKeys,
  guessMapping,
  parseCsv,
  parseVcards,
  rowsFromCsv,
} from "@/lib/contacts/import";

describe("contact import", () => {
  it("round-trips our own export (semicolon, BOM, quotes)", () => {
    const csv =
      '\uFEFFAd soyad;Telefon;E-posta;Şirket;Unvan;Nerede tanışıldı\r\n"Mert Aydın";0532 418 27 60;mert@aydin.com;"Aydın; Yapı";Müdür;Fuar\r\n';
    const table = parseCsv(csv);
    const rows = rowsFromCsv(table, guessMapping(table[0]!));
    expect(rows).toEqual([
      {
        fullName: "Mert Aydın",
        phone: "0532 418 27 60",
        email: "mert@aydin.com",
        company: "Aydın; Yapı",
        title: "Müdür",
      },
    ]);
  });

  it("reads Google Contacts CSV with first and last name", () => {
    const csv =
      "First Name,Middle Name,Last Name,E-mail 1 - Value,Phone 1 - Value,Organization 1 - Name,Organization 1 - Title\nZeynep,,Arslan,z@a.com,+90 555 111 22 33,Arslan Mimarlık,Mimar\n";
    const table = parseCsv(csv);
    const [row] = rowsFromCsv(table, guessMapping(table[0]!));
    expect(row).toMatchObject({
      fullName: "Zeynep Arslan",
      email: "z@a.com",
      phone: "+90 555 111 22 33",
      company: "Arslan Mimarlık",
      title: "Mimar",
    });
  });

  it("joins Turkish Ad + Soyad columns", () => {
    const table = parseCsv("Ad,Soyad,Cep\nCan,Özdemir,05551112233\n");
    const [row] = rowsFromCsv(table, guessMapping(table[0]!));
    expect(row?.fullName).toBe("Can Özdemir");
    expect(row?.phone).toBe("05551112233");
  });

  it("parses several vCards, folded lines and quoted-printable", () => {
    const vcf = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Kaya;Elif;;;",
      "FN:Elif Kaya",
      "ORG:Kaya Danış\\, Ltd;",
      "TEL;TYPE=CELL:+905321112233",
      "EMAIL;TYPE=INTERNET:elif@kaya.com",
      "END:VCARD",
      "BEGIN:VCARD",
      "VERSION:2.1",
      "N;CHARSET=UTF-8;ENCODING=QUOTED-PRINTABLE:=C3=96zt=C3=BCrk;Ali;;;",
      "TEL;CELL:0555",
      " 1234567",
      "END:VCARD",
    ].join("\r\n");
    const rows = parseVcards(vcf);
    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({ fullName: "Elif Kaya", company: "Kaya Danış, Ltd" });
    expect(rows[1]).toMatchObject({ fullName: "Ali Öztürk", phone: "05551234567" });
  });

  it("builds dedupe keys from e-mail and last 10 phone digits", () => {
    expect(dedupeKeys({ email: " A@B.com ", phone: "+90 532 111 22 33" })).toEqual([
      "e:a@b.com",
      "p:5321112233",
    ]);
    expect(dedupeKeys({ phone: "0532 111 22 33" })).toEqual(["p:5321112233"]);
  });
});
