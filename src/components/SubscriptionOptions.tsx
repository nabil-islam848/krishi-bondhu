import { useState } from "react";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useLang } from "@/lib/i18n";
import { subscriptionPlans, type SubscriptionPlan } from "@/lib/subscription-plans";

export function SubscriptionOptions() {
  const { lang, t } = useLang();
  const [selected, setSelected] = useState<SubscriptionPlan | null>(null);
  const amount = (price: number) => new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-BD").format(price);

  return (
    <section className="mt-8 border-t pt-8" aria-labelledby="subscription-heading">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="subscription-heading" className="text-xl font-bold">{t("Subscription", "সাবস্ক্রিপশন")}</h2>
        <span className="text-sm text-muted-foreground">{t("Demo · Payments not available yet", "ডেমো · পেমেন্ট এখনো চালু হয়নি")}</span>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {subscriptionPlans.map((plan) => (
          <div key={plan.id} className="flex flex-col rounded-lg border bg-card p-5">
            <div className="flex items-center gap-2 font-semibold"><CalendarDays className="h-5 w-5 text-primary" />{t(plan.label[0], plan.label[1])}</div>
            <p className="mt-4 text-3xl font-bold text-primary">৳{amount(plan.price)}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t("Total for this period", "পুরো মেয়াদের মোট মূল্য")}</p>
            <Button className="mt-5 w-full" variant="outline" onClick={() => setSelected(plan)}>
              {t("Choose plan", "প্যাকেজ বাছাই করুন")}<ArrowRight />
            </Button>
          </div>
        ))}
      </div>
      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="max-w-[calc(100%-2rem)] sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t("Selected subscription", "বাছাই করা সাবস্ক্রিপশন")}</DialogTitle>
            <DialogDescription>{t("Payments are not set up yet. This demo does not charge money or activate a subscription.", "পেমেন্ট এখনো চালু হয়নি। এই ডেমোতে টাকা কাটা বা সাবস্ক্রিপশন চালু করা হবে না।")}</DialogDescription>
          </DialogHeader>
          {selected && <p className="text-xl font-bold">{t(selected.label[0], selected.label[1])} · ৳{amount(selected.price)}</p>}
          <Button onClick={() => setSelected(null)}>{t("Close", "বন্ধ করুন")}</Button>
        </DialogContent>
      </Dialog>
    </section>
  );
}