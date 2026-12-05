import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { CloudSun, Droplets, Wind, Sprout, AlertTriangle, ScanLine, Camera, LogOut } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/components/SiteLayout";
import { photos } from "@/lib/crop-photos";
import { Button } from "@/components/ui/button";
import { SubscriptionOptions } from "@/components/SubscriptionOptions";

export const Route = createFileRoute("/dashboard")({
  head: () => pageHead("Farmer Dashboard — Krishi Bondhu", "Your crops, field health and recent scans at a glance."),
  component: Dashboard,
});

const crops = [
  { en: "Boro Rice", bn: "বোরো ধান", area: "2.5", stage: ["Flowering", "ফুল আসা"] as [string, string], health: 72, day: 68, photo: photos.rice },
  { en: "Potato", bn: "আলু", area: "1.0", stage: ["Tuber growth", "কন্দ বৃদ্ধি"] as [string, string], health: 91, day: 54, photo: photos.potato },
  { en: "Tomato", bn: "টমেটো", area: "0.5", stage: ["Fruiting", "ফল ধরা"] as [string, string], health: 58, day: 80, photo: photos.tomato },
];

const trend = [
  { key: "rice", color: "oklch(0.52 0.14 150)", data: [88, 85, 80, 78, 75, 72] },
  { key: "potato", color: "oklch(0.7 0.15 75)", data: [80, 83, 86, 88, 90, 91] },
  { key: "tomato", color: "oklch(0.6 0.2 25)", data: [82, 76, 70, 66, 61, 58] },
];

function Dashboard() {
  const { t } = useLang();
  const navigate = useNavigate();
  const [sel, setSel] = useState(0);
  const c = crops[sel] ?? crops[0]!;
  const week = [40, 55, 48, 70, 62, 85, 74];
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-muted-foreground">{t("Good morning,", "শুভ সকাল,")}</p><h1 className="text-3xl font-bold">{t("Abdul Karim 👋", "আব্দুল করিম 👋")}</h1><p className="text-sm text-muted-foreground">{t("Mymensingh · 4 acres", "ময়মনসিংহ · ৪ একর")}</p></div>
        <Link to="/detect" className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-soft"><Camera className="h-5 w-5" />{t("New scan", "নতুন পরীক্ষা")}</Link>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[[Sprout, "Active crops", "চলমান ফসল", "3"], [ScanLine, "Scans this month", "এ মাসে পরীক্ষা", "18"], [AlertTriangle, "Alerts", "সতর্কতা", "2"], [Droplets, "Soil moisture", "মাটির আর্দ্রতা", "64%"]].map(([I, en, bn, v]) => {
          const Icon = I as typeof Sprout;
          return <div key={en as string} className="rounded-2xl border bg-card p-5"><Icon className="h-6 w-6 text-primary" /><p className="mt-3 text-3xl font-bold">{v as string}</p><p className="text-sm text-muted-foreground">{t(en as string, bn as string)}</p></div>;
        })}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border bg-card p-6 lg:col-span-2">
          <h2 className="text-xl font-bold">{t("My crops", "আমার ফসল")}</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {crops.map((x, i) => (
              <Button key={x.en} variant={i === sel ? "default" : "outline"} onClick={() => setSel(i)} className="h-auto gap-2 px-3 py-2"><img src={x.photo.url} alt="" className="h-7 w-7 shrink-0 rounded object-cover" />{t(x.en, x.bn)}</Button>
            ))}
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="overflow-hidden rounded-2xl bg-accent">
              <img src={c.photo.url} alt={t(c.en, c.bn)} className="h-56 w-full object-cover" />
            </div>
            <dl className="grid grid-cols-2 gap-4">
              <div><dt className="text-sm text-muted-foreground">{t("Area", "জমি")}</dt><dd className="text-lg font-bold">{c.area} {t("acres", "একর")}</dd></div>
              <div><dt className="text-sm text-muted-foreground">{t("Stage", "পর্যায়")}</dt><dd className="text-lg font-bold">{t(c.stage[0], c.stage[1])}</dd></div>
              <div><dt className="text-sm text-muted-foreground">{t("Day", "দিন")}</dt><dd className="text-lg font-bold">{c.day}</dd></div>
              <div><dt className="text-sm text-muted-foreground">{t("Health", "স্বাস্থ্য")}</dt><dd className={`text-lg font-bold ${c.health < 65 ? "text-destructive" : "text-success"}`}>{c.health}%</dd></div>
              <div className="col-span-2 h-3 rounded-full bg-muted"><div className={`h-3 rounded-full ${c.health < 65 ? "bg-destructive" : "bg-success"}`} style={{ width: `${c.health}%` }} /></div>
            </dl>
          </div>
        </div>
        <div className="rounded-2xl bg-hero p-6 text-primary-foreground">
          <h2 className="text-xl font-bold">{t("Today's weather", "আজকের আবহাওয়া")}</h2>
          <div className="mt-4 flex items-center gap-4"><CloudSun className="h-14 w-14" /><p className="text-5xl font-extrabold">29°</p></div>
          <p className="mt-2 opacity-90">{t("Partly cloudy", "আংশিক মেঘলা")}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-background/15 p-3"><Droplets className="h-4 w-4" />{t("Humidity", "আর্দ্রতা")} 82%</div>
            <div className="rounded-xl bg-background/15 p-3"><Wind className="h-4 w-4" />{t("Wind", "বাতাস")} 8 km/h</div>
          </div>
          <p className="mt-5 rounded-xl bg-background/15 p-3 text-sm">⚠️ {t("High humidity — blast risk for rice. Inspect leaves.", "উচ্চ আর্দ্রতা — ধানে ব্লাস্টের ঝুঁকি। পাতা পরীক্ষা করুন।")}</p>
        </div>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border bg-card p-6">
          <h2 className="text-xl font-bold">{t("Field health this week", "এ সপ্তাহের মাঠের স্বাস্থ্য")}</h2>
          <div className="mt-6 flex h-40 items-end gap-3">
            {week.map((v, i) => <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><div className="w-full rounded-t-lg bg-primary/80" style={{ height: `${v}%` }} /><span className="text-xs text-muted-foreground">{["S", "M", "T", "W", "T", "F", "S"][i]}</span></div>)}
          </div>
          <h3 className="mt-8 font-bold">{t("Crop health trend (last 6 weeks)", "ফসলের স্বাস্থ্যের প্রবণতা (গত ৬ সপ্তাহ)")}</h3>
          <svg viewBox="0 0 300 120" className="mt-3 w-full" role="img" aria-label={t("Crop health graph", "ফসলের স্বাস্থ্যের গ্রাফ")}>
            {[0, 50, 100].map((g) => <line key={g} x1="20" x2="295" y1={110 - g} y2={110 - g} className="stroke-border" strokeDasharray="3 3" />)}
            {[0, 50, 100].map((g) => <text key={g} x="0" y={114 - g} className="fill-muted-foreground" fontSize="9">{g}</text>)}
            {trend.map((tr) => <polyline key={tr.key} fill="none" stroke={tr.color} strokeWidth="2.5" strokeLinejoin="round" points={tr.data.map((v, i) => `${20 + i * 55},${110 - v}`).join(" ")} />)}
          </svg>
          <div className="mt-2 flex flex-wrap gap-4 text-xs">
            {trend.map((tr, i) => <span key={tr.key} className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: tr.color }} />{t(crops[i]!.en, crops[i]!.bn)} · {tr.data[tr.data.length - 1]}%</span>)}
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-6">
          <h2 className="text-xl font-bold">{t("Recent scans", "সাম্প্রতিক পরীক্ষা")}</h2>
          <ul className="mt-4 divide-y">
            {([[photos.blast, "Rice Blast", "ধানের ব্লাস্ট", "94%", true], [photos.potato, "Healthy", "সুস্থ", "97%", false], [photos.tomato, "Leaf Curl Virus", "পাতা কোঁকড়ানো", "88%", true]] as const).map(([photo, en, bn, p, bad]) => (
              <li key={en as string} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
                <Link to="/result" className="flex min-w-0 items-center gap-3"><img src={photo.url} alt="" className="h-10 w-10 shrink-0 rounded-lg object-cover" /><span className="truncate font-medium">{t(en, bn)}</span></Link>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${bad ? "bg-destructive/10 text-destructive" : "bg-accent text-accent-foreground"}`}>{p as string}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <SubscriptionOptions />
      <div className="mt-6 flex justify-center sm:justify-start">
        <button
          onClick={() => {
            toast(t("Logged out (demo) — no account is stored", "লগ আউট (ডেমো) — কোনো একাউনট সঙরকক্ষত হয় না"));
            navigate({ to: "/" });
          }}
          className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 font-semibold text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <LogOut className="h-5 w-5" />
          {t("Log out", "লগ আউট")}
        </button>
      </div>
    </div>
  );
}
