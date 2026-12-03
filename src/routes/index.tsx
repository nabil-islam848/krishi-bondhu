import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, Cpu, Pill, Sprout, ShieldCheck, Languages, Smartphone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/components/SiteLayout";
import riceBlastPhoto from "@/assets/rice-blast-leaf.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => pageHead("Krishi Bondhu — Fosholer shusthay, krishoker pashe", "AI-powered crop disease detection for Bangladeshi farmers."),
  component: Index,
});

function Index() {
  const { t } = useLang();
  const steps = [
    { icon: Camera, en: "Take a photo", bn: "ছবি তুলুন", den: "Snap the affected leaf with your phone.", dbn: "ফোনে আক্রান্ত পাতার ছবি তুলুন।" },
    { icon: Cpu, en: "AI analyses", bn: "এআই বিশ্লেষণ", den: "Our model identifies the disease in seconds.", dbn: "কয়েক সেকেন্ডে রোগ শনাক্ত হয়।" },
    { icon: Pill, en: "Get treatment", bn: "চিকিৎসা জানুন", den: "Clear, local remedies in Bangla.", dbn: "বাংলায় সহজ প্রতিকার।" },
  ];
  return (
    <>
      <section className="bg-hero text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-background/15 px-3 py-1 text-sm font-medium"><Sprout className="h-4 w-4" />{t("AI for Bangladeshi farmers", "বাংলাদেশের কৃষকের জন্য এআই")}</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">{t("Krishi Bondhu", "কৃষি বন্ধু")}</h1>
            <p className="mt-3 text-xl font-medium italic opacity-95">{t("Fosholer shusthay, krishoker pashe.", "ফসলের সুস্থতায়, কৃষকের পাশে।")}</p>
            <p className="mt-5 max-w-lg text-lg opacity-90">{t("Detect crop diseases from a single photo and get trusted treatment advice — fast, simple and in your own language.", "একটি ছবি দিয়েই ফসলের রোগ শনাক্ত করুন এবং নির্ভরযোগ্য চিকিৎসা পরামর্শ পান — দ্রুত, সহজ, নিজের ভাষায়।")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/detect" className="inline-flex items-center gap-2 rounded-xl bg-background px-6 py-3 font-semibold text-primary shadow-soft hover:opacity-90"><Camera className="h-5 w-5" />{t("Check my crop", "ফসল পরীক্ষা করুন")}</Link>
              <Link to="/dashboard" className="rounded-xl border border-primary-foreground/40 px-6 py-3 font-semibold hover:bg-background/10">{t("Open dashboard", "ড্যাশবোর্ড দেখুন")}</Link>
            </div>
          </div>
          <div className="rounded-3xl bg-background p-6 text-foreground shadow-soft">
            <div className="h-48 overflow-hidden rounded-2xl bg-accent">
              <img
                src={riceBlastPhoto.url}
                alt={t("Rice blast disease on a rice leaf", "ধানের পাতায় ব্লাস্ট রোগ")}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-5 flex items-center justify-between">
              <div><p className="text-sm text-muted-foreground">{t("Detected", "শনাক্ত")}</p><p className="text-xl font-bold">{t("Rice Blast", "ধানের ব্লাস্ট")}</p></div>
              <span className="rounded-full bg-primary px-3 py-1 text-sm font-bold text-primary-foreground">94%</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-muted"><div className="h-2 w-[94%] rounded-full bg-primary" /></div>
            <p className="mt-4 text-sm text-muted-foreground">{t("Treatment: Tricyclazole 0.6 g/L spray", "চিকিৎসা: ট্রাইসাইক্লাজল ০.৬ গ্রাম/লিটার স্প্রে")}</p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold">{t("How it works", "যেভাবে কাজ করে")}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.en} className="rounded-2xl border bg-card p-6 shadow-soft">
              <div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-primary"><s.icon /></span><span className="text-sm font-bold text-muted-foreground">0{i + 1}</span></div>
              <h3 className="mt-4 text-xl font-bold">{t(s.en, s.bn)}</h3>
              <p className="mt-1 text-muted-foreground">{t(s.den, s.dbn)}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {[["12+", "Crops supported", "ফসল সমর্থিত"], ["40+", "Diseases covered", "রোগের তথ্য"], ["92%", "Demo accuracy", "ডেমো নির্ভুলতা"], ["64", "Districts reached", "জেলায় পৌঁছানো"]].map(([n, en, bn]) => (
            <div key={en} className="rounded-2xl bg-card p-6 text-center"><p className="text-4xl font-extrabold text-primary">{n}</p><p className="mt-1 font-medium text-muted-foreground">{t(en!, bn!)}</p></div>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 md:grid-cols-3">
        {[[ShieldCheck, "Expert-verified advice", "বিশেষজ্ঞ যাচাইকৃত পরামর্শ"], [Languages, "Bangla & English", "বাংলা ও ইংরেজি"], [Smartphone, "Works on any device", "যেকোনো ফোনে চলে"]].map(([I, en, bn]) => {
          const Icon = I as typeof ShieldCheck;
          return <div key={en as string} className="flex items-center gap-4 rounded-2xl border p-5"><Icon className="h-8 w-8 shrink-0 text-primary" /><p className="text-lg font-semibold">{t(en as string, bn as string)}</p></div>;
        })}
      </section>
    </>
  );
}
