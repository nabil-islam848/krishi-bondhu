import { createFileRoute } from "@tanstack/react-router";
import { Target, Eye, HeartHandshake } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { pageHead, PageHeader } from "@/components/SiteLayout";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Us — Krishi Bondhu", "Our mission to protect crops and support Bangladeshi farmers."),
  component: About,
});

function About() {
  const { t } = useLang();
  const team = [["Nabil Islam", "নাবিল ইসলাম", "Project Lead", "প্রকল্প প্রধান"], ["Farhana Akter", "ফারহানা আক্তার", "AI Researcher", "এআই গবেষক"], ["Rakib Hasan", "রাকিব হাসান", "Agronomist", "কৃষিবিদ"], ["Sadia Rahman", "সাদিয়া রহমান", "UI Designer", "ডিজাইনার"]] as const;
  return (
    <>
      <PageHeader title={t("About Krishi Bondhu", "কৃষি বন্ধু সম্পর্কে")} sub={t("Fosholer shusthay, krishoker pashe — technology that stands beside every farmer.", "ফসলের সুস্থতায়, কৃষকের পাশে — প্রতিটি কৃষকের পাশে প্রযুক্তি।")} />
      <div className="mx-auto max-w-7xl px-4 py-12">
        <p className="max-w-3xl text-lg text-muted-foreground">{t("Bangladesh loses a large share of its harvest every year to crop diseases that are identified too late. Krishi Bondhu puts an AI plant doctor in every farmer's pocket — simple, in Bangla, and free.", "প্রতি বছর দেরিতে শনাক্ত হওয়া রোগে বাংলাদেশের বিপুল ফসল নষ্ট হয়। কৃষি বন্ধু প্রতিটি কৃষকের হাতে পৌঁছে দেয় একজন এআই উদ্ভিদ-ডাক্তার — সহজ, বাংলায় এবং বিনামূল্যে।")}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[[Target, "Mission", "লক্ষ্য", "Early, accurate disease detection for every farmer.", "প্রতিটি কৃষকের জন্য দ্রুত ও সঠিক রোগ শনাক্তকরণ।"], [Eye, "Vision", "স্বপ্ন", "A food-secure, digitally empowered rural Bangladesh.", "খাদ্য-নিরাপদ, ডিজিটাল গ্রামীণ বাংলাদেশ।"], [HeartHandshake, "Values", "মূল্যবোধ", "Simplicity, trust and farmer-first design.", "সরলতা, আস্থা ও কৃষক-কেন্দ্রিক নকশা।"]].map(([I, en, bn, den, dbn]) => {
            const Icon = I as typeof Target;
            return <div key={en as string} className="rounded-2xl border bg-card p-6 shadow-soft"><Icon className="h-8 w-8 text-primary" /><h2 className="mt-3 text-xl font-bold">{t(en as string, bn as string)}</h2><p className="mt-1 text-muted-foreground">{t(den as string, dbn as string)}</p></div>;
          })}
        </div>
        <h2 className="mt-14 text-2xl font-bold">{t("Our team", "আমাদের দল")}</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map(([en, bn, ren, rbn]) => (
            <div key={en} className="rounded-2xl border bg-card p-6 text-center"><div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-hero text-2xl font-bold text-primary-foreground">{en.split(" ").map((w) => w[0]).join("")}</div><p className="mt-3 font-bold">{t(en, bn)}</p><p className="text-sm text-muted-foreground">{t(ren, rbn)}</p></div>
          ))}
        </div>
      </div>
    </>
  );
}
