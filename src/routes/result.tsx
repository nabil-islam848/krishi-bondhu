import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, AlertTriangle, Volume2, Share2, RotateCcw, Phone } from "lucide-react";
import { toast } from "sonner";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/components/SiteLayout";

export const Route = createFileRoute("/result")({
  head: () => pageHead("Detection Result — Krishi Bondhu", "Sample disease result with confidence and treatment."),
  component: Result,
});

function Result() {
  const { t } = useLang();
  const [tab, setTab] = useState<"chem" | "org" | "prev">("chem");
  const [done, setDone] = useState<number[]>([]);
  const tabs = {
    chem: [["Spray Tricyclazole 75WP at 0.6 g per litre of water.", "প্রতি লিটার পানিতে ০.৬ গ্রাম ট্রাইসাইক্লাজল ৭৫ডব্লিউপি স্প্রে করুন।"], ["Repeat after 7–10 days if spots remain.", "দাগ থাকলে ৭–১০ দিন পর আবার দিন।"], ["Spray in the afternoon, avoid rain.", "বিকেলে স্প্রে করুন, বৃষ্টি এড়িয়ে চলুন।"]],
    org: [["Apply neem leaf extract (5%).", "নিমপাতার নির্যাস (৫%) প্রয়োগ করুন।"], ["Use ash on affected patches.", "আক্রান্ত অংশে ছাই ছিটান।"], ["Remove and burn infected leaves.", "আক্রান্ত পাতা তুলে পুড়িয়ে ফেলুন।"]],
    prev: [["Avoid excess urea fertilizer.", "অতিরিক্ত ইউরিয়া সার দেবেন না।"], ["Keep standing water in the field.", "জমিতে পানি ধরে রাখুন।"], ["Grow resistant varieties (BRRI dhan 28, 88).", "প্রতিরোধী জাত (ব্রি ধান ২৮, ৮৮) চাষ করুন।"]],
  } as const;
  const others = [["Brown Spot", "বাদামি দাগ", 4], ["Sheath Blight", "খোল পোড়া", 2]] as const;
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link to="/detect" className="inline-flex items-center gap-2 text-sm font-medium text-primary"><RotateCcw className="h-4 w-4" />{t("Scan another", "আরেকটি পরীক্ষা")}</Link>
      <div className="mt-4 grid gap-6 lg:grid-cols-5">
        <div className="rounded-2xl border bg-card p-6 lg:col-span-2">
          <div className="grid h-56 place-items-center rounded-2xl bg-accent text-8xl">🌾</div>
          <p className="mt-4 text-sm text-muted-foreground">{t("Crop", "ফসল")}: <b className="text-foreground">{t("Rice (Boro)", "ধান (বোরো)")}</b></p>
          <p className="text-sm text-muted-foreground">{t("Scanned", "পরীক্ষার সময়")}: <b className="text-foreground">{t("Today, 10:24 AM", "আজ, সকাল ১০:২৪")}</b></p>
        </div>
        <div className="rounded-2xl border bg-card p-6 lg:col-span-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-3 py-1 text-sm font-semibold text-destructive"><AlertTriangle className="h-4 w-4" />{t("Disease detected · High severity", "রোগ শনাক্ত · উচ্চ মাত্রা")}</span>
          <h1 className="mt-3 text-3xl font-extrabold">{t("Rice Blast", "ধানের ব্লাস্ট রোগ")}</h1>
          <p className="text-muted-foreground italic">Magnaporthe oryzae</p>
          <div className="mt-6">
            <div className="flex justify-between font-semibold"><span>{t("Confidence", "নির্ভরযোগ্যতা")}</span><span className="text-primary">94%</span></div>
            <div className="mt-2 h-4 rounded-full bg-muted"><div className="h-4 w-[94%] rounded-full bg-primary" /></div>
            <div className="mt-4 space-y-2 text-sm">
              {others.map(([en, bn, v]) => <div key={en} className="grid grid-cols-[8rem_1fr_2.5rem] items-center gap-3"><span className="text-muted-foreground">{t(en, bn)}</span><div className="h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-warning" style={{ width: `${v * 5}%` }} /></div><span>{v}%</span></div>)}
            </div>
          </div>
          <p className="mt-6 rounded-xl bg-secondary p-4 text-sm">{t("Symptoms: diamond-shaped grey spots with brown borders on leaves; neck may turn black.", "লক্ষণ: পাতায় বাদামি কিনারাসহ ধূসর মাকু আকৃতির দাগ; শীষের গোড়া কালো হতে পারে।")}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button onClick={() => toast(t("Playing audio advice (demo)", "অডিও পরামর্শ চলছে (ডেমো)"))} className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-medium hover:bg-accent"><Volume2 className="h-4 w-4" />{t("Listen", "শুনুন")}</button>
            <button onClick={() => toast.success(t("Report shared (demo)", "রিপোর্ট শেয়ার হয়েছে (ডেমো)"))} className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-medium hover:bg-accent"><Share2 className="h-4 w-4" />{t("Share", "শেয়ার")}</button>
            <button onClick={() => toast.success(t("Call request sent to agri officer (demo)", "কৃষি কর্মকর্তাকে অনুরোধ পাঠানো হয়েছে (ডেমো)"))} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 font-medium text-primary-foreground"><Phone className="h-4 w-4" />{t("Call expert", "বিশেষজ্ঞকে কল")}</button>
          </div>
        </div>
      </div>
      <div className="mt-6 rounded-2xl border bg-card p-6">
        <h2 className="text-2xl font-bold">{t("Treatment suggestions", "চিকিৎসা পরামর্শ")}</h2>
        <div className="mt-4 flex flex-wrap gap-2" role="tablist">
          {([["chem", "Chemical", "রাসায়নিক"], ["org", "Organic", "জৈব"], ["prev", "Prevention", "প্রতিরোধ"]] as const).map(([k, en, bn]) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-xl px-4 py-2 font-semibold ${tab === k ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-accent"}`}>{t(en, bn)}</button>
          ))}
        </div>
        <ul className="mt-5 space-y-3">
          {tabs[tab].map(([en, bn], i) => {
            const key = tab.length * 10 + i; const on = done.includes(key);
            return (
              <li key={en}><button onClick={() => setDone(on ? done.filter((d) => d !== key) : [...done, key])} className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left ${on ? "border-primary bg-accent" : ""}`}>
                <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${on ? "text-primary" : "text-muted-foreground"}`} /><span className={on ? "line-through opacity-70" : ""}>{t(en, bn)}</span></button></li>
            );
          })}
        </ul>
        <p className="mt-4 text-xs text-muted-foreground">{t("Tap a step to mark it done. Sample advice — consult your local agriculture officer.", "ধাপে চাপ দিয়ে সম্পন্ন চিহ্নিত করুন। নমুনা পরামর্শ — স্থানীয় কৃষি কর্মকর্তার পরামর্শ নিন।")}</p>
      </div>
    </div>
  );
}
