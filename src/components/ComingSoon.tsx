import { useState } from "react";
import { BellRing, Hourglass } from "lucide-react";
import { toast } from "sonner";
import { useLang } from "@/lib/i18n";

export function ComingSoon({
  title,
  sub,
  items,
}: {
  title: [string, string];
  sub: [string, string];
  items: [string, string][];
}) {
  const { t } = useLang();
  const [email, setEmail] = useState("");
  return (
    <section className="rounded-2xl border-2 border-dashed border-primary/40 bg-secondary p-6">
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">
          <Hourglass className="h-3.5 w-3.5" />
          {t("Coming soon…", "শীঘ্রই আসছে")}
        </span>
        <h2 className="text-xl font-bold">{t(title[0], title[1])}</h2>
      </div>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{t(sub[0], sub[1])}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map(([en, bn]) => (
          <li key={en} className="rounded-full border bg-card px-3 py-1 text-xs font-medium">{t(en, bn)}</li>
        ))}
      </ul>
      <form
        className="mt-5 flex flex-col gap-2 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          toast.success(t("We'll notify you at launch (demo)", "শুরু হলে আপনাকে জানানো হবে (ডেমো)"));
          setEmail("");
        }}
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("your@email.com", "আপনার ইমেইল")}
          aria-label={t("Email for launch notice", "ইমেইল")}
          className="w-full rounded-xl border bg-card px-4 py-2.5 outline-hidden focus:border-primary"
        />
        <button type="submit" className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary px-5 py-2.5 font-semibold text-primary-foreground">
          <BellRing className="h-4 w-4" />
          {t("Notify me", "জানিয়ে দিন")}
        </button>
      </form>
      <p className="mt-2 text-xs text-muted-foreground">{t("Demo prototype — no email is sent.", "ডেমো প্রোটোটাইপ — কোনো ইমেইল পাঠানো হয় না")}</p>
    </section>
  );
}
