import { useState, useRef } from "react";
import {
  ArrowLeft, Sparkles, MapPin, DollarSign, Briefcase, ChevronDown, ChevronUp,
  Check, Loader2, FileText, Users, Clock, Building2, Zap, Eye, Send, X,
  Image, Plus, Trash2, RefreshCw, Star
} from "lucide-react";

interface CreateJobPageProps {
  onBack: () => void;
}

type Step = "form" | "ai-preview" | "review" | "done";

const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Freelance", "Internship"];
const EXPERIENCE_LEVELS = ["ไม่จำกัดประสบการณ์", "0–1 ปี", "1–3 ปี", "3–5 ปี", "5+ ปี", "10+ ปี"];
const LOCATIONS = ["กรุงเทพฯ", "เชียงใหม่", "ภูเก็ต", "ขอนแก่น", "Remote", "Hybrid (กรุงเทพฯ)"];

const ALL_BENEFITS = [
  "ประกันสุขภาพกลุ่ม",
  "ประกันชีวิต",
  "วันลาพักร้อน 15 วัน/ปี",
  "โบนัสประจำปี",
  "งบพัฒนาทักษะ 10,000 บาท/ปี",
  "MacBook / อุปกรณ์ครบ",
  "Flexible working hours",
  "Work from home",
  "กองทุนสำรองเลี้ยงชีพ",
  "ค่าทำงานล่วงเวลา",
  "ค่าอาหารกลางวัน",
  "ที่จอดรถ",
  "ตรวจสุขภาพประจำปี",
  "เบี้ยเลี้ยงเดินทาง",
  "Five-day work week",
];

const DEFAULT_SELECTED_BENEFITS = [
  "ประกันสุขภาพกลุ่ม",
  "ประกันชีวิต",
  "วันลาพักร้อน 15 วัน/ปี",
  "โบนัสประจำปี",
  "งบพัฒนาทักษะ 10,000 บาท/ปี",
  "MacBook / อุปกรณ์ครบ",
  "Flexible working hours",
];

function generateHighlights(title: string): string[] {
  return [
    `ทำงานในทีมที่มีความเชี่ยวชาญด้าน ${title || "ตำแหน่งนี้"} ระดับแถวหน้าของประเทศ`,
    "Flexible hours + Work from home — ยืดหยุ่นเต็มที่ เน้นผลงานมากกว่าชั่วโมง",
    "เติบโตเร็ว มีงบ upskill ทุกปี พร้อม career path ที่ชัดเจน",
  ];
}

function StepIndicator({ step }: { step: Step }) {
  const steps: { key: Step; label: string }[] = [
    { key: "form", label: "ข้อมูลพื้นฐาน" },
    { key: "ai-preview", label: "AI ช่วยเขียน" },
    { key: "review", label: "ตรวจสอบ" },
    { key: "done", label: "เสร็จสิ้น" },
  ];
  const currentIndex = steps.findIndex((s) => s.key === step);
  return (
    <div className="flex items-center gap-0">
      {steps.map((s, i) => {
        const isCompleted = i < currentIndex;
        const isActive = i === currentIndex;
        return (
          <div key={s.key} className="flex items-center">
            <div className="flex items-center gap-2">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold transition-all ${
                  isCompleted
                    ? "bg-emerald-500 text-white"
                    : isActive
                    ? "bg-[#127EE3] text-white shadow-md shadow-[#127EE3]/30"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {isCompleted ? <Check className="w-3.5 h-3.5" /> : i + 1}
              </div>
              <span
                className={`text-[13px] font-medium whitespace-nowrap ${
                  isActive ? "text-[#1A1A2E]" : isCompleted ? "text-emerald-600" : "text-gray-400"
                }`}
              >
                {s.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`w-10 h-px mx-3 ${i < currentIndex ? "bg-emerald-400" : "bg-gray-200"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function SelectField({
  label, value, options, onChange, icon,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  icon?: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-[13px] font-semibold text-[#1A1A2E] mb-1.5">{label}</label>
      <div className="relative">
        {icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">{icon}</div>
        )}
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full appearance-none bg-[#F8F9FB] border border-gray-200 rounded-xl py-2.5 pr-10 text-[14px] text-[#1A1A2E] focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all ${icon ? "pl-10" : "pl-4"}`}
        >
          <option value="">เลือก...</option>
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );
}

const SAMPLE_GENERATED = {
  title: "",
  summary: "",
  responsibilities: [] as string[],
  qualifications: [] as string[],
};

function generateJobContent(title: string, rawNotes: string) {
  return {
    title,
    summary: `เรากำลังมองหา <strong>${title || "ผู้สมัคร"}</strong> ที่มีความสามารถและความหลงใหลในการทำงาน เพื่อร่วมทีมที่มีพลังงานสูงและวัฒนธรรมที่เน้นการเติบโต คุณจะได้มีบทบาทสำคัญในการขับเคลื่อนผลิตภัณฑ์และบริการของเราสู่ระดับถัดไป`,
    responsibilities: [
      `วางแผนและดำเนินงานในบทบาท ${title || "ตำแหน่งนี้"} อย่างมีประสิทธิภาพ`,
      "ทำงานร่วมกับทีม cross-functional เพื่อผลักดัน project ให้สำเร็จตามเป้าหมาย",
      "วิเคราะห์ข้อมูลและนำเสนอผลลัพธ์ต่อผู้บริหารอย่างสม่ำเสมอ",
      "พัฒนา process และ workflow ให้ทีมทำงานได้คล่องตัวยิ่งขึ้น",
      "ติดตามแนวโน้มของอุตสาหกรรมและนำ best practice มาปรับใช้",
    ],
    qualifications: [
      `มีประสบการณ์ที่เกี่ยวข้องกับ ${title || "ตำแหน่งนี้"}`,
      "มีทักษะการสื่อสารและการนำเสนอที่ดี",
      "สามารถทำงานเป็นทีมและบริหารจัดการเวลาได้ดี",
      "มีความคิดเชิงวิเคราะห์และแก้ปัญหาเฉพาะหน้าได้",
      rawNotes ? `มีทักษะ/ประสบการณ์ด้าน: ${rawNotes.slice(0, 60)}...` : "สามารถปรับตัวและเรียนรู้สิ่งใหม่ได้รวดเร็ว",
    ],
  };
}

interface PhotoSlot {
  id: string;
  url: string | null;
}

function PhotoGallery({
  photos,
  onChange,
}: {
  photos: PhotoSlot[];
  onChange: (photos: PhotoSlot[]) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeSlot, setActiveSlot] = useState<string | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !activeSlot) return;
    const url = URL.createObjectURL(file);
    onChange(photos.map((p) => (p.id === activeSlot ? { ...p, url } : p)));
    setActiveSlot(null);
    e.target.value = "";
  };

  const removePhoto = (id: string) => {
    onChange(photos.map((p) => (p.id === id ? { ...p, url: null } : p)));
  };

  const openPicker = (id: string) => {
    setActiveSlot(id);
    fileInputRef.current?.click();
  };

  return (
    <div>
      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileSelect} />
      <div className="grid grid-cols-5 gap-2">
        {photos.map((photo, i) => (
          <div key={photo.id} className="relative group">
            {photo.url ? (
              <div className="relative aspect-square rounded-xl overflow-hidden border border-gray-200">
                <img src={photo.url} alt="" className="w-full h-full object-cover" />
                {i === 0 && (
                  <div className="absolute top-1.5 left-1.5 bg-[#127EE3] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                    <Star className="w-2.5 h-2.5 fill-white" />
                    หลัก
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                  <button
                    onClick={() => openPicker(photo.id)}
                    className="w-7 h-7 bg-white/90 rounded-lg flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <Image className="w-3.5 h-3.5 text-[#1A1A2E]" />
                  </button>
                  <button
                    onClick={() => removePhoto(photo.id)}
                    className="w-7 h-7 bg-white/90 rounded-lg flex items-center justify-center hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-500" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => openPicker(photo.id)}
                className="w-full aspect-square rounded-xl border-2 border-dashed border-gray-200 hover:border-[#0DC2FF] hover:bg-[#0DC2FF]/3 transition-all flex flex-col items-center justify-center gap-1 text-gray-300 hover:text-[#0DC2FF]"
              >
                <Plus className="w-4 h-4" />
                {i === 0 && <span className="text-[9px] font-semibold">หลัก</span>}
              </button>
            )}
          </div>
        ))}
      </div>
      <p className="text-[11px] text-gray-400 mt-2">
        รูปแรกจะเป็น cover หลัก · รองรับ JPG, PNG · แนะนำ 16:9 หรือ 1:1
      </p>
    </div>
  );
}

function BulletHighlights({
  bullets,
  onChange,
  onRegenerate,
}: {
  bullets: string[];
  onChange: (bullets: string[]) => void;
  onRegenerate: () => void;
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#0DC2FF]" />
          <span className="text-[12px] font-bold text-[#127EE3]">AI แนะนำ — แก้ไขได้</span>
        </div>
        <button
          onClick={onRegenerate}
          className="flex items-center gap-1 text-[11px] text-gray-400 hover:text-[#127EE3] transition-colors"
        >
          <RefreshCw className="w-3 h-3" />
          สร้างใหม่
        </button>
      </div>
      {bullets.map((b, i) => (
        <div key={i} className="flex items-start gap-2.5">
          <div className="w-5 h-5 rounded-full bg-[#127EE3] text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-1.5">
            {i + 1}
          </div>
          <input
            type="text"
            value={b}
            onChange={(e) => onChange(bullets.map((x, idx) => (idx === i ? e.target.value : x)))}
            className="flex-1 bg-[#F8F9FB] border border-gray-200 rounded-lg px-3 py-2 text-[13px] text-[#1A1A2E] focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all"
          />
        </div>
      ))}
    </div>
  );
}

function BenefitsSelector({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (s: string[]) => void;
}) {
  const [customInput, setCustomInput] = useState("");

  const toggle = (b: string) => {
    onChange(selected.includes(b) ? selected.filter((x) => x !== b) : [...selected, b]);
  };

  const addCustom = () => {
    const val = customInput.trim();
    if (!val || selected.includes(val)) return;
    onChange([...selected, val]);
    setCustomInput("");
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-3">
        {ALL_BENEFITS.map((b) => {
          const active = selected.includes(b);
          return (
            <button
              key={b}
              onClick={() => toggle(b)}
              className={`text-[12px] font-medium px-3 py-1.5 rounded-full border transition-all ${
                active
                  ? "bg-emerald-500 border-emerald-500 text-white"
                  : "bg-white border-gray-200 text-gray-500 hover:border-emerald-300 hover:text-emerald-600"
              }`}
            >
              {active && <Check className="w-2.5 h-2.5 inline mr-1" />}
              {b}
            </button>
          );
        })}
        {selected
          .filter((s) => !ALL_BENEFITS.includes(s))
          .map((b) => (
            <button
              key={b}
              onClick={() => toggle(b)}
              className="text-[12px] font-medium px-3 py-1.5 rounded-full border bg-emerald-500 border-emerald-500 text-white transition-all"
            >
              <Check className="w-2.5 h-2.5 inline mr-1" />
              {b}
            </button>
          ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addCustom()}
          placeholder="เพิ่มสวัสดิการอื่นๆ..."
          className="flex-1 bg-[#F8F9FB] border border-gray-200 rounded-lg px-3 py-2 text-[13px] text-[#1A1A2E] placeholder:text-gray-400 focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all"
        />
        <button
          onClick={addCustom}
          className="w-8 h-8 mt-0.5 bg-[#127EE3] hover:bg-[#0e6bc7] text-white rounded-lg flex items-center justify-center transition-colors flex-shrink-0"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default function CreateJobPage({ onBack }: CreateJobPageProps) {
  const [step, setStep] = useState<Step>("form");

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [expLevel, setExpLevel] = useState("");
  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");
  const [rawNotes, setRawNotes] = useState("");

  const [aiLoading, setAiLoading] = useState(false);
  const [generated, setGenerated] = useState(SAMPLE_GENERATED);
  const [editedSummary, setEditedSummary] = useState("");
  const [editedResponsibilities, setEditedResponsibilities] = useState<string[]>([]);
  const [editedQualifications, setEditedQualifications] = useState<string[]>([]);

  const [photos, setPhotos] = useState<PhotoSlot[]>([
    { id: "p1", url: null },
    { id: "p2", url: null },
    { id: "p3", url: null },
    { id: "p4", url: null },
    { id: "p5", url: null },
  ]);

  const [selectedBenefits, setSelectedBenefits] = useState<string[]>(DEFAULT_SELECTED_BENEFITS);
  const [highlights, setHighlights] = useState<string[]>([]);

  const [showBrandingTip, setShowBrandingTip] = useState(true);

  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    summary: true,
    responsibilities: true,
    qualifications: true,
    benefits: true,
  });

  const toggleSection = (key: string) =>
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const canProceed = title.trim().length > 0 && location && jobType;

  const handleGenerateAI = () => {
    setAiLoading(true);
    setTimeout(() => {
      const result = generateJobContent(title, rawNotes);
      setGenerated(result);
      setEditedSummary(result.summary);
      setEditedResponsibilities([...result.responsibilities]);
      setEditedQualifications([...result.qualifications]);
      setHighlights(generateHighlights(title));
      setAiLoading(false);
      setStep("ai-preview");
    }, 1800);
  };

  const handleResponsibilityChange = (i: number, val: string) => {
    setEditedResponsibilities((prev) => prev.map((r, idx) => (idx === i ? val : r)));
  };
  const handleQualificationChange = (i: number, val: string) => {
    setEditedQualifications((prev) => prev.map((q, idx) => (idx === i ? val : q)));
  };

  if (step === "done") {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-[#F0F2F5] px-6">
        <div className="bg-white rounded-3xl shadow-xl p-12 max-w-lg w-full text-center">
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-emerald-500" />
          </div>
          <h2 className="text-[24px] font-bold text-[#1A1A2E] mb-2">ประกาศงานสำเร็จ!</h2>
          <p className="text-[15px] text-gray-500 mb-2">
            <strong className="text-[#1A1A2E]">{title}</strong> ถูกเผยแพร่เรียบร้อยแล้ว
          </p>
          <p className="text-[13px] text-gray-400 mb-6">
            AI กำลังสแกนหาผู้สมัคร Top Picks ที่เหมาะสมให้คุณ โดยจะแสดงผลภายใน 24 ชั่วโมง
          </p>

          {showBrandingTip && (
            <div className="relative bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4 text-left mb-5">
              <button
                onClick={() => setShowBrandingTip(false)}
                className="absolute top-3 right-3 w-5 h-5 rounded-full bg-amber-100 hover:bg-amber-200 flex items-center justify-center transition-colors"
              >
                <X className="w-3 h-3 text-amber-600" />
              </button>
              <div className="flex items-start gap-2.5 pr-5">
                <div className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                </div>
                <div>
                  <p className="text-[12px] font-bold text-amber-800 mb-1">
                    ขั้นตอนถัดไป — เพิ่ม Branding ให้ประกาศนี้
                  </p>
                  <p className="text-[11.5px] text-amber-700 leading-relaxed mb-3">
                    ตอนนี้ยังไม่มี <strong>YOU SAY / HR SAY</strong> และ <strong>Dream Company</strong> ซึ่งช่วยให้ผู้สมัคร Top Picks เลือกคุณก่อนคู่แข่ง — เพิ่มได้เลยตอนนี้
                  </p>
                  <button className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-white text-[12px] font-bold rounded-lg transition-all flex items-center justify-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    สร้าง Branding ให้ประกาศนี้
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-3">
            <button
              onClick={onBack}
              className="w-full py-3 bg-[#1A1A2E] hover:bg-[#0d1520] text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#0DC2FF]" />
              กลับหน้าหลัก
            </button>
            <button
              onClick={onBack}
              className="w-full py-3 border border-gray-200 text-gray-600 font-semibold rounded-xl hover:border-[#127EE3] hover:text-[#127EE3] transition-all"
            >
              ดู Top Picks สำหรับตำแหน่งนี้
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F0F2F5]">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-[#127EE3] hover:text-[#127EE3] transition-all text-gray-500"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <p className="text-[12px] font-bold text-[#0DC2FF] uppercase tracking-widest mb-0.5">
              Super Recruit
            </p>
            <h1 className="text-[22px] font-bold text-[#1A1A2E] leading-tight">
              สร้างประกาศงานใหม่
            </h1>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 px-8 py-5 mb-6">
          <StepIndicator step={step} />
        </div>

        {step === "form" && (
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 space-y-6">
              <div className="bg-white rounded-xl border border-gray-100 p-7">
                <h2 className="text-[16px] font-bold text-[#1A1A2E] mb-5 flex items-center gap-2">
                  <Briefcase className="w-4.5 h-4.5 text-[#0DC2FF]" />
                  ข้อมูลพื้นฐาน
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-[#1A1A2E] mb-1.5">
                      ชื่อตำแหน่งงาน <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="เช่น Senior Product Designer, Marketing Manager"
                      className="w-full bg-[#F8F9FB] border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-[#1A1A2E] placeholder:text-gray-400 focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <SelectField label="สถานที่ทำงาน *" value={location} options={LOCATIONS} onChange={setLocation} icon={<MapPin className="w-4 h-4" />} />
                    <SelectField label="ประเภทงาน *" value={jobType} options={JOB_TYPES} onChange={setJobType} icon={<Briefcase className="w-4 h-4" />} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <SelectField label="ระดับประสบการณ์" value={expLevel} options={EXPERIENCE_LEVELS} onChange={setExpLevel} icon={<Clock className="w-4 h-4" />} />
                    <div>
                      <label className="block text-[13px] font-semibold text-[#1A1A2E] mb-1.5">เงินเดือน (บาท/เดือน)</label>
                      <div className="flex items-center gap-2">
                        <div className="relative flex-1">
                          <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input type="number" value={salaryMin} onChange={(e) => setSalaryMin(e.target.value)} placeholder="ต่ำสุด" className="w-full bg-[#F8F9FB] border border-gray-200 rounded-xl pl-9 pr-3 py-2.5 text-[14px] text-[#1A1A2E] placeholder:text-gray-400 focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all" />
                        </div>
                        <span className="text-gray-400 text-[13px]">–</span>
                        <div className="relative flex-1">
                          <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input type="number" value={salaryMax} onChange={(e) => setSalaryMax(e.target.value)} placeholder="สูงสุด" className="w-full bg-[#F8F9FB] border border-gray-200 rounded-xl pl-9 pr-3 py-2.5 text-[14px] text-[#1A1A2E] placeholder:text-gray-400 focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-100 p-7">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-8 h-8 bg-[#0DC2FF]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-[#0DC2FF]" />
                  </div>
                  <div>
                    <h2 className="text-[15px] font-bold text-[#1A1A2E]">ข้อมูลสำหรับ AI</h2>
                    <p className="text-[12px] text-gray-400 mt-0.5">Paste JD เดิม, bullet points, หรือโน้ตส่วนตัว — AI จะช่วย revise ให้สวยงาม</p>
                  </div>
                </div>
                <textarea
                  value={rawNotes}
                  onChange={(e) => setRawNotes(e.target.value)}
                  placeholder={`ตัวอย่าง:\n- ต้องการคนที่มีทักษะ Figma และ Prototyping\n- ประสบการณ์ด้าน mobile app design อย่างน้อย 3 ปี\n- ทำงานร่วมกับ dev team ได้ดี\n\nหรือ paste JD เดิมทั้งหมดได้เลย`}
                  className="w-full h-44 bg-[#F8F9FB] border border-gray-200 rounded-xl px-4 py-3.5 text-[14px] text-[#1A1A2E] placeholder:text-gray-400 focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all resize-none leading-relaxed"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="text-[13px] font-bold text-[#1A1A2E] mb-3 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-gray-400" />
                  บริษัท
                </h3>
                <div className="flex items-center gap-3 p-3 bg-[#F8F9FB] rounded-xl">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0DC2FF] to-[#127EE3] flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[11px] font-black">TV</span>
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-[#1A1A2E]">TechVibe Solutions</p>
                    <p className="text-[12px] text-gray-400">Technology · กรุงเทพฯ</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#0DC2FF]/5 to-[#127EE3]/10 rounded-xl border border-[#0DC2FF]/20 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-4 h-4 text-[#0DC2FF]" />
                  <span className="text-[13px] font-bold text-[#127EE3]">AI ช่วยคุณได้อะไร</span>
                </div>
                <ul className="space-y-2.5">
                  {[
                    "เขียน Job Description อย่างมืออาชีพ",
                    "ปรับโทนให้ดึงดูดผู้สมัคร",
                    "สร้าง Responsibilities & Qualifications",
                    "แนะนำ 3 highlights สำหรับ Job List",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-[12.5px] text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0DC2FF] flex-shrink-0 mt-[5px]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <p className="text-[12px] text-gray-400 mb-2">Credit คงเหลือ</p>
                <p className="text-[22px] font-black text-[#1A1A2E]">
                  48 <span className="text-[14px] font-normal text-gray-400">/ 100</span>
                </p>
                <div className="w-full h-1.5 bg-gray-100 rounded-full mt-2">
                  <div className="w-[48%] h-full bg-gradient-to-r from-[#0DC2FF] to-[#127EE3] rounded-full" />
                </div>
              </div>
            </div>
          </div>
        )}

        {step === "ai-preview" && (
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 space-y-4">
              <div className="bg-white rounded-xl border border-[#0DC2FF]/20 overflow-hidden">
                <div className="bg-gradient-to-r from-[#0DC2FF]/8 to-[#127EE3]/8 px-6 py-4 border-b border-[#0DC2FF]/15 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4.5 h-4.5 text-[#0DC2FF]" />
                    <span className="text-[14px] font-bold text-[#127EE3]">AI ร่างให้แล้ว — แก้ไขได้เลย</span>
                  </div>
                  <span className="text-[11px] text-[#0DC2FF] bg-[#0DC2FF]/10 px-2.5 py-1 rounded-full font-semibold">Editable</span>
                </div>

                <div className="divide-y divide-gray-50">
                  <div>
                    <button onClick={() => toggleSection("summary")} className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50/60 transition-colors">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <span className="text-[14px] font-bold text-[#1A1A2E]">Job Summary</span>
                      </div>
                      {expandedSections.summary ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                    </button>
                    {expandedSections.summary && (
                      <div className="px-6 pb-5">
                        <textarea value={editedSummary} onChange={(e) => setEditedSummary(e.target.value)} className="w-full h-28 bg-[#F8F9FB] border border-gray-200 rounded-xl px-4 py-3 text-[14px] text-[#1A1A2E] focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all resize-none leading-relaxed" />
                      </div>
                    )}
                  </div>

                  <div>
                    <button onClick={() => toggleSection("responsibilities")} className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50/60 transition-colors">
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-gray-400" />
                        <span className="text-[14px] font-bold text-[#1A1A2E]">Responsibilities</span>
                      </div>
                      {expandedSections.responsibilities ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                    </button>
                    {expandedSections.responsibilities && (
                      <div className="px-6 pb-5 space-y-2">
                        {editedResponsibilities.map((r, i) => (
                          <div key={i} className="flex gap-2.5 items-start">
                            <span className="w-5 h-5 rounded-full bg-[#0DC2FF]/10 text-[#0DC2FF] text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-1.5">{i + 1}</span>
                            <input type="text" value={r} onChange={(e) => handleResponsibilityChange(i, e.target.value)} className="flex-1 bg-[#F8F9FB] border border-gray-200 rounded-lg px-3 py-2 text-[13.5px] text-[#1A1A2E] focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <button onClick={() => toggleSection("qualifications")} className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50/60 transition-colors">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span className="text-[14px] font-bold text-[#1A1A2E]">Qualifications</span>
                      </div>
                      {expandedSections.qualifications ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                    </button>
                    {expandedSections.qualifications && (
                      <div className="px-6 pb-5 space-y-2">
                        {editedQualifications.map((q, i) => (
                          <div key={i} className="flex gap-2.5 items-start">
                            <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-1.5">{i + 1}</span>
                            <input type="text" value={q} onChange={(e) => handleQualificationChange(i, e.target.value)} className="flex-1 bg-[#F8F9FB] border border-gray-200 rounded-lg px-3 py-2 text-[13.5px] text-[#1A1A2E] focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="text-[13px] font-bold text-[#1A1A2E] mb-3">สรุปตำแหน่ง</h3>
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5 text-[13px]">
                    <Briefcase className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    <span className="font-semibold text-[#1A1A2E]">{title || "—"}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[13px] text-gray-500">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    {location || "—"}
                  </div>
                  {(salaryMin || salaryMax) && (
                    <div className="flex items-center gap-2.5 text-[13px] text-gray-500">
                      <DollarSign className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                      {salaryMin && salaryMax
                        ? `${Number(salaryMin).toLocaleString()} – ${Number(salaryMax).toLocaleString()} บาท`
                        : salaryMin
                        ? `${Number(salaryMin).toLocaleString()}+ บาท`
                        : `ถึง ${Number(salaryMax).toLocaleString()} บาท`}
                    </div>
                  )}
                  <div className="flex items-center gap-2.5 text-[13px] text-gray-500">
                    <Clock className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    {jobType || "—"} {expLevel && `· ${expLevel}`}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setStep("review")}
                className="w-full py-3.5 bg-[#127EE3] hover:bg-[#0e6bc7] text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-md shadow-[#127EE3]/20"
              >
                <Eye className="w-4 h-4" />
                ตรวจสอบก่อนเผยแพร่
              </button>

              <button
                onClick={() => {
                  const result = generateJobContent(title, rawNotes);
                  setGenerated(result);
                  setEditedSummary(result.summary);
                  setEditedResponsibilities([...result.responsibilities]);
                  setEditedQualifications([...result.qualifications]);
                  setHighlights(generateHighlights(title));
                }}
                className="w-full py-3 border border-[#0DC2FF]/40 text-[#127EE3] font-semibold rounded-xl hover:bg-[#0DC2FF]/5 transition-all flex items-center justify-center gap-2 text-[14px]"
              >
                <Sparkles className="w-4 h-4" />
                Re-generate ใหม่
              </button>

              <button onClick={() => setStep("form")} className="w-full py-2.5 text-gray-400 hover:text-gray-600 text-[13px] font-medium transition-colors">
                แก้ไขข้อมูลพื้นฐาน
              </button>
            </div>
          </div>
        )}

        {step === "review" && (
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 space-y-4">
              <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                <div className="px-8 pt-7 pb-6 border-b border-gray-50">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0DC2FF] to-[#127EE3] flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-[13px] font-black">TV</span>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-[22px] font-bold text-[#1A1A2E]">{title}</h2>
                      <p className="text-[15px] font-semibold text-[#127EE3] mt-0.5">TechVibe Solutions</p>
                      <div className="flex items-center gap-4 mt-2 flex-wrap">
                        <span className="flex items-center gap-1.5 text-[13px] text-gray-500">
                          <MapPin className="w-3.5 h-3.5" />{location}
                        </span>
                        <span className="flex items-center gap-1.5 text-[13px] text-gray-500">
                          <Briefcase className="w-3.5 h-3.5" />{jobType}{expLevel && ` · ${expLevel}`}
                        </span>
                        {(salaryMin || salaryMax) && (
                          <span className="flex items-center gap-1.5 text-[13px] font-semibold text-emerald-600">
                            <DollarSign className="w-3.5 h-3.5" />
                            {salaryMin && salaryMax
                              ? `${Number(salaryMin).toLocaleString()} – ${Number(salaryMax).toLocaleString()} บาท/เดือน`
                              : salaryMin
                              ? `${Number(salaryMin).toLocaleString()}+ บาท/เดือน`
                              : `ถึง ${Number(salaryMax).toLocaleString()} บาท/เดือน`}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-8 py-6 space-y-7">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Image className="w-4 h-4 text-gray-400" />
                      <h3 className="text-[15px] font-bold text-[#1A1A2E]">รูปภาพประกาศงาน</h3>
                      <span className="text-[11px] text-gray-400 ml-1">(template จากบริษัท — แก้ไขได้)</span>
                    </div>
                    <PhotoGallery photos={photos} onChange={setPhotos} />
                  </div>

                  <div className="border-t border-gray-50 pt-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Star className="w-4 h-4 text-[#127EE3]" />
                      <h3 className="text-[15px] font-bold text-[#1A1A2E]">3 จุดเด่นสำหรับ Job List</h3>
                      <span className="ml-1 text-[10px] bg-[#0DC2FF]/10 text-[#127EE3] font-semibold px-2 py-0.5 rounded-full">Jobtopgun</span>
                    </div>
                    <p className="text-[12px] text-gray-400 mb-3">ข้อความนี้จะแสดงใน Job Card บน Jobtopgun เพื่อดึงดูดผู้สมัครก่อนคลิกเข้ามา</p>
                    <BulletHighlights
                      bullets={highlights}
                      onChange={setHighlights}
                      onRegenerate={() => setHighlights(generateHighlights(title))}
                    />
                  </div>

                  <div className="border-t border-gray-50 pt-6">
                    <h3 className="text-[15px] font-bold text-[#1A1A2E] mb-3">เกี่ยวกับตำแหน่ง</h3>
                    <p className="text-[14px] text-gray-600 leading-[1.8]" dangerouslySetInnerHTML={{ __html: editedSummary }} />
                  </div>

                  <div>
                    <h3 className="text-[15px] font-bold text-[#1A1A2E] mb-3">หน้าที่รับผิดชอบ</h3>
                    <ul className="space-y-2">
                      {editedResponsibilities.map((r, i) => (
                        <li key={i} className="flex gap-3 text-[14px] text-gray-600">
                          <span className="w-5 h-5 rounded-full bg-[#0DC2FF]/10 text-[#0DC2FF] text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-[15px] font-bold text-[#1A1A2E] mb-3">คุณสมบัติที่ต้องการ</h3>
                    <ul className="space-y-2">
                      {editedQualifications.map((q, i) => (
                        <li key={i} className="flex gap-3 text-[14px] text-gray-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0 mt-[8px]" />
                          {q}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-gray-50 pt-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Zap className="w-4 h-4 text-emerald-500" />
                      <h3 className="text-[15px] font-bold text-[#1A1A2E]">สวัสดิการและสิทธิประโยชน์</h3>
                      <span className="text-[11px] text-gray-400 ml-1">(เลือก / แก้ไขได้)</span>
                    </div>
                    <BenefitsSelector selected={selectedBenefits} onChange={setSelectedBenefits} />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="text-[13px] font-bold text-[#1A1A2E] mb-4">ตรวจสอบก่อนเผยแพร่</h3>
                <div className="space-y-2.5">
                  {[
                    { label: "ชื่อตำแหน่ง", ok: !!title },
                    { label: "สถานที่", ok: !!location },
                    { label: "ประเภทงาน", ok: !!jobType },
                    { label: "Job Summary", ok: editedSummary.length > 20 },
                    { label: "Responsibilities", ok: editedResponsibilities.length > 0 },
                    { label: "Qualifications", ok: editedQualifications.length > 0 },
                    { label: "3 จุดเด่น (Highlights)", ok: highlights.filter(h => h.trim()).length === 3 },
                    { label: "สวัสดิการ", ok: selectedBenefits.length > 0 },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <div className={`w-4.5 h-4.5 rounded-full flex items-center justify-center flex-shrink-0 ${item.ok ? "bg-emerald-100" : "bg-red-50"}`}>
                        <Check className={`w-2.5 h-2.5 ${item.ok ? "text-emerald-600" : "text-red-300"}`} />
                      </div>
                      <span className={`text-[13px] font-medium ${item.ok ? "text-[#1A1A2E]" : "text-gray-400"}`}>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="text-[12px] font-bold text-gray-400 mb-2.5 uppercase tracking-wide">ตัวอย่าง Job Card</h3>
                <div className="border border-gray-100 rounded-xl p-3 bg-[#F8F9FB]">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#0DC2FF] to-[#127EE3] flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-[9px] font-black">TV</span>
                    </div>
                    <div>
                      <p className="text-[12px] font-bold text-[#1A1A2E] leading-tight">{title || "ชื่อตำแหน่ง"}</p>
                      <p className="text-[10px] text-gray-400">TechVibe Solutions</p>
                    </div>
                  </div>
                  <div className="space-y-1">
                    {highlights.slice(0, 3).map((h, i) => (
                      <div key={i} className="flex items-start gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-[#127EE3] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-white text-[7px] font-bold">{i + 1}</span>
                        </div>
                        <p className="text-[10px] text-gray-500 leading-tight">{h || "—"}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setStep("done")}
                className="w-full py-3.5 bg-[#1A1A2E] hover:bg-[#0d1520] text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#1A1A2E]/20"
              >
                <Send className="w-4 h-4" />
                เผยแพร่ประกาศงาน
              </button>

              <button
                onClick={() => setStep("ai-preview")}
                className="w-full py-2.5 border border-gray-200 text-gray-500 font-semibold rounded-xl hover:border-[#127EE3] hover:text-[#127EE3] transition-all text-[14px]"
              >
                กลับแก้ไข
              </button>
            </div>
          </div>
        )}

        {step === "form" && (
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleGenerateAI}
              disabled={!canProceed || aiLoading}
              className="flex items-center gap-2.5 px-8 py-3.5 bg-[#127EE3] hover:bg-[#0e6bc7] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all shadow-md shadow-[#127EE3]/25 text-[15px]"
            >
              {aiLoading ? (
                <>
                  <Loader2 className="w-4.5 h-4.5 animate-spin" />
                  AI กำลังร่าง JD...
                </>
              ) : (
                <>
                  <Sparkles className="w-4.5 h-4.5" />
                  ให้ AI ช่วยเขียน JD
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
