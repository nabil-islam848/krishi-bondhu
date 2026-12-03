import type { ReviewStatus } from "@/lib/demo-data";

export type { ReviewStatus };

export type TreatmentKey = "chem" | "org" | "prev";

export type AdviceStep = {
  en: string;
  bn: string;
  source: [string, string];
  review: ReviewStatus;
};

export type TreatmentTab = {
  key: TreatmentKey;
  en: string;
  bn: string;
  steps: AdviceStep[];
};

const DAE_RICE: [string, string] = ["DAE Pesticide Recommendation Table (Rice), 2024", "কৃষি অধিদপ্তরের পেস্টিসাইড সুপারিশ তালিকা (ধান), ২০২৪"];
const FIELD_GUIDE: [string, string] = ["Krishi Bondhu field guide (demo reference)", "কৃষি বন্ধু ফিল্ড গাইড (ডেমো তথ্যসূত্র)"];
const FAO_IPM: [string, string] = ["FAO IPM Farmer Field School notes", "এফএও আইপিএম ফার্মার ফিল্ড স্কুল নোট"];
const BRRI_RICE: [string, string] = ["BRRI Rice Production Guideline, 2023", "বিআরআই ধান উৎপাদন নির্দেশিকা, ২০২৩"];

export const treatmentTabs: TreatmentTab[] = [
  {
    key: "chem", en: "Chemical", bn: "রাসায়নিক",
    steps: [
      { en: "Spray Tricyclazole 75WP at 0.6 g per litre of water.", bn: "প্রতি লিটার পানিতে ০.৬ গ্রাম ট্রাইসাইক্লাজল ৭৫ডব্লিউপি স্প্রে করুন।", source: DAE_RICE, review: "verified" },
      { en: "Repeat after 7–10 days if spots remain.", bn: "দাগ থাকলে ৭–১০ দিন পর আবার দিন।", source: DAE_RICE, review: "verified" },
      { en: "Spray in the afternoon, avoid rain.", bn: "বিকেল স্প্রে করুন, বৃষ্টি এড়িয়ে চলুন।", source: FIELD_GUIDE, review: "pending" },
    ],
  },
  {
    key: "org", en: "Organic", bn: "জৈব",
    steps: [
      { en: "Apply neem leaf extract (5%).", bn: "নিমপাতার নির্যাস (৫%) প্রয়োগ করুন।", source: FAO_IPM, review: "verified" },
      { en: "Use ash on affected patches.", bn: "আক্রান্ত অংশে ছাই ছিটান।", source: FIELD_GUIDE, review: "pending" },
      { en: "Remove and burn infected leaves.", bn: "আক্রান্ত পাতা তুলে পুড়িয়ে ফেলুন।", source: FAO_IPM, review: "verified" },
    ],
  },
  {
    key: "prev", en: "Prevention", bn: "প্রতিরোধ",
    steps: [
      { en: "Avoid excess urea fertilizer.", bn: "অতিরিক্ত ইউরিয়া সার দেবেন না।", source: BRRI_RICE, review: "verified" },
      { en: "Keep standing water in the field.", bn: "জমিতে পানি ধরে রাখুন।", source: BRRI_RICE, review: "verified" },
      { en: "Grow resistant varieties (BRRI dhan 28, 88).", bn: "প্রতিরোধী জাত (ব্রি ধান ২৮, ৮৮) চাষ করুন।", source: BRRI_RICE, review: "pending" },
    ],
  },
];

export const diagnosisSource: [string, string] = [
  "Krishi Bondhu demo model output · symptom checklist cross-checked with DAE rice advisory",
  "কৃষি বন্ধু ডেমো মডেলের ফলফল · কৃষি অধিদপ্তরের ধান পরামর্শের সঙ্গে লক্ষণ মিলিয়ে দেখা",
];
