import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { dijiAiSystemPrompt } from "@/lib/diji-ai/knowledge";
import { shouldPassThroughOnMarketingHost } from "@/lib/hosts";

describe("Diji AI", () => {
  it("knows the live prices and plans", () => {
    const p = dijiAiSystemPrompt();
    expect(p).toContain("2.799 TL");
    expect(p).toContain("1.399 TL");
    expect(p).toContain("1.600 TL");
    expect(p).toContain("718,80 TL");
    expect(p).toContain("25 kişiye kadar");
    expect(p).toContain("UYDURMA");
  });

  it("is served on the marketing host", () => {
    expect(shouldPassThroughOnMarketingHost("/api/diji-ai")).toBe(true);
  });
});
