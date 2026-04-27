import { useState, useMemo } from "react";
import {
  Search,
  Sparkles,
  SlidersHorizontal,
  MapPin,
  Briefcase,
  GraduationCap,
  Star,
  MessageSquare,
  BookmarkPlus,
  BookmarkCheck,
  ChevronDown,
  ChevronUp,
  X,
  Zap,
  TrendingUp,
  Clock,
  CheckCircle2,
  Eye,
  Filter,
  RotateCcw,
  Languages,
  DollarSign,
  Users,
  Info,
  Loader2,
  AlertTriangle,
  AlertCircle,
  Lightbulb,
  TrendingDown,
  History,
  Bookmark,
  Bell,
  ArrowRight,
} from "lucide-react";
import ResumePanel from "./ResumePanel";
import MessageModal from "./MessageModal";

type TabType = "search" | "history" | "bookmarked" | "opened";

interface ActiveFilter {
  id: string;
  label: string;
  category: string;
}

interface Candidate {
  id: string;
  code: string;
  name?: string;
  title: string;
  company: string;
  period: string;
  years: string;
  experience: string[];
  education: { degree: string; major: string; school: string; year: string }[];
  skills: string[];
  languages: string[];
  location: string;
  salary: string;
  lastActive: string;
  hasResume: boolean;
  matchScore: number;
  matchReasons: string[];
  aiSummary: string;
}

const CANDIDATES: Candidate[] = [
  {
    id: "1",
    code: "JTG07150170R048",
    name: "สมชาย วงศ์ประเสริฐ",
    title: "Logistics Supervisor (Export & Import)",
    company: "KONA Enterprises Co., Ltd.",
    period: "พ.ย. 2563 – ปัจจุบัน (5 ปี 6 เดือน)",
    years: "13 ปี 6 เดือน",
    experience: [
      "เจ้าหน้าที่ส่งออกนำเข้า (5 ปี 6 เดือน)",
      "เจ้าหน้าที่ส่งออกนำเข้า (1 ปี 11 เดือน)",
    ],
    education: [
      { degree: "ปริญญาโท", major: "MBA – Logistics & Supply Chain", school: "ม.รามคำแหง", year: "2560" },
      { degree: "ปริญญาตรี", major: "การจัดการโลจิสติกส์", school: "ม.ราชภัฏสวนสุนันทา", year: "2555" },
    ],
    skills: ["Internet", "Ms Excel", "Ms Outlook", "Ms PowerPoint", "Ms Word"],
    languages: ["Thai", "English"],
    location: "นนทบุรี / สมุทรสาคร / กรุงเทพมหานคร",
    salary: "ยังไม่ระบุ",
    lastActive: "1 ชั่วโมงที่แล้ว",
    hasResume: true,
    matchScore: 94,
    matchReasons: ["ประสบการณ์ตรง 13+ ปี", "วุฒิ MBA Logistics", "พื้นที่ตรง"],
    aiSummary: "ผู้สมัครมีประสบการณ์ด้าน Export/Import กว่า 13 ปี ทำงานต่อเนื่องที่ KONA มา 5 ปี แสดงถึงความซื่อสัตย์และความมั่นคง จบ MBA สายโลจิสติกส์โดยตรง น่าจะรับบทหัวหน้าทีมได้ทันที",
  },
  {
    id: "2",
    code: "JTG09618403R004",
    name: "วิภาวี ทองดี",
    title: "ผู้ช่วยผู้จัดการ",
    company: "Home Sukkapat Co., Ltd.",
    period: "ม.ค. 2567 – ปัจจุบัน (2 ปี 4 เดือน)",
    years: "5 ปี 10 เดือน",
    experience: [
      "ผู้จัดการฝ่ายโกดังและ Logistics (2 ปี 4 เดือน)",
      "เจ้าหน้าที่โกดังสินค้า (4 เดือน)",
    ],
    education: [
      { degree: "ปริญญาตรี", major: "วิศวกรรมศาสตร์โลจิสติกส์", school: "ม.เทคโนโลยีราชมงคลล้านนา", year: "2562" },
      { degree: "มัธยมศึกษา", major: "", school: "Fakkwan Wittayakom School", year: "" },
    ],
    skills: ["ERP", "WMS"],
    languages: ["English"],
    location: "ภาคตะวันออก",
    salary: "XXXXXX บาท/เดือน",
    lastActive: "1 ชั่วโมงที่แล้ว",
    hasResume: true,
    matchScore: 81,
    matchReasons: ["ใช้ ERP/WMS ได้", "ประสบการณ์คลังสินค้า", "พื้นที่ต่างจาก JD"],
    aiSummary: "เชี่ยวชาญด้านคลังสินค้าและ WMS เหมาะกับตำแหน่งที่ต้องการ warehouse management แต่พื้นที่อยู่ภาคตะวันออก ควรถามว่า relocation ได้ไหม",
  },
  {
    id: "3",
    code: "JTG10230734R011",
    name: "ธนากร ศรีสมบูรณ์",
    title: "Senior Supply Chain Analyst",
    company: "PTG Energy PCL.",
    period: "มี.ค. 2565 – ปัจจุบัน (3 ปี 1 เดือน)",
    years: "8 ปี 3 เดือน",
    experience: [
      "Supply Chain Analyst (3 ปี 1 เดือน)",
      "Procurement Officer (2 ปี 5 เดือน)",
      "Logistics Coordinator (2 ปี 9 เดือน)",
    ],
    education: [
      { degree: "ปริญญาโท", major: "Supply Chain Management", school: "จุฬาลงกรณ์มหาวิทยาลัย", year: "2561" },
    ],
    skills: ["SAP", "Power BI", "Excel Advanced", "Python (Basic)"],
    languages: ["Thai", "English", "Chinese (Basic)"],
    location: "กรุงเทพมหานคร",
    salary: "65,000 บาท/เดือน",
    lastActive: "3 ชั่วโมงที่แล้ว",
    hasResume: true,
    matchScore: 88,
    matchReasons: ["จุฬาฯ Supply Chain", "ใช้ SAP & Power BI", "อยู่กรุงเทพ"],
    aiSummary: "Background แน่นมาก ผ่านทั้ง procurement, logistics และ analysis ที่บริษัทพลังงานใหญ่ ใช้ SAP และ Power BI ได้จริง เงินเดือน 65k อาจสูงกว่า budget เล็กน้อย แต่ทักษะคุ้มค่า",
  },
  {
    id: "4",
    code: "JTG08340192R027",
    name: "ปิยะนุช แก้วมณี",
    title: "Freight Forwarding Coordinator",
    company: "DHL Supply Chain Thailand",
    period: "ก.พ. 2564 – ปัจจุบัน (4 ปี 2 เดือน)",
    years: "7 ปี",
    experience: [
      "Freight Coordinator (4 ปี 2 เดือน)",
      "Customer Service Logistics (2 ปี 10 เดือน)",
    ],
    education: [
      { degree: "ปริญญาตรี", major: "International Business", school: "ม.กรุงเทพ", year: "2558" },
    ],
    skills: ["CargoWise", "MS Office", "English Communication"],
    languages: ["Thai", "English (Fluent)", "Japanese (Basic)"],
    location: "กรุงเทพมหานคร / สมุทรปราการ",
    salary: "42,000 บาท/เดือน",
    lastActive: "30 นาทีที่แล้ว",
    hasResume: true,
    matchScore: 76,
    matchReasons: ["DHL ประสบการณ์จริง", "ภาษาอังกฤษคล่อง", "CargoWise"],
    aiSummary: "ทำงาน DHL มา 4 ปี มีประสบการณ์ freight forwarding จริงๆ ภาษาอังกฤษคล่อง มีภาษาญี่ปุ่นเพิ่มเติม เหมาะกับงานที่ดีลกับลูกค้าต่างชาติ",
  },
];

const AI_SUGGESTIONS = [
  "Logistics Manager 5+ ปี พูดอังกฤษได้ อยู่กรุงเทพ",
  "Supply Chain วุฒิโท ใช้ SAP ได้",
  "ผู้จัดการคลังสินค้า มีประสบการณ์ FMCG",
  "Procurement เงินเดือน 40-60k",
];

const FILTER_OPTIONS = {
  salary: ["ต่ำกว่า 15,000", "15,000–25,000", "25,000–35,000", "35,000–50,000", "50,000–80,000", "80,000+"],
  career: ["โลจิสติกส์ / ซัพพลายเชน", "การตลาด", "บัญชี / การเงิน", "ขาย", "ไอที / โปรแกรมเมอร์", "วิศวกรรม", "บริหาร / ผู้จัดการ", "ทรัพยากรบุคคล", "กฎหมาย", "การผลิต / โรงงาน"],
  experience: ["ไม่มีประสบการณ์", "0–2 ปี", "3–5 ปี", "6–10 ปี", "10–15 ปี", "15+ ปี"],
  education: ["ต่ำกว่าปริญญาตรี", "ปวช / ปวส", "ปริญญาตรี", "ปริญญาโท", "ปริญญาเอก"],
  industry: ["โลจิสติกส์", "ค้าปลีก / E-Commerce", "การผลิต", "พลังงาน", "ไอที / ซอฟต์แวร์", "การเงิน / ธนาคาร", "สุขภาพ / โรงพยาบาล", "อสังหาริมทรัพย์", "อาหารและเครื่องดื่ม", "ยานยนต์"],
  schoolDomestic: ["จุฬาลงกรณ์มหาวิทยาลัย", "มหาวิทยาลัยธรรมศาสตร์", "มหาวิทยาลัยมหิดล", "มหาวิทยาลัยเกษตรศาสตร์", "มหาวิทยาลัยรามคำแหง", "มหาวิทยาลัยราชภัฏ", "สถาบันเทคโนโลยีพระจอมเกล้า", "มหาวิทยาลัยอื่นๆ ในประเทศ"],
  schoolAbroad: ["สถาบันในสหรัฐอเมริกา", "สถาบันในสหราชอาณาจักร", "สถาบันในออสเตรเลีย", "สถาบันในญี่ปุ่น", "สถาบันในสิงคโปร์", "สถาบันในจีน", "สถาบันในยุโรป", "สถาบันอื่นๆ ต่างประเทศ"],
  faculty: ["บริหารธุรกิจ", "วิศวกรรมศาสตร์", "วิทยาการคอมพิวเตอร์", "บัญชี", "นิติศาสตร์", "แพทยศาสตร์", "เศรษฐศาสตร์", "สถาปัตยกรรมศาสตร์", "นิเทศศาสตร์", "อื่นๆ"],
  gpa: ["3.50 – 4.00", "3.00 – 3.49", "2.50 – 2.99", "2.00 – 2.49", "ต่ำกว่า 2.00"],
  gradYear: ["2567 (ปัจจุบัน)", "2565–2566", "2561–2564", "2556–2560", "ก่อน 2556"],
  languages: ["ภาษาไทย", "ภาษาอังกฤษ", "ภาษาจีน (กลาง)", "ภาษาญี่ปุ่น", "ภาษาเกาหลี", "ภาษาฝรั่งเศส", "ภาษาเยอรมัน", "ภาษาอื่นๆ"],
  hobbies: ["กีฬา", "ดนตรี", "ศิลปะ / การวาดภาพ", "อ่านหนังสือ", "ท่องเที่ยว", "งานอาสาสมัคร", "การทำอาหาร"],
  location: ["กรุงเทพมหานคร", "นนทบุรี", "ปทุมธานี", "สมุทรปราการ", "ภาคกลาง", "ภาคเหนือ", "ภาคตะวันออกเฉียงเหนือ", "ภาคตะวันออก", "ภาคตะวันตก", "ภาคใต้"],
  age: ["18–22 ปี", "23–27 ปี", "28–32 ปี", "33–38 ปี", "39–45 ปี", "45+ ปี"],
  gender: ["ชาย", "หญิง", "ไม่ระบุ"],
  vehicle: ["รถยนต์ส่วนตัว", "รถจักรยานยนต์", "ใบขับขี่รถยนต์", "ใบขับขี่รถบรรทุก"],
  lastLogin: ["ภายใน 24 ชั่วโมง", "ภายใน 3 วัน", "ภายใน 1 สัปดาห์", "ภายใน 1 เดือน", "ภายใน 3 เดือน"],
  company: [],
};

const TOTAL_CANDIDATES = 3161739;

const FILTER_WEIGHT: Record<string, number> = {
  salary: 0.35,
  career: 0.45,
  experience: 0.40,
  education: 0.30,
  industry: 0.38,
  schoolDomestic: 0.55,
  schoolAbroad: 0.70,
  faculty: 0.50,
  gpa: 0.60,
  gradYear: 0.45,
  languages: 0.42,
  hobbies: 0.65,
  location: 0.38,
  age: 0.35,
  gender: 0.50,
  vehicle: 0.30,
  lastLogin: 0.55,
  company: 0.72,
};

const OPTION_WEIGHT: Record<string, number> = {
  "ต่ำกว่า 15,000": 0.12,
  "80,000+": 0.08,
  "ปริญญาเอก": 0.05,
  "สถาบันในสหรัฐอเมริกา": 0.03,
  "สถาบันในสหราชอาณาจักร": 0.03,
  "3.50 – 4.00": 0.12,
  "3.00 – 3.49": 0.22,
  "ภายใน 24 ชั่วโมง": 0.15,
  "ภายใน 3 วัน": 0.28,
  "15+ ปี": 0.10,
  "ไม่มีประสบการณ์": 0.18,
};

function estimateResultCount(filters: Record<string, string[]>): number {
  let multiplier = 1;
  let activeCount = 0;
  for (const [cat, vals] of Object.entries(filters)) {
    if (vals.length === 0) continue;
    activeCount++;
    const catWeight = FILTER_WEIGHT[cat] ?? 0.40;
    let optionMult = 1;
    for (const v of vals) {
      const w = OPTION_WEIGHT[v] ?? (0.30 + Math.random() * 0.25);
      optionMult = Math.min(optionMult + w * 0.6, 0.95);
    }
    multiplier *= (1 - catWeight * (1 - optionMult));
  }
  const base = Math.round(TOTAL_CANDIDATES * multiplier);
  return Math.max(base, 0);
}

interface ConflictWarning {
  message: string;
  filters: string[];
}

function detectConflicts(filters: Record<string, string[]>): ConflictWarning[] {
  const warnings: ConflictWarning[] = [];
  const { education, gpa, experience, age, gradYear, schoolDomestic, schoolAbroad } = filters;

  if (
    education.includes("ต่ำกว่าปริญญาตรี") &&
    (gpa.length > 0 || schoolDomestic.length > 0 || schoolAbroad.length > 0)
  ) {
    warnings.push({
      message: "วุฒิ \"ต่ำกว่าปริญญาตรี\" ไม่มีข้อมูลเกรด/สถาบัน ปริญญาตรี",
      filters: ["education", "gpa", "schoolDomestic", "schoolAbroad"],
    });
  }

  if (experience.includes("ไม่มีประสบการณ์") && experience.some((e) => e.includes("ปี") && !e.includes("0–2"))) {
    warnings.push({
      message: "เลือกทั้ง \"ไม่มีประสบการณ์\" และ \"มีประสบการณ์\" พร้อมกัน",
      filters: ["experience"],
    });
  }

  if (
    age.length > 0 && gradYear.length > 0 &&
    age.some((a) => a.includes("18–22")) &&
    gradYear.some((g) => g.includes("2556") || g.includes("ก่อน"))
  ) {
    warnings.push({
      message: "อายุ 18–22 ปี ไม่น่าจะจบการศึกษาก่อนปี 2556",
      filters: ["age", "gradYear"],
    });
  }

  if (
    experience.some((e) => e.includes("15+") || e.includes("10–15")) &&
    age.some((a) => a.includes("18–22") || a.includes("23–27"))
  ) {
    warnings.push({
      message: "ประสบการณ์ 10+ ปี ไม่สอดคล้องกับช่วงอายุที่เลือก",
      filters: ["experience", "age"],
    });
  }

  return warnings;
}

interface FilterImpact {
  category: string;
  label: string;
  removedPct: number;
}

function getTopImpacts(filters: Record<string, string[]>): FilterImpact[] {
  const impacts: FilterImpact[] = [];
  const LABEL_MAP: Record<string, string> = {
    salary: "เงินเดือน", career: "สายอาชีพ", experience: "ประสบการณ์",
    education: "วุฒิการศึกษา", industry: "ธุรกิจ", schoolDomestic: "สถาบัน (ในประเทศ)",
    schoolAbroad: "สถาบัน (ต่างประเทศ)", faculty: "คณะ", gpa: "เกรดเฉลี่ย",
    gradYear: "ปีจบการศึกษา", languages: "ภาษา", hobbies: "งานอดิเรก",
    location: "ที่อยู่", age: "อายุ", gender: "เพศ", vehicle: "รถ",
    lastLogin: "เข้าสู่ระบบ", company: "บริษัท",
  };
  for (const [cat, vals] of Object.entries(filters)) {
    if (vals.length === 0) continue;
    const w = FILTER_WEIGHT[cat] ?? 0.40;
    const removed = Math.round(w * 85 + (vals.length > 1 ? 5 : 0));
    impacts.push({ category: cat, label: LABEL_MAP[cat] ?? cat, removedPct: Math.min(removed, 95) });
  }
  return impacts.sort((a, b) => b.removedPct - a.removedPct).slice(0, 3);
}

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 90 ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
    score >= 80 ? "bg-[#0DC2FF]/10 text-[#127EE3] border-[#0DC2FF]/30" :
    "bg-amber-50 text-amber-600 border-amber-200";
  return (
    <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full border text-[12px] font-bold ${color}`}>
      <Zap className="w-3 h-3" />
      {score}% match
    </div>
  );
}

function formatCount(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(0) + "K";
  return n.toLocaleString();
}

function FilterSection({
  title,
  options,
  selected,
  onToggle,
  currentResultCount,
  isConflicted = false,
}: {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (v: string) => void;
  currentResultCount: number;
  isConflicted?: boolean;
}) {
  const [open, setOpen] = useState(false);

  const optionPreviews = useMemo(() => {
    return options.map((opt) => {
      const w = OPTION_WEIGHT[opt] ?? (0.28 + ((opt.charCodeAt(0) % 20) / 100));
      const added = Math.round(currentResultCount * w * 0.7);
      return { opt, addCount: Math.max(added, 1) };
    });
  }, [options, currentResultCount]);

  return (
    <div className={`border-b border-gray-100 last:border-0 ${isConflicted ? "bg-amber-50/40" : ""}`}>
      <button
        onClick={() => setOpen((v) => !v)}
        className={`w-full flex items-center justify-between px-4 py-3 text-[13px] font-semibold hover:bg-gray-50 transition-colors ${isConflicted ? "text-amber-700" : "text-[#1A1A2E]"}`}
      >
        <span className="flex items-center gap-2">
          {isConflicted && <AlertTriangle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />}
          {title}
          {selected.length > 0 && (
            <span className="w-5 h-5 rounded-full bg-[#127EE3] text-white text-[10px] font-bold flex items-center justify-center">
              {selected.length}
            </span>
          )}
        </span>
        {open ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
      </button>
      {open && (
        <div className="px-4 pb-3 flex flex-col gap-1">
          {options.length === 0 && (
            <p className="text-[12px] text-gray-400 italic py-1">พิมพ์ชื่อบริษัทในช่องค้นหา</p>
          )}
          {optionPreviews.map(({ opt, addCount }) => {
            const isChecked = selected.includes(opt);
            const wouldBeEmpty = !isChecked && currentResultCount > 0 && addCount < 50;
            return (
              <label
                key={opt}
                className={`flex items-center justify-between gap-2 cursor-pointer group rounded-lg px-2 py-1.5 -mx-2 transition-colors ${
                  isChecked ? "bg-[#127EE3]/5" : "hover:bg-gray-50"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onToggle(opt)}
                    className="w-4 h-4 rounded border-gray-300 text-[#127EE3] accent-[#127EE3] cursor-pointer flex-shrink-0"
                  />
                  <span className={`text-[12.5px] transition-colors ${isChecked ? "text-[#127EE3] font-medium" : "text-gray-600 group-hover:text-[#1A1A2E]"}`}>
                    {opt}
                  </span>
                </span>
                {!isChecked && (
                  <span className={`text-[11px] font-medium flex-shrink-0 ${wouldBeEmpty ? "text-amber-500" : "text-gray-400"}`}>
                    +{formatCount(addCount)}
                  </span>
                )}
                {isChecked && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#127EE3] flex-shrink-0" />
                )}
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}

function CandidateCard({
  candidate,
  onContact,
  onBookmark,
  onView,
  interactable = false,
  bookmarked = false,
  revealed = false,
}: {
  candidate: Candidate;
  onContact: () => void;
  onBookmark: () => void;
  onView: () => void;
  interactable?: boolean;
  bookmarked?: boolean;
  revealed?: boolean;
}) {
  const [showAI, setShowAI] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-100 hover:shadow-sm hover:border-gray-200 transition-all">
      {/* Card header */}
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-start gap-4">
          {/* Identity */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-[11px] text-gray-400 font-mono tracking-wide">{candidate.code}</span>
              {revealed && (
                <span className="flex items-center gap-1 px-1.5 py-0.5 bg-emerald-50 rounded text-[10px] font-semibold text-emerald-600">
                  <CheckCircle2 className="w-2.5 h-2.5" />
                  เปิดดูแล้ว
                </span>
              )}
            </div>
            {revealed && candidate.name ? (
              <div className="flex items-baseline gap-2 mb-0.5 flex-wrap">
                <h3 className="text-[16px] font-bold text-[#1A1A2E]">{candidate.name}</h3>
                <span className="text-[13px] text-gray-500">{candidate.title}</span>
              </div>
            ) : (
              <h3 className="text-[15px] font-semibold text-[#1A1A2E] leading-snug mb-0.5">{candidate.title}</h3>
            )}
            <p className="text-[12.5px] text-gray-500">{candidate.company} · {candidate.period}</p>
          </div>

          {/* Score + AI toggle */}
          <div className="flex flex-col items-end gap-2 flex-shrink-0">
            <ScoreBadge score={candidate.matchScore} />
            <button
              onClick={() => setShowAI((v) => !v)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11.5px] font-medium transition-all border ${
                showAI
                  ? "bg-[#0DC2FF]/8 text-[#127EE3] border-[#0DC2FF]/25"
                  : "bg-white text-gray-500 border-gray-200 hover:border-[#0DC2FF]/30 hover:text-[#127EE3]"
              }`}
            >
              <Sparkles className="w-3 h-3" />
              AI อ่านให้
            </button>
          </div>
        </div>

        {/* AI Summary panel */}
        {showAI && (
          <div className="mt-3 px-3.5 py-3 bg-[#F7FBFF] rounded-lg border border-[#0DC2FF]/15">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Sparkles className="w-3 h-3 text-[#127EE3]" />
              <span className="text-[10.5px] font-bold text-[#127EE3] uppercase tracking-wide">AI Summary</span>
            </div>
            <p className="text-[12.5px] text-[#1A1A2E] leading-relaxed mb-2">{candidate.aiSummary}</p>
            <div className="flex flex-wrap gap-1.5">
              {candidate.matchReasons.map((r) => (
                <span key={r} className="px-2 py-0.5 bg-white rounded-full text-[10.5px] text-[#127EE3] font-medium border border-[#0DC2FF]/20">
                  {r}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Key facts row */}
      <div className="px-5 py-2.5 border-t border-gray-50 grid grid-cols-4 gap-4">
        <div>
          <p className="text-[10.5px] text-gray-400 font-medium mb-0.5">ประสบการณ์</p>
          <p className="text-[12.5px] text-[#1A1A2E] font-semibold">{candidate.years}</p>
        </div>
        <div>
          <p className="text-[10.5px] text-gray-400 font-medium mb-0.5">ที่อยู่</p>
          <p className="text-[12.5px] text-[#1A1A2E] font-medium leading-snug truncate">{candidate.location}</p>
        </div>
        <div className="col-span-2">
          <p className="text-[10.5px] text-gray-400 font-medium mb-0.5">การศึกษา</p>
          <p className="text-[12.5px] text-[#1A1A2E] font-medium leading-snug">
            {candidate.education[0]?.degree}{candidate.education[0]?.major ? ` · ${candidate.education[0].major}` : ""}
          </p>
        </div>
      </div>

      {/* Skills + languages */}
      <div className="px-5 py-2.5 border-t border-gray-50 flex flex-wrap gap-1.5">
        {candidate.languages.map((lang) => (
          <span key={lang} className="flex items-center gap-1 px-2 py-0.5 bg-[#EEF6FF] rounded-md text-[11px] text-[#127EE3] font-medium">
            <Languages className="w-2.5 h-2.5" />
            {lang}
          </span>
        ))}
        {candidate.skills.slice(0, 4).map((skill) => (
          <span key={skill} className="px-2 py-0.5 bg-gray-50 border border-gray-100 rounded-md text-[11px] text-gray-600 font-medium">
            {skill}
          </span>
        ))}
        {candidate.skills.length > 4 && (
          <span className="px-2 py-0.5 bg-gray-50 rounded-md text-[11px] text-gray-400">
            +{candidate.skills.length - 4}
          </span>
        )}
      </div>

      {/* Footer actions */}
      <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3 text-[11px] text-gray-400">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {candidate.lastActive}
          </span>
          {candidate.hasResume && (
            <span className="flex items-center gap-1 text-emerald-600">
              <CheckCircle2 className="w-3 h-3" />
              มีเรซูเม่
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onBookmark}
            className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${
              bookmarked ? "bg-[#127EE3]/10 text-[#127EE3]" : "text-gray-400 hover:bg-gray-100 hover:text-[#127EE3]"
            }`}
          >
            {bookmarked ? <BookmarkCheck className="w-4 h-4" /> : <BookmarkPlus className="w-4 h-4" />}
          </button>
          <button
            onClick={onView}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-[12px] font-medium text-gray-600 hover:border-[#127EE3]/40 hover:text-[#127EE3] transition-all"
          >
            <Eye className="w-3.5 h-3.5" />
            ดูโปรไฟล์
          </button>
          <button
            onClick={onContact}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#127EE3] text-white text-[12px] font-semibold hover:bg-[#0f6bc7] transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            ติดต่อ
          </button>
        </div>
      </div>
    </div>
  );
}

interface CandidateSearchPageProps {
  onBack?: () => void;
}

const HISTORY_ITEMS = [
  { id: "h1", query: "Logistics Manager 5+ ปี พูดอังกฤษได้ อยู่กรุงเทพ", date: "วันนี้ 09:15", results: 248, searchCount: 6 },
  { id: "h2", query: "Supply Chain วุฒิโท ใช้ SAP ได้", date: "เมื่อวาน 14:30", results: 93, searchCount: 2 },
  { id: "h3", query: "ผู้จัดการคลังสินค้า มีประสบการณ์ FMCG", date: "3 วันที่แล้ว", results: 57, searchCount: 4 },
  { id: "h4", query: "Procurement เงินเดือน 40–60k กรุงเทพ", date: "5 วันที่แล้ว", results: 312, searchCount: 7 },
  { id: "h5", query: "Freight Forwarding 3 ปีขึ้น ภาษาอังกฤษดี", date: "1 สัปดาห์ที่แล้ว", results: 184, searchCount: 3 },
];

// queries ที่ค้นบ่อย (searchCount >= 4) แสดง Top Picks suggestion
const TOP_PICKS_THRESHOLD = 4;

const BOOKMARKED_IDS = ["1", "3"];
const OPENED_IDS = ["1", "2", "3"];

export default function CandidateSearchPage({ onBack }: CandidateSearchPageProps) {
  const [activeTab, setActiveTab] = useState<TabType>("search");
  const [searchQuery, setSearchQuery] = useState("");
  const [isParsingAI, setIsParsingAI] = useState(false);
  const [aiParsed, setAiParsed] = useState(false);
  const [showFilters, setShowFilters] = useState(true);
  const [expertMode, setExpertMode] = useState(false);

  const [showResumePanel, setShowResumePanel] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [activeCandidateForModal, setActiveCandidateForModal] = useState<Candidate | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set(BOOKMARKED_IDS));

  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({
    salary: [],
    career: [],
    experience: [],
    education: [],
    industry: [],
    schoolDomestic: [],
    schoolAbroad: [],
    faculty: [],
    gpa: [],
    gradYear: [],
    languages: [],
    hobbies: [],
    location: [],
    age: [],
    gender: [],
    vehicle: [],
    lastLogin: [],
    company: [],
  });

  const [activeFilterChips, setActiveFilterChips] = useState<ActiveFilter[]>([]);

  const handleAISearch = () => {
    if (!searchQuery.trim()) return;
    setIsParsingAI(true);
    setTimeout(() => {
      setIsParsingAI(false);
      setAiParsed(true);
      setSelectedFilters({
        salary: ["35,000–55,000"],
        experience: ["6–10 ปี"],
        education: ["ปริญญาตรี", "ปริญญาโท"],
        location: ["กรุงเทพมหานคร", "ปริมณฑล"],
        languages: ["ภาษาอังกฤษ"],
        industry: ["โลจิสติกส์"],
      });
      setActiveFilterChips([
        { id: "1", label: "6–10 ปี", category: "ประสบการณ์" },
        { id: "2", label: "กรุงเทพฯ / ปริมณฑล", category: "พื้นที่" },
        { id: "3", label: "ภาษาอังกฤษ", category: "ภาษา" },
        { id: "4", label: "35k–55k", category: "เงินเดือน" },
      ]);
    }, 1400);
  };

  const toggleFilter = (category: string, value: string) => {
    setSelectedFilters((prev) => {
      const current = prev[category] || [];
      return {
        ...prev,
        [category]: current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current, value],
      };
    });
  };

  const removeChip = (id: string) => {
    setActiveFilterChips((prev) => prev.filter((c) => c.id !== id));
  };

  const clearAll = () => {
    setSelectedFilters({ salary: [], career: [], experience: [], education: [], industry: [], schoolDomestic: [], schoolAbroad: [], faculty: [], gpa: [], gradYear: [], languages: [], hobbies: [], location: [], age: [], gender: [], vehicle: [], lastLogin: [], company: [] });
    setActiveFilterChips([]);
    setSearchQuery("");
    setAiParsed(false);
  };

  const handleViewProfile = (candidate: Candidate) => {
    setActiveCandidateForModal(candidate);
    setShowResumePanel(true);
  };

  const handleContact = (candidate: Candidate) => {
    setActiveCandidateForModal(candidate);
    setShowMessageModal(true);
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const bookmarkedCandidates = CANDIDATES.filter((c) => bookmarkedIds.has(c.id));
  const openedCandidates = CANDIDATES.filter((c) => OPENED_IDS.includes(c.id));

  const totalActive = Object.values(selectedFilters).reduce((a, b) => a + b.length, 0);
  const estimatedCount = useMemo(() => estimateResultCount(selectedFilters), [selectedFilters]);
  const conflicts = useMemo(() => detectConflicts(selectedFilters), [selectedFilters]);
  const topImpacts = useMemo(() => getTopImpacts(selectedFilters), [selectedFilters]);
  const conflictedCategories = useMemo(() => new Set(conflicts.flatMap((c) => c.filters)), [conflicts]);

  const isTooStrict = totalActive > 0 && estimatedCount < 500;
  const isVeryStrict = totalActive > 0 && estimatedCount < 100;

  const tabs: { key: TabType; label: string; count?: number }[] = [
    { key: "search", label: "ค้นหา" },
    { key: "history", label: "ประวัติการค้นหา", count: HISTORY_ITEMS.length },
    { key: "bookmarked", label: "บุ๊กมาร์กไว้", count: bookmarkedCandidates.length },
    { key: "opened", label: "เปิดดูแล้ว", count: openedCandidates.length },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="bg-white border-b border-gray-100 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-[20px] font-bold text-[#1A1A2E]">ค้นหาผู้สมัคร</h1>
            <p className="text-[13px] text-gray-500 mt-0.5">
              พบ <span className="font-bold text-[#127EE3]">3,161,739</span> เรซูเม่ ·
              เครดิตคงเหลือ <span className="font-bold text-[#1A1A2E]">48</span> / 100
            </p>
          </div>
          <div className="text-right">
            <p className="text-[12px] text-gray-400">คลิกเปิดเรซูเม่ไม่เสียเครดิต</p>
            <p className="text-[12px] text-gray-400">ค้นหาจากตำแหน่งงาน → ไม่เสียเครดิต</p>
          </div>
        </div>

        <div className="flex gap-1.5 border-b border-gray-100 -mb-4 pb-0">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`relative px-4 py-2.5 text-[13.5px] font-medium transition-all border-b-2 -mb-px whitespace-nowrap ${
                activeTab === tab.key
                  ? "border-[#127EE3] text-[#127EE3]"
                  : "border-transparent text-gray-500 hover:text-[#1A1A2E]"
              }`}
            >
              {tab.label}
              {tab.count !== undefined && tab.count > 0 && (
                <span className="ml-1.5 px-1.5 py-0.5 bg-[#127EE3]/15 text-[#127EE3] text-[10px] font-bold rounded-full">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {showResumePanel && (
        <ResumePanel onClose={() => setShowResumePanel(false)} />
      )}
      {showMessageModal && activeCandidateForModal && (
        <MessageModal
          candidateTitle={activeCandidateForModal.title}
          candidateCompany={activeCandidateForModal.company}
          candidateExp={activeCandidateForModal.years}
          onClose={() => setShowMessageModal(false)}
        />
      )}

      {activeTab !== "search" && (
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {activeTab === "history" && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <History className="w-4 h-4 text-gray-400" />
                <p className="text-[14px] font-bold text-[#1A1A2E]">ประวัติการค้นหา</p>
                <span className="text-[12px] text-gray-400">{HISTORY_ITEMS.length} รายการ</span>
              </div>

              {/* Top Picks suggestion banner — แสดงเมื่อมี query ที่ค้นบ่อย */}
              {HISTORY_ITEMS.some((h) => h.searchCount >= TOP_PICKS_THRESHOLD) && (
                <div className="mb-5 rounded-2xl bg-gradient-to-br from-[#0B1D3A] to-[#1a3560] p-5 text-white relative overflow-hidden">
                  {/* decorative circles */}
                  <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-[#127EE3]/20 pointer-events-none" />
                  <div className="absolute -bottom-8 -right-2 w-24 h-24 rounded-full bg-[#0DC2FF]/10 pointer-events-none" />

                  <div className="relative">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-[#127EE3]/25 flex items-center justify-center flex-shrink-0">
                        <Bell className="w-5 h-5 text-[#0DC2FF]" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <p className="text-[15px] font-bold">อยากได้คนตรงก่อนใคร?</p>
                          <span className="px-2 py-0.5 bg-[#0DC2FF]/20 rounded-full text-[10px] font-bold text-[#0DC2FF] border border-[#0DC2FF]/30">
                            TOP PICKS
                          </span>
                        </div>
                        <p className="text-[13px] text-white/70 leading-relaxed">
                          คุณค้นหาตำแหน่งนี้บ่อยมาก สมัคร Top Picks แล้วระบบจะแจ้งเตือนทันทีเมื่อมีผู้สมัครที่ตรงกับเกณฑ์ของคุณเข้ามาใหม่ ไม่ต้องค้นหาเอง
                        </p>
                      </div>
                    </div>

                    {/* frequent queries */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {HISTORY_ITEMS.filter((h) => h.searchCount >= TOP_PICKS_THRESHOLD).map((h) => (
                        <div key={h.id} className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 rounded-full border border-white/15">
                          <TrendingUp className="w-3 h-3 text-[#0DC2FF]" />
                          <span className="text-[11.5px] font-medium text-white/90 truncate max-w-[200px]">{h.query}</span>
                          <span className="text-[10px] text-white/50">×{h.searchCount}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      <button className="flex items-center gap-2 px-4 py-2.5 bg-[#127EE3] hover:bg-[#0f6bc7] rounded-xl text-[13px] font-bold text-white transition-all shadow-lg shadow-[#127EE3]/30">
                        <Sparkles className="w-4 h-4" />
                        Subscribe Top Picks
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button className="text-[12px] text-white/50 hover:text-white/80 transition-colors">
                        ดูรายละเอียด
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                {HISTORY_ITEMS.map((item) => {
                  const isFrequent = item.searchCount >= TOP_PICKS_THRESHOLD;
                  return (
                    <div
                      key={item.id}
                      className={`bg-white rounded-2xl border px-5 py-4 flex items-center justify-between hover:shadow-sm transition-all group ${
                        isFrequent ? "border-[#127EE3]/20 ring-1 ring-[#127EE3]/10" : "border-gray-100"
                      }`}
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${isFrequent ? "bg-[#127EE3]/10" : "bg-[#F0F2F5]"}`}>
                          <Search className={`w-3.5 h-3.5 ${isFrequent ? "text-[#127EE3]" : "text-gray-400"}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="text-[14px] font-semibold text-[#1A1A2E] truncate">{item.query}</p>
                            {isFrequent && (
                              <span className="flex items-center gap-1 px-2 py-0.5 bg-[#127EE3]/10 rounded-full text-[10px] font-bold text-[#127EE3] border border-[#127EE3]/15 flex-shrink-0">
                                <TrendingUp className="w-2.5 h-2.5" />
                                ค้นบ่อย ×{item.searchCount}
                              </span>
                            )}
                          </div>
                          <p className="text-[12px] text-gray-400 mt-0.5">
                            {item.date} · <span className="text-[#127EE3] font-medium">{item.results} คน</span>
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                        {isFrequent && (
                          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B1D3A] text-white text-[11.5px] font-semibold hover:bg-[#1a3560] transition-colors">
                            <Bell className="w-3 h-3" />
                            แจ้งเตือน
                          </button>
                        )}
                        <button
                          onClick={() => {
                            setSearchQuery(item.query);
                            setActiveTab("search");
                          }}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#127EE3]/8 text-[#127EE3] text-[12px] font-semibold hover:bg-[#127EE3]/15 transition-colors"
                        >
                          <Search className="w-3 h-3" />
                          ค้นหาอีกครั้ง
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "bookmarked" && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Bookmark className="w-4 h-4 text-[#127EE3]" />
                <p className="text-[14px] font-bold text-[#1A1A2E]">บุ๊กมาร์กไว้</p>
                <span className="text-[12px] text-gray-400">{bookmarkedCandidates.length} คน</span>
              </div>
              {bookmarkedCandidates.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-[#F0F2F5] flex items-center justify-center mb-3">
                    <BookmarkPlus className="w-6 h-6 text-gray-300" />
                  </div>
                  <p className="text-[14px] font-semibold text-gray-400">ยังไม่มีบุ๊กมาร์ก</p>
                  <p className="text-[12px] text-gray-400 mt-1">กดไอคอนบุ๊กมาร์กที่ card ผู้สมัครเพื่อบันทึกไว้</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {bookmarkedCandidates.map((candidate) => (
                    <CandidateCard
                      key={candidate.id}
                      candidate={candidate}
                      interactable={OPENED_IDS.includes(candidate.id)}
                      revealed={OPENED_IDS.includes(candidate.id)}
                      bookmarked={bookmarkedIds.has(candidate.id)}
                      onView={() => handleViewProfile(candidate)}
                      onContact={() => handleContact(candidate)}
                      onBookmark={() => handleToggleBookmark(candidate.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "opened" && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Eye className="w-4 h-4 text-gray-400" />
                <p className="text-[14px] font-bold text-[#1A1A2E]">เปิดดูแล้ว</p>
                <span className="text-[12px] text-gray-400">{openedCandidates.length} คน</span>
              </div>
              <div className="space-y-3">
                {openedCandidates.map((candidate) => (
                  <CandidateCard
                    key={candidate.id}
                    candidate={candidate}
                    interactable={true}
                    revealed={true}
                    bookmarked={bookmarkedIds.has(candidate.id)}
                    onView={() => handleViewProfile(candidate)}
                    onContact={() => handleContact(candidate)}
                    onBookmark={() => handleToggleBookmark(candidate.id)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div className={`flex flex-1 min-h-0 overflow-hidden ${activeTab !== "search" ? "hidden" : ""}`}>
        {showFilters && (
          <aside className="w-[256px] flex-shrink-0 bg-white border-r border-gray-100 flex flex-col overflow-y-auto">
            <div className="px-4 py-3 border-b border-gray-100 sticky top-0 bg-white z-10">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-gray-500" />
                  <span className="text-[13px] font-bold text-[#1A1A2E]">ตัวกรอง</span>
                  {totalActive > 0 && (
                    <span className="w-5 h-5 rounded-full bg-[#127EE3] text-white text-[10px] font-bold flex items-center justify-center">
                      {totalActive}
                    </span>
                  )}
                </div>
                {totalActive > 0 && (
                  <button
                    onClick={clearAll}
                    className="flex items-center gap-1 text-[12px] text-gray-400 hover:text-[#127EE3] transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    ล้าง
                  </button>
                )}
              </div>
              <div className={`flex items-center justify-between rounded-lg px-3 py-2 ${isVeryStrict ? "bg-red-50 border border-red-200" : isTooStrict ? "bg-amber-50 border border-amber-200" : "bg-[#F0F2F5]"}`}>
                <div className="flex items-center gap-1.5">
                  {isVeryStrict ? (
                    <AlertCircle className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                  ) : isTooStrict ? (
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                  ) : (
                    <Users className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                  )}
                  <span className={`text-[11px] font-medium ${isVeryStrict ? "text-red-600" : isTooStrict ? "text-amber-700" : "text-gray-500"}`}>
                    {totalActive === 0 ? "ทั้งหมด" : "ประมาณ"}
                  </span>
                </div>
                <span className={`text-[14px] font-bold ${isVeryStrict ? "text-red-600" : isTooStrict ? "text-amber-700" : "text-[#127EE3]"}`}>
                  {formatCount(totalActive === 0 ? TOTAL_CANDIDATES : estimatedCount)} คน
                </span>
              </div>
            </div>

            <div className="px-4 py-3 border-b border-gray-100">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">ชื่อตำแหน่ง</p>
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="เช่น Logistics Manager"
                  className="w-full pl-8 pr-3 py-2 text-[12.5px] bg-[#F0F2F5] rounded-lg border border-transparent focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all placeholder:text-gray-400"
                />
              </div>
            </div>

            <div className="px-4 py-3 border-b border-gray-100">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">คำค้นหา</p>
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="ทักษะ, เครื่องมือ, ฯลฯ"
                  className="w-full pl-8 pr-3 py-2 text-[12.5px] bg-[#F0F2F5] rounded-lg border border-transparent focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all placeholder:text-gray-400"
                />
              </div>
            </div>

            <div className="flex-1">

              {(conflicts.length > 0 || isTooStrict) && (
                <div className="mx-3 mt-3 mb-1 space-y-2">
                  {isVeryStrict && (
                    <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2.5">
                      <div className="flex items-start gap-2 mb-2">
                        <AlertCircle className="w-3.5 h-3.5 text-red-500 flex-shrink-0 mt-0.5" />
                        <p className="text-[12px] font-semibold text-red-700">Filter เข้มงวดเกินไป</p>
                      </div>
                      <p className="text-[11.5px] text-red-600 mb-2">เหลือผู้สมัครน้อยมาก ลองผ่อนคลาย filter เหล่านี้:</p>
                      <div className="space-y-1">
                        {topImpacts.map((imp) => (
                          <div key={imp.category} className="flex items-center justify-between">
                            <span className="text-[11px] text-red-700 font-medium">{imp.label}</span>
                            <button
                              onClick={() => toggleFilter(imp.category, selectedFilters[imp.category]?.[0] ?? "")}
                              className="text-[10.5px] text-red-500 hover:text-red-700 underline"
                            >
                              ผ่อนคลาย
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {!isVeryStrict && isTooStrict && (
                    <div className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2.5">
                      <div className="flex items-start gap-2 mb-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
                        <p className="text-[12px] font-semibold text-amber-800">ผลลัพธ์น้อยกว่าที่ควร</p>
                      </div>
                      <div className="space-y-1">
                        {topImpacts.map((imp) => (
                          <div key={imp.category} className="flex items-center gap-1.5">
                            <TrendingDown className="w-3 h-3 text-amber-500 flex-shrink-0" />
                            <span className="text-[11.5px] text-amber-700">{imp.label} ตัดออก ~{imp.removedPct}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {conflicts.map((c, i) => (
                    <div key={i} className="rounded-lg bg-orange-50 border border-orange-200 px-3 py-2.5 flex items-start gap-2">
                      <Lightbulb className="w-3.5 h-3.5 text-orange-500 flex-shrink-0 mt-0.5" />
                      <p className="text-[11.5px] text-orange-700">{c.message}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="px-4 pt-3 pb-1">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">ตัวกรองผลการค้นหา</p>
              </div>
              <FilterSection
                title="เงินเดือนปัจจุบัน"
                options={FILTER_OPTIONS.salary}
                selected={selectedFilters.salary}
                onToggle={(v) => toggleFilter("salary", v)}
                currentResultCount={estimatedCount}
                isConflicted={conflictedCategories.has("salary")}
              />
              <FilterSection
                title="สายอาชีพ"
                options={FILTER_OPTIONS.career}
                selected={selectedFilters.career}
                onToggle={(v) => toggleFilter("career", v)}
                currentResultCount={estimatedCount}
                isConflicted={conflictedCategories.has("career")}
              />
              <FilterSection
                title="ปีประสบการณ์"
                options={FILTER_OPTIONS.experience}
                selected={selectedFilters.experience}
                onToggle={(v) => toggleFilter("experience", v)}
                currentResultCount={estimatedCount}
                isConflicted={conflictedCategories.has("experience")}
              />
              <FilterSection
                title="วุฒิการศึกษา"
                options={FILTER_OPTIONS.education}
                selected={selectedFilters.education}
                onToggle={(v) => toggleFilter("education", v)}
                currentResultCount={estimatedCount}
                isConflicted={conflictedCategories.has("education")}
              />
              <FilterSection
                title="ประเภทธุรกิจ"
                options={FILTER_OPTIONS.industry}
                selected={selectedFilters.industry}
                onToggle={(v) => toggleFilter("industry", v)}
                currentResultCount={estimatedCount}
                isConflicted={conflictedCategories.has("industry")}
              />

              <div className="px-4 pt-4 pb-2 flex items-center justify-between">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">ตัวกรองขั้นสูง</p>
                <button
                  onClick={() => setExpertMode((v) => !v)}
                  className={`flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-all ${
                    expertMode
                      ? "bg-[#127EE3] text-white border-[#127EE3]"
                      : "bg-white text-gray-500 border-gray-200 hover:border-[#127EE3] hover:text-[#127EE3]"
                  }`}
                >
                  {expertMode ? "ซ่อน" : "เปิดใช้"}
                </button>
              </div>

              {!expertMode && (
                <div className="mx-3 mb-3 rounded-lg bg-[#F0F2F5] px-3 py-2.5 flex items-start gap-2">
                  <Info className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
                  <p className="text-[11.5px] text-gray-500">
                    Filter ขั้นสูง เช่น สถาบัน, เกรด, งานอดิเรก — เปิดใช้เมื่อต้องการคัดเฉพาะเจาะจงมากขึ้น
                  </p>
                </div>
              )}

              {expertMode && (
                <>
                  <div className="px-4 pt-1 pb-1">
                    <p className="text-[11.5px] font-semibold text-gray-500">การศึกษา</p>
                  </div>
                  <FilterSection
                    title="สถาบันการศึกษา (ในประเทศ)"
                    options={FILTER_OPTIONS.schoolDomestic}
                    selected={selectedFilters.schoolDomestic}
                    onToggle={(v) => toggleFilter("schoolDomestic", v)}
                    currentResultCount={estimatedCount}
                    isConflicted={conflictedCategories.has("schoolDomestic")}
                  />
                  <FilterSection
                    title="สถาบันการศึกษา (ต่างประเทศ)"
                    options={FILTER_OPTIONS.schoolAbroad}
                    selected={selectedFilters.schoolAbroad}
                    onToggle={(v) => toggleFilter("schoolAbroad", v)}
                    currentResultCount={estimatedCount}
                    isConflicted={conflictedCategories.has("schoolAbroad")}
                  />
                  <FilterSection
                    title="คณะในสายงาน"
                    options={FILTER_OPTIONS.faculty}
                    selected={selectedFilters.faculty}
                    onToggle={(v) => toggleFilter("faculty", v)}
                    currentResultCount={estimatedCount}
                    isConflicted={conflictedCategories.has("faculty")}
                  />
                  <FilterSection
                    title="เกรดเฉลี่ย"
                    options={FILTER_OPTIONS.gpa}
                    selected={selectedFilters.gpa}
                    onToggle={(v) => toggleFilter("gpa", v)}
                    currentResultCount={estimatedCount}
                    isConflicted={conflictedCategories.has("gpa")}
                  />
                  <FilterSection
                    title="ปีที่จบการศึกษา (ปริญญาตรี)"
                    options={FILTER_OPTIONS.gradYear}
                    selected={selectedFilters.gradYear}
                    onToggle={(v) => toggleFilter("gradYear", v)}
                    currentResultCount={estimatedCount}
                    isConflicted={conflictedCategories.has("gradYear")}
                  />

                  <div className="px-4 pt-3 pb-1">
                    <p className="text-[11.5px] font-semibold text-gray-500">ข้อมูลส่วนตัว</p>
                  </div>
                  <FilterSection
                    title="ทักษะภาษา"
                    options={FILTER_OPTIONS.languages}
                    selected={selectedFilters.languages}
                    onToggle={(v) => toggleFilter("languages", v)}
                    currentResultCount={estimatedCount}
                    isConflicted={conflictedCategories.has("languages")}
                  />
                  <FilterSection
                    title="ดนตรี กีฬา งานอดิเรก"
                    options={FILTER_OPTIONS.hobbies}
                    selected={selectedFilters.hobbies}
                    onToggle={(v) => toggleFilter("hobbies", v)}
                    currentResultCount={estimatedCount}
                    isConflicted={conflictedCategories.has("hobbies")}
                  />
                  <FilterSection
                    title="ที่อยู่ปัจจุบัน"
                    options={FILTER_OPTIONS.location}
                    selected={selectedFilters.location}
                    onToggle={(v) => toggleFilter("location", v)}
                    currentResultCount={estimatedCount}
                    isConflicted={conflictedCategories.has("location")}
                  />
                  <FilterSection
                    title="อายุ"
                    options={FILTER_OPTIONS.age}
                    selected={selectedFilters.age}
                    onToggle={(v) => toggleFilter("age", v)}
                    currentResultCount={estimatedCount}
                    isConflicted={conflictedCategories.has("age")}
                  />
                  <FilterSection
                    title="เพศ"
                    options={FILTER_OPTIONS.gender}
                    selected={selectedFilters.gender}
                    onToggle={(v) => toggleFilter("gender", v)}
                    currentResultCount={estimatedCount}
                    isConflicted={conflictedCategories.has("gender")}
                  />

                  <div className="px-4 pt-3 pb-1">
                    <p className="text-[11.5px] font-semibold text-gray-500">อื่นๆ</p>
                  </div>
                  <FilterSection
                    title="รถส่วนตัว"
                    options={FILTER_OPTIONS.vehicle}
                    selected={selectedFilters.vehicle}
                    onToggle={(v) => toggleFilter("vehicle", v)}
                    currentResultCount={estimatedCount}
                    isConflicted={conflictedCategories.has("vehicle")}
                  />
                  <FilterSection
                    title="เข้าสู่ระบบภายในระยะเวลา"
                    options={FILTER_OPTIONS.lastLogin}
                    selected={selectedFilters.lastLogin}
                    onToggle={(v) => toggleFilter("lastLogin", v)}
                    currentResultCount={estimatedCount}
                    isConflicted={conflictedCategories.has("lastLogin")}
                  />
                  <FilterSection
                    title="บริษัท"
                    options={FILTER_OPTIONS.company}
                    selected={selectedFilters.company}
                    onToggle={(v) => toggleFilter("company", v)}
                    currentResultCount={estimatedCount}
                    isConflicted={conflictedCategories.has("company")}
                  />
                </>
              )}
            </div>
          </aside>
        )}

        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <div className="bg-white px-5 py-4 flex-shrink-0 border-b border-gray-100">
            <div className="flex gap-2 mb-3">
              <div className="flex-1 relative">
                <Sparkles className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0DC2FF]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAISearch()}
                  placeholder="พิมพ์เป็นภาษาพูดได้เลย เช่น 'PM 5 ปีขึ้นไป พูดอังกฤษได้ อยู่กรุงเทพ' แล้ว AI จะแปลงเป็น filter ให้"
                  className="w-full pl-10 pr-4 py-3 text-[13.5px] bg-white rounded-xl border border-gray-200 focus:outline-none focus:border-[#0DC2FF] shadow-sm placeholder:text-gray-400 transition-all"
                />
              </div>
              <button
                onClick={handleAISearch}
                disabled={isParsingAI}
                className="flex items-center gap-2 px-5 py-3 bg-[#127EE3] text-white text-[13.5px] font-semibold rounded-xl hover:bg-[#0f6bc7] transition-colors shadow-sm disabled:opacity-70 flex-shrink-0"
              >
                {isParsingAI ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    กำลังวิเคราะห์...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    AI ค้นหา
                  </>
                )}
              </button>
              <button
                onClick={() => setShowFilters((v) => !v)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-[13px] font-medium transition-all flex-shrink-0 ${
                  showFilters
                    ? "bg-white border-[#0DC2FF]/40 text-[#127EE3]"
                    : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                <Filter className="w-4 h-4" />
                {showFilters ? "ซ่อน Filter" : "แสดง Filter"}
                {totalActive > 0 && (
                  <span className="w-5 h-5 rounded-full bg-[#127EE3] text-white text-[10px] font-bold flex items-center justify-center">
                    {totalActive}
                  </span>
                )}
              </button>
            </div>

            {!aiParsed && !isParsingAI && (
              <div className="flex gap-2 flex-wrap">
                {AI_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => { setSearchQuery(s); }}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-gray-200 text-[12px] text-gray-600 hover:border-[#0DC2FF] hover:text-[#127EE3] transition-all"
                  >
                    <Sparkles className="w-3 h-3 text-[#0DC2FF]" />
                    {s}
                  </button>
                ))}
              </div>
            )}

            {aiParsed && activeFilterChips.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#0DC2FF]" />
                  <span className="text-[12px] font-semibold text-[#127EE3]">AI แปลงเป็น:</span>
                </div>
                {activeFilterChips.map((chip) => (
                  <div
                    key={chip.id}
                    className="flex items-center gap-1.5 px-2.5 py-1 bg-[#127EE3]/10 rounded-full border border-[#127EE3]/20"
                  >
                    <span className="text-[10.5px] text-gray-400">{chip.category}</span>
                    <span className="text-[12px] text-[#127EE3] font-semibold">{chip.label}</span>
                    <button
                      onClick={() => removeChip(chip.id)}
                      className="text-[#127EE3] hover:text-[#0f6bc7] ml-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={clearAll}
                  className="text-[12px] text-gray-400 hover:text-gray-600 flex items-center gap-1 ml-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  ล้าง
                </button>
              </div>
            )}

            {isParsingAI && (
              <div className="flex items-center gap-2 px-4 py-2.5 bg-[#0DC2FF]/8 rounded-xl border border-[#0DC2FF]/20">
                <Loader2 className="w-4 h-4 text-[#127EE3] animate-spin" />
                <span className="text-[13px] text-[#127EE3] font-medium">
                  AI กำลังวิเคราะห์คำค้นหาและแปลงเป็น filter...
                </span>
              </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto bg-[#F7F8FA]">
            <div className="px-5 py-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[13px] text-gray-500">
                  แสดง <span className="font-semibold text-[#1A1A2E]">{CANDIDATES.length}</span> จาก{" "}
                  <span className="font-semibold text-[#1A1A2E]">3,161,739</span> เรซูเม่
                  {aiParsed && (
                    <span className="ml-2 px-2 py-0.5 bg-[#EEF6FF] text-[#127EE3] rounded-full text-[11px] font-semibold">
                      จัดเรียงตาม AI Match Score
                    </span>
                  )}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-gray-400">เรียงตาม</span>
                  <select className="text-[12px] border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white focus:outline-none focus:border-[#0DC2FF] text-gray-600">
                    <option>AI Match Score</option>
                    <option>เข้าสู่ระบบล่าสุด</option>
                    <option>ประสบการณ์มากสุด</option>
                    <option>เงินเดือนน้อยสุด</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2.5">
                {CANDIDATES.map((candidate, idx) => (
                  <CandidateCard
                    key={candidate.id}
                    candidate={candidate}
                    interactable={idx < 2}
                    bookmarked={bookmarkedIds.has(candidate.id)}
                    onContact={() => idx < 2 ? handleContact(candidate) : undefined}
                    onBookmark={() => handleToggleBookmark(candidate.id)}
                    onView={() => idx < 2 ? handleViewProfile(candidate) : undefined}
                  />
                ))}
              </div>

              <div className="mt-6 flex items-center justify-center gap-1.5">
                {[1, 2, 3, "...", 12].map((p, i) => (
                  <button
                    key={i}
                    className={`w-8 h-8 rounded-lg text-[13px] font-medium transition-colors ${
                      p === 1
                        ? "bg-[#127EE3] text-white"
                        : "text-gray-500 hover:bg-white hover:border hover:border-gray-200"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
