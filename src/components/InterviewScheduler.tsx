import { useState, useRef, useEffect } from "react";
import { Calendar, Clock, ChevronLeft, ChevronRight, CheckCircle2, X, ExternalLink, Zap, Mail, ChevronDown, ChevronUp } from "lucide-react";

interface ScheduledInterview {
  candidateName: string;
  candidateTitle: string;
  time: string;
  duration: number;
  type: "phone" | "video" | "onsite";
}

const MOCK_SCHEDULED: Record<string, ScheduledInterview[]> = {};

function seedMockData() {
  const today = new Date();
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  const addDay = (n: number) => { const d = new Date(today); d.setDate(d.getDate() + n); return d; };

  MOCK_SCHEDULED[fmt(addDay(1))] = [
    { candidateName: "สมชาย วงศ์ประเสริฐ", candidateTitle: "Senior Frontend Dev", time: "10:00", duration: 60, type: "video" },
    { candidateName: "วิภาวี ทองดี", candidateTitle: "UX Designer", time: "14:00", duration: 45, type: "phone" },
  ];
  MOCK_SCHEDULED[fmt(addDay(2))] = [
    { candidateName: "ธนากร ศรีสมบูรณ์", candidateTitle: "Product Manager", time: "09:30", duration: 60, type: "video" },
  ];
  MOCK_SCHEDULED[fmt(addDay(4))] = [
    { candidateName: "ปิยะนุช แก้วมณี", candidateTitle: "Data Analyst", time: "11:00", duration: 45, type: "onsite" },
    { candidateName: "กิตติ รัตนชัย", candidateTitle: "Backend Engineer", time: "15:30", duration: 60, type: "video" },
    { candidateName: "ณัฐพล สิทธิชัย", candidateTitle: "DevOps Engineer", time: "17:00", duration: 30, type: "phone" },
  ];
  MOCK_SCHEDULED[fmt(addDay(7))] = [
    { candidateName: "มณีรัตน์ สุขใจ", candidateTitle: "Marketing Manager", time: "13:00", duration: 60, type: "onsite" },
  ];
}
seedMockData();

const THAI_MONTHS = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
const THAI_MONTHS_FULL = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];
const THAI_DOW_FULL = ["อาทิตย์", "จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์"];
const THAI_DOW = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];

const TIME_SLOTS = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00",
];
const DURATION_OPTIONS = [30, 45, 60, 90, 120];
const INTERVIEW_TYPES: { key: "phone" | "video" | "onsite"; label: string; icon: string }[] = [
  { key: "phone", label: "โทรศัพท์", icon: "📞" },
  { key: "video", label: "Video Call", icon: "🎥" },
  { key: "onsite", label: "Onsite", icon: "🏢" },
];

function typeLabel(t: ScheduledInterview["type"]) {
  return { phone: "โทรศัพท์", video: "Video Call", onsite: "Onsite" }[t];
}
function toThaiDate(d: Date) {
  return `${d.getDate()} ${THAI_MONTHS[d.getMonth()]} ${d.getFullYear() + 543}`;
}
function toThaiDateFull(d: Date) {
  return `วัน${THAI_DOW_FULL[d.getDay()]}ที่ ${d.getDate()} ${THAI_MONTHS_FULL[d.getMonth()]} ${d.getFullYear() + 543}`;
}
function toISODate(d: Date) {
  return d.toISOString().slice(0, 10);
}
function buildEmail(name: string, title: string, date: Date, time: string, dur: number, itype: string) {
  const [hh, mm] = time.split(":").map(Number);
  const total = hh * 60 + mm + dur;
  const endTime = `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
  const loc = itype === "video" ? "รูปแบบ: Video Call (ลิงก์จะส่งแยกอีกครั้ง)"
    : itype === "phone" ? "รูปแบบ: ทางโทรศัพท์ (ทีมจะโทรหาตามเบอร์ที่ให้ไว้)"
    : "รูปแบบ: Onsite (กรุณาติดต่อล่วงหน้าหากต้องการข้อมูลการเดินทาง)";
  return `เรียน คุณ${name},\n\nเราขอเรียนเชิญคุณเข้าสัมภาษณ์สำหรับตำแหน่ง ${title}\n\nรายละเอียดการนัดหมาย:\n- วันที่: ${toThaiDateFull(date)}\n- เวลา: ${time} – ${endTime} น. (${dur} นาที)\n- ${loc}\n\nกรุณาตอบกลับเพื่อยืนยันการเข้าร่วม หรือแจ้งหากต้องการเปลี่ยนแปลงวันเวลา\n\nขอบคุณครับ/ค่ะ\nทีม HR`;
}

interface InterviewSchedulerProps {
  candidateName?: string;
  candidateTitle?: string;
  onScheduled?: (date: Date, time: string, duration: number, type: string) => void;
}

export default function InterviewScheduler({ candidateName = "ผู้สมัคร", candidateTitle = "", onScheduled }: InterviewSchedulerProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewDate, setViewDate] = useState(() => { const d = new Date(today); d.setDate(1); return d; });
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [duration, setDuration] = useState(60);
  const [interviewType, setInterviewType] = useState<"phone" | "video" | "onsite">("video");
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [hoveredDate, setHoveredDate] = useState<string | null>(null);
  const [showEmailStep, setShowEmailStep] = useState(false);
  const [sendEmail, setSendEmail] = useState<boolean | null>(null);
  const [emailBody, setEmailBody] = useState("");
  const [emailExpanded, setEmailExpanded] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (calendarOpen && containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setCalendarOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [calendarOpen]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));

  const dateKey = selectedDate ? toISODate(selectedDate) : null;
  const scheduledOnSelected = dateKey ? (MOCK_SCHEDULED[dateKey] ?? []) : [];

  const isConflict = (time: string) => {
    if (!dateKey) return false;
    const [hh, mm] = time.split(":").map(Number);
    const slotStart = hh * 60 + mm;
    const slotEnd = slotStart + duration;
    return (MOCK_SCHEDULED[dateKey] ?? []).some((s) => {
      const [sh, sm] = s.time.split(":").map(Number);
      const sStart = sh * 60 + sm;
      return slotStart < sStart + s.duration && slotEnd > sStart;
    });
  };

  const isPast = (d: Date) => { const dd = new Date(d); dd.setHours(0, 0, 0, 0); return dd < today; };
  const isToday = (d: Date) => toISODate(d) === toISODate(today);
  const isSelected = (d: Date) => selectedDate ? toISODate(d) === toISODate(selectedDate) : false;

  const getCalendarLinks = () => {
    if (!selectedDate || !selectedTime) return null;
    const [hh, mm] = selectedTime.split(":").map(Number);
    const start = new Date(selectedDate);
    start.setHours(hh, mm, 0, 0);
    const end = new Date(start.getTime() + duration * 60000);
    const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    const title = encodeURIComponent(`สัมภาษณ์ — ${candidateName}`);
    const details = encodeURIComponent(`สัมภาษณ์ตำแหน่ง ${candidateTitle}\nประเภท: ${typeLabel(interviewType)}`);
    const location = encodeURIComponent(interviewType === "onsite" ? "บริษัท" : interviewType === "video" ? "Google Meet / Zoom" : "โทรศัพท์");
    return {
      google: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${fmt(start)}/${fmt(end)}&details=${details}&location=${location}`,
      outlook: `https://outlook.live.com/calendar/0/deeplink/compose?subject=${title}&startdt=${start.toISOString()}&enddt=${end.toISOString()}&body=${details}&location=${location}`,
    };
  };

  const handleProceed = () => {
    if (!selectedDate || !selectedTime) return;
    setEmailBody(buildEmail(candidateName, candidateTitle, selectedDate, selectedTime, duration, interviewType));
    setShowEmailStep(true);
    setSendEmail(null);
    setEmailExpanded(false);
  };

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) return;
    setConfirmed(true);
    onScheduled?.(selectedDate, selectedTime, duration, interviewType);
  };

  const links = getCalendarLinks();

  if (confirmed && selectedDate && selectedTime) {
    return (
      <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-[13.5px] font-bold text-emerald-700">นัดสัมภาษณ์เรียบร้อยแล้ว</p>
              <p className="text-[13px] text-emerald-600 mt-0.5">
                {toThaiDate(selectedDate)} · {selectedTime} น. · {duration} นาที · {typeLabel(interviewType)}
              </p>
              {sendEmail && (
                <div className="flex items-center gap-1.5 mt-1">
                  <Mail className="w-3.5 h-3.5 text-emerald-500" />
                  <p className="text-[12px] text-emerald-600">ส่งอีเมลยืนยันให้ผู้สมัครแล้ว</p>
                </div>
              )}
            </div>
          </div>
          <button onClick={() => { setConfirmed(false); setShowEmailStep(false); setSendEmail(null); }} className="text-[11px] font-medium text-emerald-600 hover:text-emerald-800 underline underline-offset-2 flex-shrink-0">
            แก้ไข
          </button>
        </div>
        {links && (
          <div className="mt-3 flex gap-2 flex-wrap">
            <a href={links.google} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-emerald-200 text-[12.5px] font-semibold text-[#1A1A2E] hover:border-[#127EE3] hover:text-[#127EE3] transition-colors">
              <img src="https://www.google.com/favicon.ico" alt="" className="w-3.5 h-3.5 rounded-sm" />
              เพิ่มใน Google Calendar
              <ExternalLink className="w-3 h-3" />
            </a>
            <a href={links.outlook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-emerald-200 text-[12.5px] font-semibold text-[#1A1A2E] hover:border-blue-500 hover:text-blue-600 transition-colors">
              <svg viewBox="0 0 32 32" className="w-3.5 h-3.5" fill="none"><rect width="32" height="32" rx="4" fill="#0078D4" /><path d="M6 10h12v12H6z" fill="white" opacity="0.9" /><path d="M20 8h6v16h-6z" fill="white" opacity="0.6" /></svg>
              เพิ่มใน Outlook
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="space-y-3">
      {/* Date picker */}
      <div>
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">เลือกวันที่</p>
        <button
          onClick={() => setCalendarOpen((v) => !v)}
          className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-[13px] font-medium transition-all text-left ${selectedDate ? "border-[#0DC2FF] bg-[#F0F8FF] text-[#1A1A2E]" : "border-gray-200 bg-[#F0F2F5] text-gray-400 hover:border-gray-300"}`}
        >
          <Calendar className={`w-4 h-4 flex-shrink-0 ${selectedDate ? "text-[#127EE3]" : "text-gray-400"}`} />
          {selectedDate ? toThaiDate(selectedDate) : "จิ้มเลือกวันที่"}
          {selectedDate && <span className="ml-auto text-[12px] text-[#127EE3]">เปลี่ยนวัน</span>}
        </button>

        {calendarOpen && (
          <div className="mt-2 bg-white rounded-xl border border-gray-100 shadow-xl overflow-visible">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-50">
              <button onClick={() => setViewDate(new Date(year, month - 1, 1))} className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors">
                <ChevronLeft className="w-4 h-4 text-gray-500" />
              </button>
              <p className="text-[14px] font-bold text-[#1A1A2E]">{THAI_MONTHS_FULL[month]} {year + 543}</p>
              <button onClick={() => setViewDate(new Date(year, month + 1, 1))} className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors">
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            <div className="grid grid-cols-7 px-3 pt-3 pb-1">
              {THAI_DOW.map((d, i) => (
                <div key={d} className={`text-center text-[11px] font-bold pb-1 ${i === 0 ? "text-red-400" : "text-gray-400"}`}>{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 px-3 pb-1 gap-y-0.5">
              {cells.map((cell, idx) => {
                if (!cell) return <div key={idx} />;
                const past = isPast(cell);
                const sel = isSelected(cell);
                const tod = isToday(cell);
                const isSun = cell.getDay() === 0;
                const key = toISODate(cell);
                const schList = MOCK_SCHEDULED[key] ?? [];
                const count = schList.length;
                const isHov = hoveredDate === key;
                return (
                  <div key={idx} className="relative flex flex-col items-center">
                    <button
                      disabled={past}
                      onMouseEnter={() => count > 0 && !past ? setHoveredDate(key) : undefined}
                      onMouseLeave={() => setHoveredDate(null)}
                      onClick={() => { setSelectedDate(cell); setSelectedTime(null); setCalendarOpen(false); setShowEmailStep(false); setSendEmail(null); }}
                      className={`relative w-full aspect-square rounded-xl flex flex-col items-center justify-center transition-all text-[13px] font-medium ${
                        sel ? "bg-[#127EE3] text-white shadow-md shadow-[#127EE3]/30"
                        : past ? "text-gray-200 cursor-not-allowed"
                        : tod ? "ring-2 ring-[#0DC2FF] ring-inset text-[#127EE3] font-bold hover:bg-[#F0F8FF]"
                        : isSun ? "text-red-400 hover:bg-red-50"
                        : "text-[#1A1A2E] hover:bg-[#F0F8FF]"
                      }`}
                    >
                      {cell.getDate()}
                      {count > 0 && !sel && (
                        <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 flex gap-0.5">
                          {Array.from({ length: Math.min(count, 3) }).map((_, i) => (
                            <span key={i} className="w-1 h-1 rounded-full bg-amber-400" />
                          ))}
                        </span>
                      )}
                    </button>

                    {isHov && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50 bg-[#1A1A2E] rounded-xl shadow-2xl px-3 py-2.5 min-w-[190px] pointer-events-none">
                        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#1A1A2E] rotate-45 rounded-sm" />
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">นัดในวันนี้ {count} คน</p>
                        {schList.map((s, i) => (
                          <div key={i} className="flex items-center gap-2 py-0.5">
                            <span className="text-[11px] font-bold text-[#0DC2FF] w-9 flex-shrink-0">{s.time}</span>
                            <span className="text-[11.5px] text-white font-medium leading-tight truncate">{s.candidateName}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="px-4 pb-3 flex items-center gap-2 text-[11px] text-gray-400 border-t border-gray-50 pt-2">
              <span className="flex gap-0.5 flex-shrink-0">
                {[0,1,2].map(i => <span key={i} className="w-1.5 h-1.5 rounded-full bg-amber-400" />)}
              </span>
              จำนวน dot = จำนวนนัด · hover เพื่อดูชื่อ
            </div>
          </div>
        )}
      </div>

      {/* Time slots */}
      {selectedDate && !showEmailStep && (
        <div>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">เลือกเวลา</p>
          {scheduledOnSelected.length > 0 && (
            <div className="mb-2.5 px-3.5 py-3 bg-amber-50 rounded-xl border border-amber-100">
              <p className="text-[11px] font-bold text-amber-600 mb-2 flex items-center gap-1.5">
                <Clock className="w-3 h-3" />
                มีนัดในวันนี้แล้ว {scheduledOnSelected.length} คน
              </p>
              <div className="space-y-1.5">
                {scheduledOnSelected.map((s, i) => (
                  <div key={i} className="flex items-center gap-2 text-[12px] text-amber-700">
                    <span className="font-bold w-11 flex-shrink-0">{s.time}</span>
                    <span className="font-semibold">{s.candidateName}</span>
                    <span className="text-amber-500 text-[11px]">· {s.candidateTitle} · {s.duration}น.</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="grid grid-cols-4 gap-1.5">
            {TIME_SLOTS.map((t) => {
              const conflict = isConflict(t);
              return (
                <button key={t} disabled={conflict} onClick={() => setSelectedTime(t)}
                  className={`relative py-2 rounded-xl text-[13px] font-semibold border transition-all ${
                    selectedTime === t ? "bg-[#127EE3] text-white border-[#127EE3] shadow-sm"
                    : conflict ? "bg-amber-50 text-amber-300 border-amber-100 cursor-not-allowed line-through"
                    : "bg-[#F0F2F5] text-gray-600 border-transparent hover:bg-[#E8EDF2] hover:border-gray-200"
                  }`}
                >
                  {t}
                  {conflict && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full flex items-center justify-center">
                      <X className="w-1.5 h-1.5 text-white" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Duration & type */}
      {selectedDate && selectedTime && !showEmailStep && (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">ระยะเวลา</p>
            <div className="flex flex-wrap gap-1.5">
              {DURATION_OPTIONS.map((d) => (
                <button key={d} onClick={() => setDuration(d)}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all border ${duration === d ? "bg-[#127EE3] text-white border-[#127EE3]" : "bg-[#F0F2F5] text-gray-500 border-transparent hover:border-gray-200"}`}
                >
                  {d < 60 ? `${d}น.` : `${d / 60}ชม.${d % 60 ? `${d % 60}น.` : ""}`}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">รูปแบบ</p>
            <div className="flex flex-wrap gap-1.5">
              {INTERVIEW_TYPES.map((t) => (
                <button key={t.key} onClick={() => setInterviewType(t.key)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all border ${interviewType === t.key ? "bg-[#127EE3] text-white border-[#127EE3]" : "bg-[#F0F2F5] text-gray-500 border-transparent hover:border-gray-200"}`}
                >
                  <span>{t.icon}</span>{t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Proceed button */}
      {selectedDate && selectedTime && !showEmailStep && (
        <div className="pt-1">
          <div className="flex items-center gap-2.5 px-4 py-3 bg-[#F0F8FF] rounded-xl border border-[#0DC2FF]/25 mb-2.5">
            <Zap className="w-4 h-4 text-[#127EE3] flex-shrink-0" />
            <div className="flex-1">
              <p className="text-[13px] font-bold text-[#1A1A2E]">
                {toThaiDate(selectedDate)} · {selectedTime} น. · {duration < 60 ? `${duration} นาที` : `${duration / 60} ชั่วโมง`}
              </p>
              <p className="text-[12px] text-gray-500 mt-0.5">{typeLabel(interviewType)} · {candidateName}</p>
            </div>
          </div>
          <button onClick={handleProceed} className="w-full flex items-center justify-center gap-2 py-3 bg-[#127EE3] text-white text-[14px] font-bold rounded-xl hover:bg-[#0e6bc7] transition-colors shadow-sm shadow-[#127EE3]/25">
            <Calendar className="w-4 h-4" />
            ดำเนินการต่อ
          </button>
        </div>
      )}

      {/* Email step */}
      {showEmailStep && selectedDate && selectedTime && (
        <div className="space-y-3 pt-1">
          <div className="flex items-center gap-2.5 px-4 py-3 bg-[#F0F8FF] rounded-xl border border-[#0DC2FF]/25">
            <CheckCircle2 className="w-4 h-4 text-[#127EE3] flex-shrink-0" />
            <div className="flex-1">
              <p className="text-[13px] font-bold text-[#1A1A2E]">
                {toThaiDate(selectedDate)} · {selectedTime} น. · {duration < 60 ? `${duration} นาที` : `${duration / 60} ชั่วโมง`}
              </p>
              <p className="text-[12px] text-gray-500 mt-0.5">{typeLabel(interviewType)} · {candidateName}</p>
            </div>
            <button onClick={() => { setShowEmailStep(false); setSendEmail(null); }} className="text-[11px] text-gray-400 hover:text-gray-600 underline underline-offset-2 flex-shrink-0">แก้ไข</button>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50/60 overflow-hidden">
            <div className="px-4 py-3.5">
              <div className="flex items-center gap-2 mb-3">
                <Mail className="w-4 h-4 text-gray-500" />
                <p className="text-[13px] font-bold text-[#1A1A2E]">ส่งอีเมลยืนยันนัดให้ผู้สมัครไหม?</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setSendEmail(true); setEmailExpanded(true); }}
                  className={`flex-1 py-2.5 rounded-xl text-[13px] font-semibold border transition-all ${sendEmail === true ? "bg-[#127EE3] text-white border-[#127EE3] shadow-sm" : "bg-white text-gray-600 border-gray-200 hover:border-[#127EE3] hover:text-[#127EE3]"}`}
                >
                  ส่งเลย
                </button>
                <button onClick={() => { setSendEmail(false); setEmailExpanded(false); }}
                  className={`flex-1 py-2.5 rounded-xl text-[13px] font-semibold border transition-all ${sendEmail === false ? "bg-gray-700 text-white border-gray-700" : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"}`}
                >
                  ข้ามไปก่อน
                </button>
              </div>
            </div>

            {sendEmail === true && (
              <div className="border-t border-gray-100">
                <button onClick={() => setEmailExpanded((v) => !v)} className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors">
                  <span className="text-[12px] font-bold text-gray-500 uppercase tracking-wide">ดูตัวอย่างอีเมล</span>
                  {emailExpanded ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>
                {emailExpanded && (
                  <div className="px-4 pb-4">
                    <textarea value={emailBody} onChange={(e) => setEmailBody(e.target.value)} rows={10}
                      className="w-full text-[12.5px] text-gray-700 leading-[1.7] bg-white border border-gray-200 rounded-xl px-3.5 py-3 resize-none focus:outline-none focus:border-[#127EE3] transition-colors font-mono"
                    />
                    <p className="text-[11px] text-gray-400 mt-1">แก้ไขเนื้อหาได้ก่อนส่ง</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {sendEmail !== null && (
            <button onClick={handleConfirm} className="w-full flex items-center justify-center gap-2 py-3 bg-amber-500 text-white text-[14px] font-bold rounded-xl hover:bg-amber-600 transition-colors shadow-sm shadow-amber-500/25">
              <CheckCircle2 className="w-4 h-4" />
              {sendEmail ? "ยืนยันนัดและส่งอีเมล" : "ยืนยันนัดสัมภาษณ์"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
