import { describe, expect, it } from "vitest";

import { formatMoney, parseMoney, summarizePipeline } from "@/lib/contacts/pipeline";
import { DEFAULT_TEMPLATES, fillTemplate } from "@/lib/contacts/templates";

describe("summarizePipeline", () => {
  it("counts stages, open and won value, and rates", () => {
    const s = summarizePipeline([
      { stage: "new", deal_value: 1000 },
      { stage: "proposal", deal_value: 2500.5 },
      { stage: "won", deal_value: 4000 },
      { stage: "lost", deal_value: 9000 },
      { stage: "won", deal_value: null },
    ]);
    expect(s.counts.new).toBe(1);
    expect(s.counts.won).toBe(2);
    expect(s.openValue).toBe(3500.5);
    expect(s.wonValue).toBe(4000);
    expect(s.winRate).toBeCloseTo(2 / 3);
    expect(s.conversionRate).toBeCloseTo(2 / 5);
    expect(s.total).toBe(5);
  });

  it("has no rates before anything is decided", () => {
    const s = summarizePipeline([{ stage: "new", deal_value: null }]);
    expect(s.winRate).toBeNull();
    expect(summarizePipeline([]).conversionRate).toBeNull();
  });

  it("ignores unknown stages", () => {
    expect(summarizePipeline([{ stage: "bogus", deal_value: 5 }]).openValue).toBe(0);
  });
});

describe("money", () => {
  it("parses Turkish amounts", () => {
    expect(parseMoney("12.500")).toBe(12500);
    expect(parseMoney("12.500,50")).toBe(12500.5);
    expect(parseMoney("1.250.000 TL")).toBe(1250000);
    expect(parseMoney("799")).toBe(799);
    expect(parseMoney("  ")).toBeNull();
    expect(parseMoney("abc")).toBe("invalid");
    expect(parseMoney("-5")).toBe("invalid");
  });

  it("formats lira", () => {
    expect(formatMoney(12500)).toBe("12.500 TL");
    expect(formatMoney(2500.5)).toBe("2.500,50 TL");
  });
});

describe("fillTemplate", () => {
  const ctx = {
    contactName: "Mehmet Yılmaz",
    company: "Yılmaz Mobilya",
    ownerName: "Görkem Sönmez",
    cardUrl: "https://dijivizit.com/p/abc",
  };

  it("fills every known variable", () => {
    expect(fillTemplate("Merhaba {ad} ({adsoyad}), {sirket}. {benim_adim} {kartim}", ctx)).toBe(
      "Merhaba Mehmet (Mehmet Yılmaz), Yılmaz Mobilya. Görkem Sönmez https://dijivizit.com/p/abc",
    );
  });

  it("keeps unknown variables and falls back for a missing company", () => {
    expect(fillTemplate("{selam} {sirket}", { ...ctx, company: null })).toBe("{selam} firmanız");
  });

  it("fills every default template without leftovers", () => {
    for (const tpl of DEFAULT_TEMPLATES) {
      expect(fillTemplate(tpl.body, ctx)).not.toMatch(/\{\w+\}/);
    }
  });
});

import { parseVoiceNote } from "@/lib/contacts/voice-note";

describe("parseVoiceNote", () => {
  const today = "2026-12-17";
  it("reads a well-formed answer and normalises tags", () => {
    const v = parseVoiceNote(
      `Sure:\n{"summary":"Mehmet Bey ile fuarda tanışıldı.","details":["Katalog istedi"],"tags":["#Mobilya","Fuar Ziyareti"],"followUp":{"dueOn":"2026-12-19","task":"Ara"},"stage":"qualified","whatsappDraft":"Merhaba Mehmet Bey"}`,
      today,
    );
    expect(v?.tags).toEqual(["mobilya", "fuar-ziyareti"]);
    expect(v?.followUp).toEqual({ dueOn: "2026-12-19", task: "Ara" });
    expect(v?.stage).toBe("qualified");
  });
  it("drops past follow-ups and unknown stages", () => {
    const v = parseVoiceNote(
      `{"summary":"x","details":[],"tags":[],"followUp":{"dueOn":"2026-12-01","task":"Ara"},"stage":"bogus","whatsappDraft":""}`,
      today,
    );
    expect(v?.followUp).toBeNull();
    expect(v?.stage).toBeNull();
  });
  it("returns null for garbage", () => {
    expect(parseVoiceNote("no json here", today)).toBeNull();
    expect(parseVoiceNote(`{"summary":""}`, today)).toBeNull();
  });
});
