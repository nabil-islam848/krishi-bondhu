import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { UploadCloud, Camera, Loader2, X, Lightbulb } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { pageHead, PageHeader } from "@/components/SiteLayout";
import { cropPhotos, photos } from "@/lib/crop-photos";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/detect")({
  head: () => pageHead("Detect Disease — Krishi Bondhu", "Upload a leaf photo to identify crop disease (demo)."),
  component: Detect,
});

const cropOpts = [["Rice", "ধান"], ["Potato", "আলু"], ["Wheat", "গম"], ["Tomato", "টমেটো"], ["Jute", "পাট"]] as const;

function Detect() {
  const { t } = useLang();
  const nav = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const [img, setImg] = useState<string | null>(null);
  const [crop, setCrop] = useState("Rice");
  const [drag, setDrag] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);

  const pick = (f?: File) => { if (f && f.type.startsWith("image/")) setImg(URL.createObjectURL(f)); };
  const analyze = () => {
    setProgress(0);
    const id = setInterval(() => setProgress((p) => {
      const n = (p ?? 0) + 8;
      if (n >= 100) { clearInterval(id); setTimeout(() => nav({ to: "/result" }), 300); return 100; }
      return n;
    }), 120);
  };

  return (
    <>
      <PageHeader title={t("Detect crop disease", "ফসলের রোগ শনাক্ত করুন")} sub={t("Upload a clear photo of the affected leaf. This demo shows a sample result.", "আক্রান্ত পাতার পরিষ্কার ছবি দিন। এই ডেমো একটি নমুনা ফলাফল দেখাবে।")} />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 lg:grid-cols-3">
        <div className="rounded-2xl border bg-card p-6 lg:col-span-2">
          <h2 className="font-bold">1. {t("Select your crop", "ফসল নির্বাচন করুন")}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {cropOpts.map(([en, bn]) => (
              <Button key={en} variant={crop === en ? "default" : "outline"} onClick={() => setCrop(en)} aria-pressed={crop === en} className="h-auto gap-2 px-3 py-2"><img src={(cropPhotos[en] ?? photos.rice).url} alt="" className="h-7 w-7 shrink-0 rounded object-cover" />{t(en, bn)}</Button>
            ))}
          </div>
          <h2 className="mt-8 font-bold">2. {t("Upload leaf photo", "পাতার ছবি দিন")}</h2>
          <input ref={input} type="file" accept="image/*" capture="environment" className="hidden" data-testid="file-input" onChange={(e) => pick(e.target.files?.[0])} />
          {img ? (
            <div className="relative mt-3 overflow-hidden rounded-2xl border">
              <img src={img} alt={t("Uploaded leaf", "আপলোড করা পাতা")} className="max-h-96 w-full object-cover" />
              {progress === null && <button onClick={() => setImg(null)} aria-label="Remove" className="absolute right-3 top-3 rounded-full bg-background p-2 shadow-soft"><X className="h-4 w-4" /></button>}
              {progress !== null && (
                <div className="absolute inset-0 grid place-items-center bg-foreground/50 text-primary-foreground">
                  <div className="w-2/3 text-center"><Loader2 className="mx-auto h-10 w-10 animate-spin" /><p className="mt-3 font-semibold">{t("Analysing leaf…", "পাতা বিশ্লেষণ হচ্ছে…")} {progress}%</p>
                    <div className="mt-3 h-2 rounded-full bg-background/30"><div className="h-2 rounded-full bg-background transition-all" style={{ width: `${progress}%` }} /></div></div>
                </div>
              )}
            </div>
          ) : (
            <div onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
              onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files[0]); }}
              className={`mt-3 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-14 text-center transition ${drag ? "border-primary bg-accent" : "border-border bg-secondary"}`}>
              <UploadCloud className="h-14 w-14 text-primary" />
              <p className="mt-3 text-lg font-semibold">{t("Drag & drop a photo here", "এখানে ছবি টেনে আনুন")}</p>
              <p className="text-sm text-muted-foreground">JPG, PNG · {t("max 10 MB", "সর্বোচ্চ ১০ এমবি")}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button onClick={() => input.current?.click()} className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground"><UploadCloud className="h-5 w-5" />{t("Choose photo", "ছবি বাছুন")}</button>
                <button onClick={() => input.current?.click()} className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 font-semibold hover:bg-accent"><Camera className="h-5 w-5" />{t("Use camera", "ক্যামেরা")}</button>
              </div>
            </div>
          )}
          <button disabled={!img || progress !== null} onClick={analyze} className="mt-6 w-full rounded-xl bg-primary py-4 text-lg font-bold text-primary-foreground shadow-soft disabled:opacity-40">
            {t("Analyse disease", "রোগ বিশ্লেষণ করুন")}
          </button>
          <button onClick={() => nav({ to: "/result" })} className="mt-3 w-full text-sm font-medium text-primary underline">{t("No photo? View a sample result", "ছবি নেই? নমুনা ফলাফল দেখুন")}</button>
        </div>
        <aside className="h-fit rounded-2xl bg-accent p-6">
          <h2 className="flex items-center gap-2 font-bold text-accent-foreground"><Lightbulb className="h-5 w-5" />{t("Photo tips", "ছবি তোলার টিপস")}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {([["Use daylight, avoid shadows", "দিনের আলোতে তুলুন, ছায়া এড়ান"], ["Keep one leaf in focus", "একটি পাতা পরিষ্কারভাবে ধরুন"], ["Show the spots clearly", "দাগগুলো স্পষ্ট দেখান"], ["Hold the phone steady", "ফোন স্থির রাখুন"]] as const).map(([en, bn]) => (
              <li key={en} className="flex gap-2">✅ <span>{t(en, bn)}</span></li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
