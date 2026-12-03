import { BookOpen, ShieldCheck, ShieldQuestion } from "lucide-react";
import { useLang } from "@/lib/i18n";
import type { ReviewStatus } from "@/lib/demo-data";

export function ReviewBadge({ status, className = "" }: { status: ReviewStatus; className?: string }) {
  const { t } = useLang();
  const verified = status === "verified";
  const Icon = verified ? ShieldCheck : ShieldQuestion;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
        verified ? "border-success/40 bg-success/10 text-success" : "border-warning/50 bg-warning/15 text-foreground"
      } ${className}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      {verified ? t("Expert reviewed", "বিশেষজ্ঞ যাচাইকৃত") : t("Pending expert review", "বিশেষজ্ঞ যাচাই বাকি")}
    </span>
  );
}

export function SourceNote({ source, className = "" }: { source: [string, string]; className?: string }) {
  const { t } = useLang();
  return (
    <p className={`flex items-start gap-1.5 text-xs text-muted-foreground ${className}`}>
      <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0" />
      <span>
        <b className="font-semibold text-foreground">{t("Source:", "উৎস:")}</b> {t(source[0], source[1])}
      </span>
    </p>
  );
}
