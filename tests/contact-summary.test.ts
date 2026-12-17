import { describe, expect, it } from "vitest";

import { parseSummary, summaryPrompt } from "@/lib/contacts/summary";

describe("contact summary", () => {
  it("never puts contact details beyond first name in the prompt", () => {
    const p = summaryPrompt({
      firstName: "Mert",
      company: "Aydın Yapı",
      title: null,
      stage: "proposal",
      dealValue: 12500,
      metWhere: "Fuar",
      today: "2026-12-17",
      notes: [{ date: "2026-12-10", body: "Teklif istedi" }],
      followUps: [],
      events: [{ date: "2026-12-10", kind: "note_added" }],
    });
    expect(p).toContain("Mert");
    expect(p).toContain("12500");
    expect(p).not.toMatch(/@|\+90/);
  });

  it("parses fenced JSON and rejects junk", () => {
    expect(
      parseSummary(
        '```json\n{"summary":"Teklif aşamasında.","nextStep":"Cuma ara.","openQuestions":[]}\n```',
      ),
    ).toEqual({ summary: "Teklif aşamasında.", nextStep: "Cuma ara.", openQuestions: [] });
    expect(parseSummary("bilmiyorum")).toBeNull();
    expect(parseSummary('{"summary":""}')).toBeNull();
  });
});

describe("contact summary limits", () => {
  it("clips long answers instead of failing", () => {
    const long = "a".repeat(2000);
    const r = parseSummary(
      JSON.stringify({ summary: long, nextStep: "x", openQuestions: ["1", "2", "3", "4"] }),
    );
    expect(r?.summary.length).toBe(900);
    expect(r?.openQuestions).toHaveLength(3);
  });
});
