import { useState } from "react";
import {
  ArrowLeft, Check, Zap, Star, TrendingUp, Award, Briefcase,
  Users, Search, MessageSquare, ChevronRight, Sparkles, Package,
  ShieldCheck, Clock, BarChart2, Calendar, AlertTriangle, Coins,
  RefreshCw, Phone, Tag, Timer,
} from "lucide-react";
import PaymentModal from "./PaymentModal";

interface PricingPageProps {
  onBack: () => void;
}

// ─── Active packages (same expiry for Job+Talent bundle) ─────────────────────

const ACTIVE_PACKAGES = [
  {
    id: "job-talent",
    label: "Job + Talent Credit",
    items: ["Job Quota — เหลือ 2 จาก 5", "Talent Credit — เหลือ 800 จาก 2,000"],
    expiryDate: "30 มิ.ย. 2569",
    daysLeft: 432,
    iconA: Briefcase,
    iconB: Coins,
    iconColorA: "text-[#127EE3]",
    iconColorB: "text-amber-500",
    iconBgA: "bg-[#EBF5FF]",
    iconBgB: "bg-amber-50",
    usedA: 3, totalA: 5,
    usedB: 1200, totalB: 2000,
  },
  {
    id: "branding",
    label: "Employer Branding",
    items: ["YOU SAY + HR SAY · Active"],
    expiryDate: "31 ก.ค. 2569",
    daysLeft: 463,
    iconA: Award,
    iconB: null,
    iconColorA: "text-rose-500",
    iconColorB: "",
    iconBgA: "bg-rose-50",
    iconBgB: "",
    usedA: null, totalA: null,
    usedB: null, totalB: null,
  },
];

// ─── Bundle tiers ─────────────────────────────────────────────────────────────

interface BundleTier {
  id: string;
  label: string;
  tag?: string;
  recommended?: boolean;
  price: number;
  originalPrice?: number;
  savings?: number;
  includes: { name: string; detail: string; color: string }[];
  note: string;
}

const BUNDLE_TIERS: BundleTier[] = [
  {
    id: "bundle-lite",
    label: "Bundle Lite",
    price: 59900,
    originalPrice: 68900,
    savings: 9000,
    includes: [
      { name: "Job Credit", detail: "10 ตำแหน่ง", color: "bg-blue-50 text-blue-700" },
      { name: "Talent Credit", detail: "100 Credits", color: "bg-sky-50 text-sky-700" },
    ],
    note: "เหมาะสำหรับทีมขนาดเล็ก เพิ่งเริ่มสรรหา",
  },
  {
    id: "bundle-pro",
    label: "Bundle Pro",
    tag: "ลด 24%",
    recommended: true,
    price: 119000,
    originalPrice: 156300,
    savings: 37300,
    includes: [
      { name: "Job Credit", detail: "20 ตำแหน่ง", color: "bg-blue-50 text-blue-700" },
      { name: "Talent Credit", detail: "200 Credits", color: "bg-sky-50 text-sky-700" },
      { name: "HR SAY Branding", detail: "3 เดือน", color: "bg-rose-50 text-rose-700" },
    ],
    note: "คุ้มที่สุด — คุณค้นหา Talent บ่อย + Branding เพิ่ม Response Rate 2x",
  },
  {
    id: "bundle-elite",
    label: "Bundle Elite",
    tag: "ลด 27%",
    price: 229000,
    originalPrice: 312900,
    savings: 83900,
    includes: [
      { name: "Job Credit", detail: "50 ตำแหน่ง", color: "bg-blue-50 text-blue-700" },
      { name: "Talent Credit", detail: "500 Credits", color: "bg-sky-50 text-sky-700" },
      { name: "YOU SAY Branding", detail: "6 เดือน", color: "bg-rose-50 text-rose-700" },
    ],
    note: "สำหรับองค์กรที่สรรหาเยอะและต้องการ Employer Brand ระดับสูงสุด",
  },
];

// ─── Individual packages — 3 tiers each, no standard/pro naming ──────────────

interface PackageItem {
  id: string;
  name: string;
  category: "job" | "talent" | "branding";
  slots: number | null;
  unit: string;
  price: number;
  originalPrice?: number;
  features: string[];
  recommended?: boolean;
  tag?: string;
}

// Job pricing: 10 slots = 49,000 → ต่อ slot = 4,900
// 20 slots: ลด 20% → 78,400 → 79,900 (rounded)
// 50 slots: ลด 35% → 159,250 → 159,000 (rounded)
const JOB_PACKAGES: PackageItem[] = [
  {
    id: "job-s",
    name: "10 ตำแหน่ง",
    category: "job",
    slots: 10,
    unit: "/ 30 วัน",
    price: 49000,
    features: ["ประกาศงาน 10 ตำแหน่ง", "แสดงผล 30 วัน/ตำแหน่ง", "รับสมัครไม่จำกัด", "ดู Applicants ทั้งหมด"],
  },
  {
    id: "job-m",
    name: "20 ตำแหน่ง",
    category: "job",
    slots: 20,
    unit: "/ 30 วัน",
    price: 79900,
    originalPrice: 98000,
    recommended: true,
    tag: "ลด 18%",
    features: ["ประกาศงาน 20 ตำแหน่ง", "แสดงผล 30 วัน/ตำแหน่ง", "Boost หน้าค้นหา ×2", "แสดง Logo บริษัท", "Priority listing"],
  },
  {
    id: "job-l",
    name: "50 ตำแหน่ง",
    category: "job",
    slots: 50,
    unit: "/ 30 วัน",
    price: 159000,
    originalPrice: 245000,
    tag: "ลด 35%",
    features: ["ประกาศงาน 50 ตำแหน่ง", "แสดงผล 30 วัน/ตำแหน่ง", "Boost หน้าค้นหา ×3", "Feature listing", "Dedicated support"],
  },
];

// Talent: 100 credits = 19,900, 200 = ลด 20% = 31,900, 500 = ลด 35% = 64,900
const TALENT_PACKAGES: PackageItem[] = [
  {
    id: "talent-s",
    name: "100 Credits",
    category: "talent",
    slots: 100,
    unit: "Credits",
    price: 19900,
    features: ["100 Talent Credits", "ค้นหาด้วย AI Filter", "ส่ง Direct Message", "ดู Full Profile"],
  },
  {
    id: "talent-m",
    name: "200 Credits",
    category: "talent",
    slots: 200,
    unit: "Credits",
    price: 31900,
    originalPrice: 39800,
    recommended: true,
    tag: "ลด 20%",
    features: ["200 Talent Credits", "AI Match Score", "Email จีบอัตโนมัติ", "Export รายชื่อ", "Top Picks Access"],
  },
  {
    id: "talent-l",
    name: "500 Credits",
    category: "talent",
    slots: 500,
    unit: "Credits",
    price: 64900,
    originalPrice: 99500,
    tag: "ลด 35%",
    features: ["500 Talent Credits", "AI Match Score", "Email + SMS อัตโนมัติ", "Export รายชื่อ", "Priority search results", "Dedicated account"],
  },
];

const BRANDING_PACKAGE: PackageItem = {
  id: "branding-main",
  name: "Employer Branding",
  category: "branding",
  slots: null,
  unit: "6 เดือน",
  price: 89000,
  originalPrice: 120000,
  tag: "ลด 26%",
  features: [
    "Company Branding Page",
    "YOU SAY — ให้พนักงานรีวิวจริง",
    "HR SAY — HR แนะนำตัวตรง Talent",
    "ปรากฏหน้า Home Talent",
    "Video & Story ได้",
    "Analytics Dashboard",
    "Badge DREAM COMPANY",
  ],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function ExpiryChip({ daysLeft, date }: { daysLeft: number; date: string }) {
  const isCritical = daysLeft <= 7;
  const isWarning = daysLeft <= 14;
  return (
    <div className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap ${
      isCritical ? "bg-red-50 border border-red-100 text-red-600" :
      isWarning  ? "bg-amber-50 border border-amber-100 text-amber-600" :
                   "bg-gray-50 border border-gray-100 text-gray-500"
    }`}>
      {isWarning ? <AlertTriangle className="w-3 h-3 flex-shrink-0" /> : <Calendar className="w-3 h-3 flex-shrink-0" />}
      {date}
      {isWarning && <span className="opacity-75">· {daysLeft} วัน</span>}
    </div>
  );
}

// ─── Active packages block ────────────────────────────────────────────────────

function ActivePackagesSection() {
  const warningItems = ACTIVE_PACKAGES.filter((p) => p.daysLeft <= 14);
  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <h2 className="text-[14px] font-bold text-[#1A1A2E]">แพ็กเกจที่ใช้งานอยู่</h2>
        {warningItems.length > 0 && (
          <span className="flex items-center gap-1.5 text-[11.5px] font-bold text-amber-600 bg-amber-50 border border-amber-100 px-2.5 py-1 rounded-full">
            <AlertTriangle className="w-3.5 h-3.5" />
            {warningItems.length} รายการใกล้หมดอายุ
          </span>
        )}
      </div>
      <div className="divide-y divide-gray-50">
        {ACTIVE_PACKAGES.map((pkg) => {
          const IconA = pkg.iconA;
          const isWarning = pkg.daysLeft <= 14;
          const isCritical = pkg.daysLeft <= 7;
          const pctA = pkg.usedA !== null && pkg.totalA !== null ? (pkg.usedA / pkg.totalA) * 100 : null;
          const pctB = pkg.usedB !== null && pkg.totalB !== null ? (pkg.usedB / pkg.totalB) * 100 : null;
          return (
            <div key={pkg.id} className={`flex items-center gap-4 px-5 py-4 ${isWarning ? "bg-amber-50/30" : ""}`}>
              {/* Icons */}
              <div className="flex items-center flex-shrink-0">
                <div className={`w-9 h-9 rounded-xl ${pkg.iconBgA} flex items-center justify-center`}>
                  <IconA className={`w-4.5 h-4.5 ${pkg.iconColorA}`} />
                </div>
                {pkg.iconB && (
                  <div className={`w-9 h-9 rounded-xl ${pkg.iconBgB} flex items-center justify-center -ml-2 border-2 border-white`}>
                    <pkg.iconB className={`w-4.5 h-4.5 ${pkg.iconColorB}`} />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[13.5px] font-bold text-[#1A1A2E]">{pkg.label}</span>
                  {isWarning && (
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${isCritical ? "text-red-600 bg-red-50 border-red-100" : "text-amber-600 bg-amber-50 border-amber-100"}`}>
                      {isCritical ? "ด่วน!" : "ใกล้หมด"}
                    </span>
                  )}
                </div>
                {pkg.items.map((item) => (
                  <p key={item} className="text-[11.5px] text-gray-500">{item}</p>
                ))}
                {/* Progress bars */}
                {pctA !== null && (
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="h-1 bg-gray-100 rounded-full overflow-hidden w-20">
                      <div className="h-full rounded-full bg-gradient-to-r from-[#127EE3] to-[#0DC2FF]" style={{ width: `${pctA}%` }} />
                    </div>
                    {pctB !== null && (
                      <div className="h-1 bg-gray-100 rounded-full overflow-hidden w-20">
                        <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500" style={{ width: `${pctB}%` }} />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Expiry */}
              <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                <ExpiryChip daysLeft={pkg.daysLeft} date={pkg.expiryDate} />
                {isWarning && (
                  <button className="flex items-center gap-1 text-[11px] font-semibold text-[#127EE3] hover:text-[#0DC2FF] transition-colors">
                    <RefreshCw className="w-3 h-3" />
                    ต่ออายุ
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Bundle section ───────────────────────────────────────────────────────────

function BundleSection({
  selectedBundle,
  onSelect,
}: {
  selectedBundle: string | null;
  onSelect: (id: string | null) => void;
}) {
  return (
    <div className="relative">
      <div className="absolute -top-3.5 left-5 bg-gradient-to-r from-[#127EE3] to-[#0DC2FF] text-white text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 z-10">
        <Sparkles className="w-3 h-3" /> Super Bundle — ประหยัดกว่าซื้อแยก
      </div>
      <div className="grid grid-cols-3 gap-4 pt-3">
        {BUNDLE_TIERS.map((tier) => {
          const isSelected = selectedBundle === tier.id;
          return (
            <div
              key={tier.id}
              onClick={() => onSelect(isSelected ? null : tier.id)}
              className={`relative cursor-pointer rounded-xl border-2 p-5 transition-all hover:shadow-md ${
                isSelected
                  ? "border-[#127EE3] bg-[#F0F7FF] shadow-md shadow-[#127EE3]/10"
                  : tier.recommended
                  ? "border-[#127EE3]/40 bg-gradient-to-b from-[#F8FBFF] to-white hover:border-[#127EE3]/70"
                  : "border-gray-100 bg-white hover:border-gray-200"
              }`}
            >
              {tier.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#127EE3] to-[#0DC2FF] text-white text-[10.5px] font-bold px-3 py-0.5 rounded-full whitespace-nowrap">
                  แนะนำ
                </div>
              )}
              {tier.tag && (
                <div className="absolute top-3 right-3 bg-rose-50 text-rose-600 text-[10px] font-bold px-2 py-0.5 rounded-full border border-rose-100">
                  {tier.tag}
                </div>
              )}

              <p className="text-[15px] font-bold text-[#1A1A2E] mb-0.5">{tier.label}</p>
              <p className="text-[11.5px] text-gray-400 mb-3 leading-snug">{tier.note}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {tier.includes.map((item) => (
                  <span key={item.name} className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${item.color}`}>
                    {item.name} {item.detail}
                  </span>
                ))}
              </div>

              <div className="mb-3">
                {tier.originalPrice && (
                  <span className="text-[12px] text-gray-300 line-through block">฿{tier.originalPrice.toLocaleString()}</span>
                )}
                <span className="text-[24px] font-bold text-[#1A1A2E]">฿{tier.price.toLocaleString()}</span>
                {tier.savings && (
                  <p className="text-[11.5px] text-emerald-600 font-semibold mt-0.5">ประหยัด ฿{tier.savings.toLocaleString()}</p>
                )}
              </div>

              <button
                className={`w-full py-2 rounded-xl text-[13px] font-bold transition-all ${
                  isSelected
                    ? "bg-[#127EE3] text-white shadow-sm"
                    : tier.recommended
                    ? "bg-[#127EE3] text-white hover:bg-[#0e6bc7] shadow-sm shadow-[#127EE3]/25"
                    : "bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-100"
                }`}
              >
                {isSelected ? "เลือกแล้ว ✓" : "เลือก Bundle นี้"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Individual package card — 3 cols ─────────────────────────────────────────

function PackageCard3({
  pkg,
  selected,
  onSelect,
}: {
  pkg: PackageItem;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <div
      onClick={onSelect}
      className={`relative cursor-pointer rounded-xl border-2 p-5 transition-all hover:shadow-md flex flex-col ${
        selected ? "border-[#127EE3] bg-[#F0F7FF] shadow-md shadow-[#127EE3]/10" : "border-gray-100 bg-white hover:border-gray-200"
      } ${pkg.recommended ? "ring-2 ring-[#0DC2FF]/25" : ""}`}
    >
      {pkg.recommended && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#127EE3] to-[#0DC2FF] text-white text-[10.5px] font-bold px-3 py-0.5 rounded-full whitespace-nowrap">
          แนะนำ
        </div>
      )}
      {pkg.tag && !pkg.recommended && (
        <div className="absolute top-3 right-3 bg-rose-50 text-rose-600 text-[10px] font-bold px-2 py-0.5 rounded-full border border-rose-100">
          {pkg.tag}
        </div>
      )}

      <div className="mb-3">
        {pkg.originalPrice && (
          <span className="text-[11.5px] text-gray-300 line-through block">฿{pkg.originalPrice.toLocaleString()}</span>
        )}
        <span className="text-[22px] font-bold text-[#1A1A2E]">฿{pkg.price.toLocaleString()}</span>
        <p className="text-[12px] font-semibold text-[#127EE3]">
          {pkg.slots ? `${pkg.slots.toLocaleString()} ${pkg.unit}` : pkg.unit}
        </p>
      </div>

      <ul className="space-y-1.5 mb-4 flex-1">
        {pkg.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-[12px] text-gray-600">
            <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
            {f}
          </li>
        ))}
      </ul>

      <button
        onClick={(e) => { e.stopPropagation(); onSelect(); }}
        className={`w-full py-2.5 rounded-xl text-[13px] font-bold transition-all ${
          selected ? "bg-[#127EE3] text-white shadow-sm" : "bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-100"
        }`}
      >
        {selected ? "เลือกแล้ว ✓" : "เลือก"}
      </button>
    </div>
  );
}

// ─── Branding single card ─────────────────────────────────────────────────────

function BrandingCard({ selected, onSelect }: { selected: boolean; onSelect: () => void }) {
  const pkg = BRANDING_PACKAGE;
  return (
    <div
      onClick={onSelect}
      className={`relative cursor-pointer rounded-xl border-2 p-6 transition-all hover:shadow-md ${
        selected ? "border-rose-400 bg-rose-50/30 shadow-md shadow-rose-500/10" : "border-gray-100 bg-white hover:border-rose-200"
      }`}
    >
      {pkg.tag && (
        <div className="absolute top-4 right-4 bg-rose-50 text-rose-600 text-[10px] font-bold px-2 py-0.5 rounded-full border border-rose-100">
          {pkg.tag}
        </div>
      )}
      <div className="flex items-start gap-5">
        <div className="w-12 h-12 bg-rose-50 rounded-xl flex items-center justify-center flex-shrink-0">
          <Award className="w-6 h-6 text-rose-500" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[15px] font-bold text-[#1A1A2E] mb-0.5">{pkg.name}</p>
          <p className="text-[12px] text-gray-400 mb-3">ราคาเดียว ครบทุก Feature — YOU SAY + HR SAY + Analytics</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
            {pkg.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-[12px] text-gray-600 list-none">
                <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                {f}
              </li>
            ))}
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          {pkg.originalPrice && (
            <p className="text-[12px] text-gray-300 line-through">฿{pkg.originalPrice.toLocaleString()}</p>
          )}
          <p className="text-[26px] font-bold text-[#1A1A2E] leading-none">฿{pkg.price.toLocaleString()}</p>
          <p className="text-[11.5px] text-gray-400 mt-0.5">{pkg.unit}</p>
          <button
            onClick={(e) => { e.stopPropagation(); onSelect(); }}
            className={`mt-3 px-6 py-2.5 rounded-xl text-[13px] font-bold transition-all ${
              selected ? "bg-rose-500 text-white shadow-sm" : "bg-rose-500 text-white hover:bg-rose-600 shadow-sm shadow-rose-500/20"
            }`}
          >
            {selected ? "เลือกแล้ว ✓" : "เลือก Branding"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Contact sales banner ─────────────────────────────────────────────────────

function ContactSalesBanner() {
  return (
    <div className="bg-gradient-to-r from-[#1A1A2E] to-[#243058] rounded-xl p-5 flex items-center gap-5">
      <div className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
        <Phone className="w-5 h-5 text-white" />
      </div>
      <div className="flex-1">
        <p className="text-[14px] font-bold text-white">ต้องการมากกว่านี้?</p>
        <p className="text-[12.5px] text-white/60">สำหรับองค์กรขนาดใหญ่ หรือต้องการ customize แพ็กเกจ ติดต่อทีม Sales เพื่อ quote พิเศษ</p>
      </div>
      <button className="flex items-center gap-2 px-5 py-2.5 bg-white text-[#1A1A2E] text-[13px] font-bold rounded-xl hover:bg-gray-100 transition-colors flex-shrink-0">
        ติดต่อ Sales
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

// ─── Category divider ─────────────────────────────────────────────────────────

function CategoryLabel({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-2 text-[#1A1A2E]">
        {icon}
        <h2 className="text-[16px] font-bold">{label}</h2>
      </div>
      <div className="flex-1 h-px bg-gray-100" />
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function PricingPage({ onBack }: PricingPageProps) {
  const [selectedBundle, setSelectedBundle] = useState<string | null>(null);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showPayment, setShowPayment] = useState(false);

  const toggleItem = (id: string) => {
    setSelectedBundle(null);
    setSelectedItems((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const handleBundleSelect = (id: string | null) => {
    setSelectedBundle(id);
    setSelectedItems([]);
  };

  const allPackages = [...JOB_PACKAGES, ...TALENT_PACKAGES, BRANDING_PACKAGE];
  const selectedPkgs = allPackages.filter((p) => selectedItems.includes(p.id));
  const bundleTier = BUNDLE_TIERS.find((b) => b.id === selectedBundle);

  const total = selectedBundle
    ? (bundleTier?.price ?? 0)
    : selectedPkgs.reduce((s, p) => s + p.price, 0);

  const hasSelection = selectedBundle !== null || selectedItems.length > 0;

  // Build order items for PaymentModal
  const orderItems = selectedBundle
    ? [{
        name: bundleTier?.label ?? "Bundle",
        detail: bundleTier?.includes.map((i) => i.name + " " + i.detail).join(", ") ?? "",
        price: bundleTier?.price ?? 0,
      }]
    : selectedPkgs.map((p) => ({
        name: p.name,
        detail: p.slots ? `${p.slots.toLocaleString()} ${p.unit}` : p.unit,
        price: p.price,
      }));

  const orderSavings = selectedBundle ? bundleTier?.savings : undefined;

  return (
    <div className="min-h-screen bg-[#F0F2F5]">
      {/* Sticky header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="w-9 h-9 rounded-xl bg-[#F0F2F5] hover:bg-gray-200 flex items-center justify-center transition-colors">
              <ArrowLeft className="w-4 h-4 text-gray-600" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-[18px] font-bold text-[#1A1A2E]">ดูแพ็กเกจ</h1>
                <span className="flex items-center gap-1 px-2.5 py-0.5 bg-amber-50 border border-amber-200 rounded-full text-[11px] font-bold text-amber-600">
                  <Tag className="w-3 h-3" />
                  Early Bird ลด 15%
                </span>
              </div>
              <p className="text-[12px] text-gray-400">เลือกแพ็กเกจที่เหมาะกับการใช้งานของคุณ</p>
            </div>
          </div>
          {hasSelection && (
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-[12px] text-gray-400">รวมทั้งหมด</p>
                <p className="text-[20px] font-bold text-[#1A1A2E]">฿{total.toLocaleString()}</p>
              </div>
              <button
                onClick={() => setShowPayment(true)}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#127EE3] to-[#0DC2FF] text-white font-bold text-[14px] rounded-xl shadow-md shadow-[#127EE3]/25 hover:shadow-lg transition-all"
              >
                <Package className="w-4 h-4" />
                ชำระเงิน
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-6 space-y-8">

        {/* Early Bird Banner */}
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 p-5 text-white">
          <div className="absolute -top-4 -right-4 w-28 h-28 rounded-full bg-white/10 pointer-events-none" />
          <div className="absolute bottom-0 right-16 w-16 h-16 rounded-full bg-white/5 pointer-events-none" />
          <div className="relative flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <Timer className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-0.5">
                <p className="text-[16px] font-bold">Early Bird — ซื้อก่อน ประหยัดกว่า 15%</p>
              </div>
              <p className="text-[13px] text-white/80">
                ราคาพิเศษสำหรับลูกค้าที่ตัดสินใจก่อน <span className="font-bold text-white">30 เม.ย. 2569</span> — ส่วนลดนี้คำนวณรวมในราคาที่แสดงแล้ว
              </p>
            </div>
            <div className="flex-shrink-0 text-right">
              <p className="text-[11px] text-white/60 uppercase tracking-wide font-semibold">หมดเขต</p>
              <p className="text-[20px] font-black leading-tight">30 เม.ย.</p>
              <p className="text-[12px] text-white/80">2569</p>
            </div>
          </div>
        </div>

        {/* Usage stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { icon: <BarChart2 className="w-4 h-4 text-[#127EE3]" />, label: "ค้นหา Talent", value: "34 ครั้ง/เดือน", sub: "สูงกว่าเฉลี่ย" },
            { icon: <Briefcase className="w-4 h-4 text-[#0DC2FF]" />, label: "ตำแหน่งงาน", value: "8 ตำแหน่ง", sub: "กำลังเปิดรับ" },
            { icon: <Zap className="w-4 h-4 text-amber-500" />, label: "Credits คงเหลือ", value: "48 / 100", sub: "ใช้ไป 52%" },
          ].map(({ icon, label, value, sub }) => (
            <div key={label} className="bg-white rounded-xl border border-gray-100 px-5 py-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-[#F0F2F5] rounded-xl flex items-center justify-center flex-shrink-0">{icon}</div>
              <div>
                <p className="text-[11.5px] text-gray-400">{label}</p>
                <p className="text-[16px] font-bold text-[#1A1A2E] leading-tight">{value}</p>
                <p className="text-[10.5px] text-gray-400">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Active packages */}
        <ActivePackagesSection />

        {/* Divider */}
        <div className="flex items-center gap-3 text-[13px] text-gray-400">
          <div className="flex-1 h-px bg-gray-200" />
          <span>เพิ่มเติมหรืออัปเกรด</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Bundle tiers */}
        <BundleSection selectedBundle={selectedBundle} onSelect={handleBundleSelect} />

        {/* Divider */}
        <div className="flex items-center gap-3 text-[13px] text-gray-400">
          <div className="flex-1 h-px bg-gray-200" />
          <span>หรือซื้อแยกตามที่ต้องการ</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Job Credits */}
        <div className="space-y-4">
          <CategoryLabel label="Job Credits — ประกาศงาน" icon={<Briefcase className="w-5 h-5 text-[#127EE3]" />} />
          <div className="grid grid-cols-3 gap-4">
            {JOB_PACKAGES.map((pkg) => (
              <PackageCard3
                key={pkg.id}
                pkg={pkg}
                selected={selectedItems.includes(pkg.id)}
                onSelect={() => toggleItem(pkg.id)}
              />
            ))}
          </div>
        </div>

        {/* Talent Credits */}
        <div className="space-y-4">
          <CategoryLabel label="Talent Credits — ค้นหาคน" icon={<Search className="w-5 h-5 text-[#0DC2FF]" />} />
          <div className="grid grid-cols-3 gap-4">
            {TALENT_PACKAGES.map((pkg) => (
              <PackageCard3
                key={pkg.id}
                pkg={pkg}
                selected={selectedItems.includes(pkg.id)}
                onSelect={() => toggleItem(pkg.id)}
              />
            ))}
          </div>
        </div>

        {/* Branding */}
        <div className="space-y-4">
          <CategoryLabel label="Employer Branding — สร้างตัวตน" icon={<Star className="w-5 h-5 text-rose-500" />} />
          <BrandingCard
            selected={selectedItems.includes(BRANDING_PACKAGE.id)}
            onSelect={() => toggleItem(BRANDING_PACKAGE.id)}
          />
        </div>

        {/* Why section */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-[14px] font-bold text-[#1A1A2E] mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#127EE3]" /> ทำไมต้องอัปเกรดตอนนี้?
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: <Clock className="w-5 h-5 text-amber-500" />, title: "ตลาดแข่งขันสูง", desc: "ตำแหน่ง Senior ดีๆ มักได้คนภายใน 2 สัปดาห์ Credits ช่วยให้คุณ reach ก่อนคนอื่น" },
              { icon: <Users className="w-5 h-5 text-[#127EE3]" />, title: "Talent Pool ใหญ่ขึ้น", desc: "มี Talent ใหม่เข้าระบบทุกวัน Credits ช่วยให้คุณค้นหาและ contact ได้ไม่จำกัด" },
              { icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />, title: "ROI ที่วัดผลได้", desc: "ลูกค้าที่ใช้ Talent Search หาคนสำเร็จเร็วกว่าเฉลี่ย 40% เทียบกับไม่ใช้ credits" },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3">
                <div className="w-9 h-9 bg-[#F0F2F5] rounded-xl flex items-center justify-center flex-shrink-0">{icon}</div>
                <div>
                  <p className="text-[13px] font-bold text-[#1A1A2E] mb-1">{title}</p>
                  <p className="text-[12px] text-gray-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact sales */}
        <ContactSalesBanner />

        <div className="pb-8" />
      </div>

      {/* Payment modal */}
      {showPayment && (
        <PaymentModal
          items={orderItems}
          total={total}
          savings={orderSavings}
          onClose={() => setShowPayment(false)}
        />
      )}

      {/* Floating checkout bar */}
      {hasSelection && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-2xl shadow-[#1A1A2E]/10 px-6 py-4 z-20">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
            <div>
              <p className="text-[12.5px] text-gray-400">
                {selectedBundle ? BUNDLE_TIERS.find((b) => b.id === selectedBundle)?.label : `${selectedItems.length} แพ็กเกจที่เลือก`}
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-[24px] font-bold text-[#1A1A2E]">฿{total.toLocaleString()}</span>
                {bundleTier?.savings && (
                  <span className="text-[13px] text-emerald-600 font-semibold">ประหยัด ฿{bundleTier.savings.toLocaleString()}</span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => { setSelectedBundle(null); setSelectedItems([]); }}
                className="px-4 py-2.5 border border-gray-200 text-gray-600 text-[13px] font-semibold rounded-xl hover:border-gray-300 transition-colors"
              >
                ล้างการเลือก
              </button>
              <button
                onClick={() => setShowPayment(true)}
                className="flex items-center gap-2 px-8 py-2.5 bg-gradient-to-r from-[#127EE3] to-[#0DC2FF] text-white font-bold text-[14px] rounded-xl shadow-lg shadow-[#127EE3]/30 hover:shadow-xl transition-all"
              >
                <Package className="w-4 h-4" />
                ดำเนินการชำระเงิน
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
