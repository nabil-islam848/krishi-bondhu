export const subscriptionPlans = [
  { id: "monthly", months: 1, price: 99, label: ["1 month", "১ মাস"] },
  { id: "half-year", months: 6, price: 499, label: ["6 months", "৬ মাস"] },
  { id: "yearly", months: 12, price: 899, label: ["1 year", "১ বছর"] },
] as const;

export type SubscriptionPlan = (typeof subscriptionPlans)[number];