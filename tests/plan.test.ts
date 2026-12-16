import { describe, expect, it } from "vitest";

import { isProActive } from "@/lib/plan";
import { registerSchema } from "@/lib/validations/auth";

describe("isProActive", () => {
  const now = new Date("2026-12-17T00:00:00Z");
  it("is true for pro without end or with a future end", () => {
    expect(isProActive("pro", null, now)).toBe(true);
    expect(isProActive("pro", "2027-01-01T00:00:00Z", now)).toBe(true);
  });
  it("is false for free or an expired pro", () => {
    expect(isProActive("free", null, now)).toBe(false);
    expect(isProActive("pro", "2026-12-01T00:00:00Z", now)).toBe(false);
    expect(isProActive(undefined, undefined, now)).toBe(false);
  });
});

describe("register without an invitation (free plan)", () => {
  const base = {
    fullName: "Ayşe Yılmaz",
    email: "ayse@example.com",
    password: "Dijivizit123!",
    acceptTerms: "on",
  };
  it("accepts an empty or missing code", () => {
    const empty = registerSchema.safeParse({ ...base, invitationCode: "" });
    expect(empty.success && empty.data.invitationCode).toBe("");
    const missing = registerSchema.safeParse(base);
    expect(missing.success && missing.data.invitationCode).toBe("");
  });
  it("still uppercases a typed code", () => {
    const r = registerSchema.safeParse({ ...base, invitationCode: " diji-abcd-efgh-jkmn " });
    expect(r.success && r.data.invitationCode).toBe("DIJI-ABCD-EFGH-JKMN");
  });
});
