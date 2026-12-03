export type ReviewStatus = "verified" | "pending";

export type Disease = {
  id: string;
  crop: [string, string];
  name: [string, string];
  severity: "High" | "Medium" | "Low";
  symptoms: [string, string];
  treatment: [string, string];
  source: [string, string];
  review: ReviewStatus;
  emoji: string;
};

export const diseases: Disease[] = [
  { id: "rice-blast", emoji: "🌾", crop: ["Rice", "ধান"], name: ["Rice Blast", "ধানের ব্লাস্ট"], severity: "High",
    symptoms: ["Diamond-shaped grey spots with brown edges on leaves.", "পাতায় বাদামি কিনারাসহ ধূসর মাকু আকৃতির দাগ।"],
    treatment: ["Spray Tricyclazole 75WP (0.6 g/L). Avoid excess urea.", "ট্রাইসাইক্লাজল ৭৫ডব্লিউপি (০.৬ গ্রাম/লিটার) স্প্রে করুন। অতিরিক্ত ইউরিয়া দেবেন না।"],
    source: ["DAE Pesticide Recommendation Table (Rice), 2024", "কৃষি অধিদপ্তরের পেস্টিসাইড সুপারিশ তালিকা (ধান), ২০২৪"],
    review: "verified" },
  { id: "bacterial-blight", emoji: "🌾", crop: ["Rice", "ধান"], name: ["Bacterial Leaf Blight", "ব্যাকটেরিয়াজনিত পাতা পোড়া"], severity: "High",
    symptoms: ["Yellow to white lesions starting from leaf tips.", "পাতার আগা থেকে হলুদ-সাদা দাগ শুরু হয়।"],
    treatment: ["Drain field, apply potash, use resistant varieties like BRRI dhan 87.", "জমির পানি সরান, পটাশ দিন, ব্রি ধান ৮৭ এর মতো প্রতিরোধী জাত লাগান।"],
    source: ["BRRI Rice Production Guideline, 2023", "বিআরআই ধান উৎপাদন নির্দেশিকা, ২০২৩"],
    review: "verified" },
  { id: "late-blight", emoji: "🥔", crop: ["Potato", "আলু"], name: ["Late Blight", "আলুর মড়ক"], severity: "High",
    symptoms: ["Water-soaked dark patches, white mould under leaves.", "পাতায় পানিভেজা কালো দাগ, নিচে সাদা ছত্রাক।"],
    treatment: ["Spray Mancozeb (2 g/L) every 7 days in foggy weather.", "কুয়াশায় প্রতি ৭ দিনে ম্যানকোজেব (২ গ্রাম/লিটার) স্প্রে করুন।"],
    source: ["DAE Potato Extension Note No. 7 (demo reference)", "কৃষি অধিদপ্তর আলু এক্সটেনশন নোট ৭ (ডেমো তথ্যসূত্র)"],
    review: "pending" },
  { id: "wheat-rust", emoji: "🌿", crop: ["Wheat", "গম"], name: ["Leaf Rust", "পাতার মরিচা রোগ"], severity: "Medium",
    symptoms: ["Orange-brown powdery pustules on leaves.", "পাতায় কমলা-বাদামি গুঁড়ার মতো ফুসকুড়ি।"],
    treatment: ["Apply Propiconazole (0.5 ml/L). Sow on time.", "প্রোপিকোনাজল (০.৫ মিলি/লিটার) দিন। সময়মতো বপন করুন।"],
    source: ["BARI Wheat Production Handbook (demo reference)", "বারি গম উৎপাদন হ্যান্ডবুক (ডেমো তথ্যসূত্র)"],
    review: "pending" },
  { id: "tomato-curl", emoji: "🍅", crop: ["Tomato", "টমেটো"], name: ["Leaf Curl Virus", "পাতা কোঁকড়ানো ভাইরাস"], severity: "Medium",
    symptoms: ["Leaves curl upward, plants stay stunted.", "পাতা উপরের দিকে কুঁকড়ে যায়, গাছ খাটো থাকে।"],
    treatment: ["Control whitefly, use yellow sticky traps, remove infected plants.", "সাদা মাছি দমন করুন, হলুদ আঠালো ফাঁদ দিন, আক্রান্ত গাছ তুলে ফেলুন।"],
    source: ["FAO IPM Farmer Field School notes", "এফএও আইপিএম ফার্মার ফিল্ড স্কুল নোট"],
    review: "verified" },
  { id: "jute-stem-rot", emoji: "🌱", crop: ["Jute", "পাট"], name: ["Stem Rot", "কাণ্ড পচা রোগ"], severity: "Low",
    symptoms: ["Black lesions on stem, plants wilt and break.", "কাণ্ডে কালো দাগ, গাছ নেতিয়ে ভেঙে পড়ে।"],
    treatment: ["Seed treatment with Carbendazim; keep drainage good.", "কার্বেন্ডাজিম দিয়ে বীজ শোধন করুন; পানি নিষ্কাশন ভালো রাখুন।"],
    source: ["BARI Jute Research Report 2022 (demo reference)", "বারি পাট গবেষণা প্রতিবেদন ২০২২ (ডেমো তথ্যসূত্র)"],
    review: "pending" },
];
