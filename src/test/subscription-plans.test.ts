import { describe, expect, it } from "vitest";
import { subscriptionPlans } from "@/lib/subscription-plans";

describe("Subscription prices in BDT", () => {
  it("offers one month for Tk 99", () => {
    expect(subscriptionPlans.find((plan) => plan.months === 1)?.price).toBe(99);
  });
  it("offers six months for Tk 499 total", () => {
    expect(subscriptionPlans.find((plan) => plan.months === 6)?.price).toBe(499);
  });
  it("offers one year for Tk 899 total", () => {
    expect(subscriptionPlans.find((plan) => plan.months === 12)?.price).toBe(899);
  });
});