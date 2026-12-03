import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Leaf, Menu, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { photos } from "@/lib/crop-photos";

const links = [
  { to: "/", en: "Home", bn: "হোম" },
  { to: "/dashboard", en: "Dashboard", bn: "ড্যাশবোর্ড" },
  { to: "/detect", en: "Detect Disease", bn: "রোগ শনাক্ত" },
  { to: "/library", en: "Disease Library", bn: "রোগ তথ্যভান্ডার" },
  { to: "/about", en: "About", bn: "আমাদের কথা" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground"><Leaf className="h-5 w-5" /></span>
            <span className="text-lg font-bold text-foreground">{t("Krishi Bondhu", "কৃষি বন্ধু")}</span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <Link key={l.to} to={l.to} activeOptions={{ exact: true }}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                activeProps={{ className: "bg-accent text-accent-foreground" }}>
                {t(l.en, l.bn)}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <div className="flex rounded-full border p-0.5 text-xs font-semibold" role="group" aria-label="Language">
              {(["en", "bn"] as const).map((l) => (
                <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
                  className={`rounded-full px-3 py-1.5 ${lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
                  {l === "en" ? "EN" : "বাংলা"}
                </button>
              ))}
            </div>
            <button className="rounded-lg p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t px-4 py-2 lg:hidden">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 font-medium hover:bg-accent">
                {t(l.en, l.bn)}
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t bg-secondary">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p className="font-semibold text-foreground">{t("Krishi Bondhu", "কৃষি বন্ধু")} — <span className="font-normal italic">{t("Fosholer shusthay, krishoker pashe.", "ফসলের সুস্থতায়, কৃষকের পাশে।")}</span></p>
          <p>{t("Demo prototype · Sample data only", "ডেমো প্রোটোটাইপ · নমুনা তথ্য")}</p>
        </div>
        <details className="mx-auto max-w-7xl px-4 pb-6 text-xs text-muted-foreground">
          <summary className="cursor-pointer font-medium">{t("Photo credits", "ছবির উৎস ও কৃতজ্ঞতা")}</summary>
          <ul className="mt-3 space-y-2">
            {Object.entries(photos).map(([key, photo]) => <li key={key}><a href={photo.source} target="_blank" rel="noreferrer" className="underline">{photo.author}</a> · <a href={photo.licenseUrl} target="_blank" rel="noreferrer" className="underline">{photo.license}</a> · Wikimedia Commons</li>)}
          </ul>
        </details>
      </footer>
    </div>
  );
}

export function PageHeader({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="bg-hero text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl opacity-90">{sub}</p>
      </div>
    </div>
  );
}

export const pageHead = (title: string, description: string) => ({
  meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ],
});
