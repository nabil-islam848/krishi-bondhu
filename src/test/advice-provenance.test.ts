import { describe, expect, it } from "vitest";

import { diseases } from "@/lib/demo-data";
import { treatmentTabs } from "@/lib/advice";

const STATUSES = ["verified", "pending"];

describe("Treatment provenance", () => {
  it("gives every library disease a source note and an expert-review status", () => {
    expect(diseases.length).toBeGreaterThan(0);
    for (const d of diseases) {
      expect(d.source[0]?.trim()).not.toBe("");
      expect(d.source[1]?.trim()).not.toBe("");
      expect(STATUSES).toContain(d.review);
    }
  });

  it("gives every treatment step on the result page a source and a review status", () => {
    const steps = treatmentTabs.flatMap((t) => t.steps);
    expect(steps.length).toBeGreaterThan(0);
    for (const s of steps) {
      expect(s.source[0]?.trim()).not.toBe("");
      expect(s.source[1]?.trim()).not.toBe("");
      expect(STATUSES).toContain(s.review);
    }
  });

  it("leaves at least one step awaiting expert review", () => {
    const pending = treatmentTabs.flatMap((t) => t.steps).filter((s) => s.review === "pending");
    expect(pending.length).toBeGreaterThan(0);
  });
});
