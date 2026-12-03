import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, ChevronDown, Hourglass } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { diseases } from "@/lib/demo-data";
import { pageHead, PageHeader } from "@/components/SiteLayout";
import { ReviewBadge, SourceNote } from "@/components/Provenance";
import { ComingSoon } from "@/components/ComingSoon";
import { cropPhotos, photos } from "@/lib/crop-photos";

export const Route = createFileRoute("/library")({
  head: () => pageHead("Disease Library — Krishi Bondhu", "Common crop diseases in Bangladesh, symptoms and treatment."),
  component: Library,
});

function Library() {
  const { t } = useLang();
  const [q, setQ] = useState("");
  const [crop, setCrop] = useState("All");
  const [open, setOpen] = useState<string | null>(null);
  const crops = ["All", ...new Set(diseases.map((d) => d.crop[0]))];
  const list = diseases.filter((d) => (crop === "All" || d.crop[0] === crop) && (d.name.join(" ") + d.crop.join(" ")).toLowerCase().includes(q.toLowerCase()));
  const sev = { High: ["High", "উচ্চ", "bg-destructive/10 text-destructive"], Medium: ["Medium", "মাঝারি", "bg-warning/20 text-foreground"], Low: ["Low", "কম", "bg-accent text-accent-foreground"] } as const;
  return (
    <>
      <PageHeader title={t("Crop disease library", "ফসলের রোগ তথ্যভান্ডার")} sub={t("Learn symptoms and remedies for common diseases in Bangladesh.", "বাংলাদেশের সাধারণ রোগের লক্ষণ ও প্রতিকার জানুন।")} />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col gap-3 md:flex-row">
          <label className="flex flex-1 items-center gap-2 rounded-xl border bg-card px-4"><Search className="h-5 w-5 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Search disease or crop…", "রোগ বা ফসল খুঁজুন…")} className="w-full bg-transparent py-3 outline-hidden" /></label>
          <div className="flex flex-wrap gap-2">
            {crops.map((c) => {
              const d = diseases.find((x) => x.crop[0] === c);
              return <button key={c} onClick={() => setCrop(c)} className={`rounded-xl border px-4 py-2 font-medium ${crop === c ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-accent"}`}>{c === "All" ? t("All", "সব") : t(c, d?.crop[1] ?? c)}</button>;
            })}
            <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-dashed border-primary/40 bg-secondary px-4 py-2 text-xs font-semibold text-primary">
              <Hourglass className="h-3.5 w-3.5" />
              {t("Coming soon: more crops", "শীঘ্রই আসছে: আরও ফসল")}
            </span>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{t("Every treatment card shows where the advice came from and whether an agriculture expert has checked it.", "প্রতিটি চিকিৎসা কার্ডে বলা আছে পরামর্শের উৎস এবং কৃষি বিশেষজ্ঞ তা যাচাই করেছেন কি না।")}</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d) => {
            const s = sev[d.severity]; const isOpen = open === d.id;
            return (
              <article key={d.id} className="flex flex-col rounded-2xl border bg-card p-5 shadow-soft">
                <div className="flex items-start justify-between gap-3"><img src={(d.id === "rice-blast" ? photos.blast : cropPhotos[d.crop[0]] ?? photos.rice).url} alt={d.id === "rice-blast" ? t("Rice blast leaf", "ব্লাস্ট আক্রান্ত ধানের পাতা") : t(d.crop[0], d.crop[1])} className="h-14 w-14 shrink-0 rounded-xl object-cover" /><span className={`rounded-full px-3 py-1 text-xs font-bold ${s[2]}`}>{t(s[0], s[1])}</span></div>
                <h2 className="mt-4 text-lg font-bold">{t(d.name[0], d.name[1])}</h2>
                <p className="text-sm text-muted-foreground">{t(d.crop[0], d.crop[1])}</p>
                <p className="mt-3 text-sm"><b>{t("Symptoms", "লক্ষণ")}:</b> {t(d.symptoms[0], d.symptoms[1])}</p>
                {isOpen && <p className="mt-3 rounded-xl bg-secondary p-3 text-sm"><b>{t("Treatment", "চিকিৎসা")}:</b> {t(d.treatment[0], d.treatment[1])}</p>}
                <div className="mt-4 border-t pt-3">
                  <ReviewBadge status={d.review} />
                  <SourceNote source={d.source} className="mt-2" />
                </div>
                <button onClick={() => setOpen(isOpen ? null : d.id)} className="mt-4 inline-flex items-center gap-1 self-start font-semibold text-primary">{isOpen ? t("Hide treatment", "চিকিৎসা লুকান") : t("View treatment", "চিকিৎসা দেখুন")}<ChevronDown className={`h-4 w-4 transition ${isOpen ? "rotate-180" : ""}`} /></button>
              </article>
            );
          })}
        </div>
        {list.length === 0 && <p className="py-16 text-center text-muted-foreground">{t("No diseases found.", "কোনো রোগ পাওয়া যায়নি।")}</p>}
        <div className="mt-6">
          <ComingSoon
            title={["\n", "\n"]}
            sub={["\n", "\n"]}
          />
        </div>
      </div>
    </>
  );
}
