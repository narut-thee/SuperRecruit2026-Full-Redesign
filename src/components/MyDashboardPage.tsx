import { useState } from "react";
import {
  Eye,
  UserCheck,
  Send,
  Calendar,
  FileText,
  Star,
  Search,
  Clock,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  TrendingUp,
  MessageSquare,
  Users,
  Zap,
  ChevronDown,
  X,
  Briefcase,
  MapPin,
  GraduationCap,
  DollarSign,
  ExternalLink,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

type ActivityType =
  | "viewed_applicant"
  | "moved_stage"
  | "sent_message"
  | "scheduled_interview"
  | "ai_analyzed"
  | "shortlisted"
  | "searched";

interface CandidateRef {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  currentTitle: string;
  currentCompany: string;
  experience: string;
  matchScore: number;
  stage: string;
  skills: string[];
}

interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  subtitle: string;
  timeAgo: string;
  dateLabel: string; // "วันนี้" | "เมื่อวาน" | "2 วันที่แล้ว" etc
  dateGroup: string; // for grouping
  meta?: string;
  needsFollowUp?: boolean;
  done?: boolean;
  jobTitle?: string;
  candidate?: CandidateRef;
}

interface Suggestion {
  id: string;
  priority: "high" | "medium" | "low";
  icon: React.ElementType;
  title: string;
  description: string;
  action: string;
  tag: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const CANDIDATE_PROFILES: Record<string, CandidateRef> = {
  c1: {
    id: "c1",
    name: "ปริชาติ สิทธิกุล",
    initials: "ปส",
    avatarColor: "#8b5cf6",
    currentTitle: "Senior Product Designer",
    currentCompany: "Grab Thailand",
    experience: "6 ปี",
    matchScore: 93,
    stage: "สัมภาษณ์รอบ 1",
    skills: ["Figma", "Design System", "Mobile Design", "User Research"],
  },
  c2: {
    id: "c2",
    name: "ณัฐพล เจริญวงศ์",
    initials: "ณจ",
    avatarColor: "#127EE3",
    currentTitle: "Senior Backend Engineer",
    currentCompany: "LINE MAN Wongnai",
    experience: "5 ปี",
    matchScore: 88,
    stage: "ทาบทาม",
    skills: ["Node.js", "Go", "PostgreSQL", "Kubernetes"],
  },
  c3: {
    id: "c3",
    name: "สุธิดา อินทรา",
    initials: "สอ",
    avatarColor: "#10b981",
    currentTitle: "Product Designer",
    currentCompany: "Shopee Thailand",
    experience: "4 ปี",
    matchScore: 84,
    stage: "Shortlist",
    skills: ["Figma", "Prototyping", "UX Research", "Interaction Design"],
  },
  c4: {
    id: "c4",
    name: "ชัยณรงค์ ภูมิพันธ์",
    initials: "ชภ",
    avatarColor: "#f59e0b",
    currentTitle: "Data Analyst",
    currentCompany: "Kasikorn Bank",
    experience: "4 ปี",
    matchScore: 91,
    stage: "ดู AI วิเคราะห์",
    skills: ["Python", "SQL", "Power BI", "Statistics"],
  },
  c5: {
    id: "c5",
    name: "ณัฐมน วรรณศิลป์",
    initials: "ณว",
    avatarColor: "#ec4899",
    currentTitle: "UX Designer",
    currentCompany: "True Digital",
    experience: "3 ปี",
    matchScore: 79,
    stage: "Shortlist",
    skills: ["Figma", "UX Research", "Wireframing", "Usability Testing"],
  },
  c6: {
    id: "c6",
    name: "วิภาวี ศรีนวล",
    initials: "วศ",
    avatarColor: "#0DC2FF",
    currentTitle: "Backend Engineer",
    currentCompany: "Agoda",
    experience: "4 ปี",
    matchScore: 85,
    stage: "ทาบทาม",
    skills: ["Python", "Django", "AWS", "Redis"],
  },
  c7: {
    id: "c7",
    name: "กิตติภณ ลาภวิสุทธิ์",
    initials: "กล",
    avatarColor: "#06b6d4",
    currentTitle: "Frontend Developer",
    currentCompany: "Bitkub",
    experience: "3.5 ปี",
    matchScore: 76,
    stage: "ดูโปรไฟล์",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
  },
  c8: {
    id: "c8",
    name: "ธนาวุฒิ เจริญสุข",
    initials: "ธจ",
    avatarColor: "#10b981",
    currentTitle: "Product Designer",
    currentCompany: "Bitkub",
    experience: "4 ปี",
    matchScore: 84,
    stage: "Shortlist",
    skills: ["Figma", "Prototyping", "HTML/CSS", "Design Token"],
  },
  c9: {
    id: "c9",
    name: "วรัญญา พงษ์ประเสริฐ",
    initials: "วพ",
    avatarColor: "#8b5cf6",
    currentTitle: "UX/UI Designer",
    currentCompany: "Shopee",
    experience: "3.5 ปี",
    matchScore: 79,
    stage: "Shortlist",
    skills: ["Figma", "Principle", "User Testing", "Agile"],
  },
  c10: {
    id: "c10",
    name: "กัญญาณัฐ พิพัฒน์พงษ์",
    initials: "กพ",
    avatarColor: "#f97316",
    currentTitle: "Interaction Designer",
    currentCompany: "KBTG",
    experience: "5 ปี",
    matchScore: 87,
    stage: "Shortlist",
    skills: ["Figma", "ProtoPie", "Motion Design", "Interaction Design"],
  },
  c11: {
    id: "c11",
    name: "ชลธิชา อนันต์วรกุล",
    initials: "ชอ",
    avatarColor: "#84cc16",
    currentTitle: "Senior UX Designer",
    currentCompany: "Grab Thailand",
    experience: "6 ปี",
    matchScore: 93,
    stage: "Shortlist",
    skills: ["Figma", "Accessibility", "Mobile Design", "Design Ops"],
  },
  c12: {
    id: "c12",
    name: "ณัฐพล วงศ์สุวรรณ",
    initials: "ณว",
    avatarColor: "#127EE3",
    currentTitle: "Senior UI/UX Designer",
    currentCompany: "LINE MAN Wongnai",
    experience: "5 ปี",
    matchScore: 96,
    stage: "ดูโปรไฟล์",
    skills: ["Figma", "Design System", "Prototyping", "User Research"],
  },
  c13: {
    id: "c13",
    name: "พิมพ์ชนก ลิ้มประเสริฐ",
    initials: "พล",
    avatarColor: "#0DC2FF",
    currentTitle: "UX Designer",
    currentCompany: "Agoda",
    experience: "3 ปี",
    matchScore: 88,
    stage: "ดูโปรไฟล์",
    skills: ["Figma", "UX Research", "A/B Testing", "Hotjar"],
  },
  c14: {
    id: "c14",
    name: "สิรินทร์ทิพย์ มณีวงศ์",
    initials: "สม",
    avatarColor: "#f59e0b",
    currentTitle: "UI Designer",
    currentCompany: "True Digital",
    experience: "2 ปี",
    matchScore: 71,
    stage: "ดูโปรไฟล์",
    skills: ["Figma", "Illustrator", "Photoshop", "After Effects"],
  },
  c15: {
    id: "c15",
    name: "ปรีชา อินทรวิเชียร",
    initials: "ปอ",
    avatarColor: "#ef4444",
    currentTitle: "Lead Product Designer",
    currentCompany: "SCB Abacus",
    experience: "7 ปี",
    matchScore: 91,
    stage: "ดูโปรไฟล์",
    skills: ["Figma", "Design Leadership", "HCI", "Strategic Design"],
  },
};

const JOB_OPTIONS = [
  "ทุกตำแหน่ง",
  "Product Designer (UI/UX)",
  "Senior Backend Engineer",
  "Data Analyst",
  "Marketing Manager",
];

const DATE_OPTIONS = [
  { label: "7 วันล่าสุด", value: "7d" },
  { label: "30 วันล่าสุด", value: "30d" },
  { label: "เดือนนี้", value: "month" },
];

const ACTIVITIES: Activity[] = [
  // ── วันนี้ ──────────────────────────────────────────────────────────────────
  {
    id: "a1",
    type: "scheduled_interview",
    title: "นัดสัมภาษณ์",
    subtitle: "Product Designer (UI/UX) — รอบ Interview 1",
    timeAgo: "30 นาทีที่แล้ว",
    dateLabel: "วันนี้",
    dateGroup: "วันนี้",
    meta: "พรุ่งนี้ 10:00 น.",
    done: true,
    jobTitle: "Product Designer (UI/UX)",
    candidate: CANDIDATE_PROFILES.c1,
  },
  {
    id: "a2",
    type: "sent_message",
    title: "ส่ง Message ทาบทาม",
    subtitle: "Senior Backend Engineer — ทาบทามตำแหน่ง",
    timeAgo: "1 ชั่วโมงที่แล้ว",
    dateLabel: "วันนี้",
    dateGroup: "วันนี้",
    needsFollowUp: true,
    jobTitle: "Senior Backend Engineer",
    candidate: CANDIDATE_PROFILES.c2,
  },
  {
    id: "a3",
    type: "shortlisted",
    title: "เพิ่มเข้า Shortlist",
    subtitle: "Product Designer (UI/UX)",
    timeAgo: "2 ชั่วโมงที่แล้ว",
    dateLabel: "วันนี้",
    dateGroup: "วันนี้",
    done: true,
    jobTitle: "Product Designer (UI/UX)",
    candidate: CANDIDATE_PROFILES.c3,
  },
  {
    id: "a3b",
    type: "shortlisted",
    title: "เพิ่มเข้า Shortlist",
    subtitle: "Product Designer (UI/UX)",
    timeAgo: "2 ชั่วโมงที่แล้ว",
    dateLabel: "วันนี้",
    dateGroup: "วันนี้",
    done: true,
    jobTitle: "Product Designer (UI/UX)",
    candidate: CANDIDATE_PROFILES.c8,
  },
  {
    id: "a3c",
    type: "shortlisted",
    title: "เพิ่มเข้า Shortlist",
    subtitle: "Product Designer (UI/UX)",
    timeAgo: "2 ชั่วโมงที่แล้ว",
    dateLabel: "วันนี้",
    dateGroup: "วันนี้",
    done: true,
    jobTitle: "Product Designer (UI/UX)",
    candidate: CANDIDATE_PROFILES.c9,
  },
  {
    id: "a3d",
    type: "shortlisted",
    title: "เพิ่มเข้า Shortlist",
    subtitle: "Product Designer (UI/UX)",
    timeAgo: "1 ชั่วโมงที่แล้ว",
    dateLabel: "วันนี้",
    dateGroup: "วันนี้",
    done: true,
    jobTitle: "Product Designer (UI/UX)",
    candidate: CANDIDATE_PROFILES.c10,
  },
  {
    id: "a3e",
    type: "shortlisted",
    title: "เพิ่มเข้า Shortlist",
    subtitle: "Product Designer (UI/UX)",
    timeAgo: "45 นาทีที่แล้ว",
    dateLabel: "วันนี้",
    dateGroup: "วันนี้",
    done: true,
    jobTitle: "Product Designer (UI/UX)",
    candidate: CANDIDATE_PROFILES.c11,
  },
  {
    id: "a3f",
    type: "shortlisted",
    title: "เพิ่มเข้า Shortlist",
    subtitle: "Senior Backend Engineer",
    timeAgo: "3 ชั่วโมงที่แล้ว",
    dateLabel: "วันนี้",
    dateGroup: "วันนี้",
    done: true,
    jobTitle: "Senior Backend Engineer",
    candidate: CANDIDATE_PROFILES.c6,
  },
  // ── เมื่อวาน ─────────────────────────────────────────────────────────────────
  {
    id: "a4",
    type: "ai_analyzed",
    title: "ดู AI วิเคราะห์",
    subtitle: "Data Analyst — Match Score 91%",
    timeAgo: "17:22",
    dateLabel: "เมื่อวาน",
    dateGroup: "เมื่อวาน",
    meta: "Match 91%",
    needsFollowUp: true,
    jobTitle: "Data Analyst",
    candidate: CANDIDATE_PROFILES.c4,
  },
  {
    id: "a5a",
    type: "viewed_applicant",
    title: "ดูโปรไฟล์",
    subtitle: "Product Designer (UI/UX) — เปิดดู Resume",
    timeAgo: "16:45",
    dateLabel: "เมื่อวาน",
    dateGroup: "เมื่อวาน",
    done: true,
    jobTitle: "Product Designer (UI/UX)",
    candidate: CANDIDATE_PROFILES.c12,
  },
  {
    id: "a5b",
    type: "viewed_applicant",
    title: "ดูโปรไฟล์",
    subtitle: "Product Designer (UI/UX) — เปิดดู Resume",
    timeAgo: "16:30",
    dateLabel: "เมื่อวาน",
    dateGroup: "เมื่อวาน",
    done: true,
    jobTitle: "Product Designer (UI/UX)",
    candidate: CANDIDATE_PROFILES.c13,
  },
  {
    id: "a5c",
    type: "viewed_applicant",
    title: "ดูโปรไฟล์",
    subtitle: "Product Designer (UI/UX) — เปิดดู Resume",
    timeAgo: "15:55",
    dateLabel: "เมื่อวาน",
    dateGroup: "เมื่อวาน",
    done: true,
    jobTitle: "Product Designer (UI/UX)",
    candidate: CANDIDATE_PROFILES.c14,
  },
  {
    id: "a5d",
    type: "viewed_applicant",
    title: "ดูโปรไฟล์",
    subtitle: "Product Designer (UI/UX) — เปิดดู Resume",
    timeAgo: "15:20",
    dateLabel: "เมื่อวาน",
    dateGroup: "เมื่อวาน",
    done: true,
    jobTitle: "Product Designer (UI/UX)",
    candidate: CANDIDATE_PROFILES.c15,
  },
  {
    id: "a5e",
    type: "viewed_applicant",
    title: "ดูโปรไฟล์",
    subtitle: "Product Designer (UI/UX) — เปิดดู Resume",
    timeAgo: "14:10",
    dateLabel: "เมื่อวาน",
    dateGroup: "เมื่อวาน",
    done: true,
    jobTitle: "Product Designer (UI/UX)",
    candidate: CANDIDATE_PROFILES.c7,
  },
  {
    id: "a6",
    type: "searched",
    title: "ค้นหา \"React Native + 3 ปีขึ้นไป\"",
    subtitle: "Candidate Search — พบ 34 คน",
    timeAgo: "11:05",
    dateLabel: "เมื่อวาน",
    dateGroup: "เมื่อวาน",
    meta: "34 ผลลัพธ์",
    done: true,
    jobTitle: "Senior Backend Engineer",
  },
  // ── 2 วันที่แล้ว ────────────────────────────────────────────────────────────
  {
    id: "a7",
    type: "sent_message",
    title: "ส่ง Message นัดสัมภาษณ์",
    subtitle: "Senior Backend Engineer — นัดสัมภาษณ์รอบแรก",
    timeAgo: "22 เม.ย.",
    dateLabel: "22 เม.ย.",
    dateGroup: "2 วันที่แล้ว",
    needsFollowUp: true,
    jobTitle: "Senior Backend Engineer",
    candidate: CANDIDATE_PROFILES.c6,
  },
  {
    id: "a8",
    type: "moved_stage",
    title: "ย้าย Stage → Screening",
    subtitle: "Product Designer (UI/UX) — จาก New",
    timeAgo: "22 เม.ย.",
    dateLabel: "22 เม.ย.",
    dateGroup: "2 วันที่แล้ว",
    done: true,
    jobTitle: "Product Designer (UI/UX)",
    candidate: CANDIDATE_PROFILES.c5,
  },
];

const SUGGESTIONS: Suggestion[] = [
  {
    id: "s1",
    priority: "high",
    icon: MessageSquare,
    title: "ติดตาม ณัฐพล เจริญวงศ์",
    description: "ส่ง message ทาบทาม Senior Backend Engineer ไปแล้ว 1 วัน ยังไม่มีตอบกลับ",
    action: "ดู Conversation",
    tag: "ค้างอยู่ 1 วัน",
  },
  {
    id: "s2",
    priority: "high",
    icon: MessageSquare,
    title: "ติดตาม วิภาวี ศรีนวล",
    description: "ส่งนัดสัมภาษณ์รอบแรก Senior Backend Engineer ค้างอยู่ 2 วัน",
    action: "ดู Conversation",
    tag: "ค้างอยู่ 2 วัน",
  },
  {
    id: "s3",
    priority: "medium",
    icon: Star,
    title: "Shortlist ชัยณรงค์ ภูมิพันธ์",
    description: "ดู AI วิเคราะห์แล้ว Match Score 91% แต่ยังไม่ได้ตัดสินใจ",
    action: "ดูโปรไฟล์",
    tag: "Match 91%",
  },
  {
    id: "s4",
    priority: "medium",
    icon: Users,
    title: "รีวิว Applicants ใหม่ 12 รายใน Product Designer",
    description: "มีผู้สมัครใหม่เข้ามา 12 รายในช่วง 2 วันที่ผ่านมา ยังไม่ได้เปิดดู",
    action: "ดู Applicants",
    tag: "12 ใหม่",
  },
  {
    id: "s5",
    priority: "low",
    icon: Calendar,
    title: "เตรียมคำถามสัมภาษณ์สำหรับพรุ่งนี้",
    description: "นัดสัมภาษณ์ ปริชาติ สิทธิกุล พรุ่งนี้ 10:00 น. AI มีชุดคำถามแนะนำ",
    action: "ดูคำถาม AI",
    tag: "พรุ่งนี้ 10:00",
  },
];

// ─── Config ──────────────────────────────────────────────────────────────────

const ICON_MAP: Record<ActivityType, { icon: React.ElementType; bg: string; color: string; groupLabel: string }> = {
  viewed_applicant: { icon: Eye, bg: "bg-gray-100", color: "text-gray-500", groupLabel: "ดูโปรไฟล์" },
  moved_stage: { icon: UserCheck, bg: "bg-emerald-50", color: "text-emerald-600", groupLabel: "ย้าย Stage" },
  sent_message: { icon: Send, bg: "bg-blue-50", color: "text-[#127EE3]", groupLabel: "Message" },
  scheduled_interview: { icon: Calendar, bg: "bg-violet-50", color: "text-violet-500", groupLabel: "นัดสัมภาษณ์" },
  ai_analyzed: { icon: FileText, bg: "bg-amber-50", color: "text-amber-500", groupLabel: "AI วิเคราะห์" },
  shortlisted: { icon: Star, bg: "bg-pink-50", color: "text-pink-500", groupLabel: "Shortlist" },
  searched: { icon: Search, bg: "bg-sky-50", color: "text-sky-500", groupLabel: "ค้นหา" },
};

const PRIORITY_STYLE = {
  high: { dot: "bg-red-400", badge: "text-red-600 bg-red-50 border-red-100" },
  medium: { dot: "bg-amber-400", badge: "text-amber-600 bg-amber-50 border-amber-100" },
  low: { dot: "bg-emerald-400", badge: "text-emerald-600 bg-emerald-50 border-emerald-100" },
};
const PRIORITY_LABEL = { high: "เร่งด่วน", medium: "ควรทำ", low: "เตรียมตัว" };

// ─── Candidate Profile Drawer ─────────────────────────────────────────────────

function CandidateDrawer({ candidate, onClose }: { candidate: CandidateRef; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" onClick={onClose} />
      <div className="relative w-[360px] h-full bg-white shadow-2xl flex flex-col overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between px-5 pt-5 pb-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-[15px] shadow-sm"
              style={{ backgroundColor: candidate.avatarColor }}
            >
              {candidate.initials}
            </div>
            <div>
              <p className="text-[15px] font-bold text-[#1A1A2E] leading-tight">{candidate.name}</p>
              <p className="text-[12px] text-gray-400 mt-0.5">{candidate.currentTitle}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-400">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-4 flex flex-col gap-4">
          {/* Match score */}
          <div className="flex items-center justify-between p-3 bg-[#127EE3]/5 rounded-xl border border-[#127EE3]/10">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#127EE3]" />
              <span className="text-[12.5px] font-semibold text-[#1A1A2E]">AI Match Score</span>
            </div>
            <span className="text-[20px] font-black text-[#127EE3] leading-none">{candidate.matchScore}%</span>
          </div>

          {/* Info */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2.5">
              <Briefcase className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <div>
                <span className="text-[12.5px] text-[#1A1A2E] font-medium">{candidate.currentCompany}</span>
                <span className="text-[11.5px] text-gray-400 ml-1.5">{candidate.currentTitle}</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <span className="text-[12.5px] text-gray-600">ประสบการณ์ {candidate.experience}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span className="text-[12.5px] text-gray-600">Stage ปัจจุบัน: <strong className="text-[#1A1A2E]">{candidate.stage}</strong></span>
            </div>
          </div>

          {/* Skills */}
          <div>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">ทักษะ</p>
            <div className="flex flex-wrap gap-1.5">
              {candidate.skills.map((sk) => (
                <span key={sk} className="text-[11.5px] bg-gray-50 border border-gray-200 text-gray-600 px-2.5 py-0.5 rounded-full font-medium">
                  {sk}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
            <button className="flex items-center justify-center gap-1.5 w-full py-2.5 bg-gradient-to-r from-[#127EE3] to-[#0DC2FF] text-white text-[13px] font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-sm">
              <ExternalLink className="w-3.5 h-3.5" />
              ดูโปรไฟล์เต็ม
            </button>
            <button className="flex items-center justify-center gap-1.5 w-full py-2.5 border border-gray-200 text-gray-600 text-[13px] font-medium rounded-xl hover:border-[#127EE3] hover:text-[#127EE3] transition-colors">
              <Send className="w-3.5 h-3.5" />
              ส่ง Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Grouped Activity Section ────────────────────────────────────────────────

type GroupedActivities = { dateGroup: string; items: Activity[] }[];

function groupByType(items: Activity[]): { type: ActivityType; label: string; items: Activity[] }[] {
  const map = new Map<ActivityType, Activity[]>();
  items.forEach((a) => {
    if (!map.has(a.type)) map.set(a.type, []);
    map.get(a.type)!.push(a);
  });
  return Array.from(map.entries()).map(([type, acts]) => ({
    type,
    label: ICON_MAP[type].groupLabel,
    items: acts,
  }));
}

// Avatar stack shown in collapsed header
function AvatarStack({ candidates, max = 5, onCandidateClick }: {
  candidates: CandidateRef[];
  max?: number;
  onCandidateClick: (c: CandidateRef) => void;
}) {
  const visible = candidates.slice(0, max);
  const overflow = candidates.length - max;
  return (
    <div className="flex items-center">
      {visible.map((c, i) => (
        <button
          key={c.id}
          title={c.name}
          onClick={(e) => { e.stopPropagation(); onCandidateClick(c); }}
          className="relative hover:z-10 hover:scale-110 transition-transform"
          style={{ marginLeft: i === 0 ? 0 : -8, zIndex: visible.length - i }}
        >
          <div
            className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-white text-[10px] font-bold shadow-sm"
            style={{ backgroundColor: c.avatarColor }}
          >
            {c.initials.slice(0, 1)}
          </div>
        </button>
      ))}
      {overflow > 0 && (
        <div
          className="w-7 h-7 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-500 shadow-sm"
          style={{ marginLeft: -8, zIndex: 0 }}
        >
          +{overflow}
        </div>
      )}
    </div>
  );
}

function ActivityGroupBlock({
  type,
  label,
  items,
  onCandidateClick,
}: {
  type: ActivityType;
  label: string;
  items: Activity[];
  onCandidateClick: (c: CandidateRef) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const { icon: Icon, bg, color } = ICON_MAP[type];
  const followUpCount = items.filter((a) => a.needsFollowUp && !a.done).length;
  const candidates = items.map((a) => a.candidate).filter(Boolean) as CandidateRef[];
  // De-duplicate by id for stack display
  const uniqueCandidates = candidates.filter((c, i, arr) => arr.findIndex((x) => x.id === c.id) === i);

  // Group items by job title for display
  const jobGroups = items.reduce<Record<string, Activity[]>>((acc, a) => {
    const key = a.jobTitle ?? "อื่นๆ";
    if (!acc[key]) acc[key] = [];
    acc[key].push(a);
    return acc;
  }, {});

  const hasMultiple = items.length > 1;

  return (
    <div className="rounded-xl border border-gray-100 overflow-hidden">
      {/* Group header — always visible, click to expand */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50/60 hover:bg-gray-100/60 transition-colors border-b border-gray-100 text-left"
      >
        <div className={`w-7 h-7 rounded-lg ${bg} flex items-center justify-center flex-shrink-0`}>
          <Icon className={`w-3.5 h-3.5 ${color}`} />
        </div>
        <span className="text-[12.5px] font-bold text-[#1A1A2E]">{label}</span>
        <span className="text-[11px] text-gray-400 bg-white border border-gray-200 px-2 py-0.5 rounded-full">{items.length} ราย</span>

        {/* Avatar stack preview — only when collapsed and has candidates */}
        {!expanded && uniqueCandidates.length > 0 && (
          <div className="ml-2">
            <AvatarStack candidates={uniqueCandidates} onCandidateClick={onCandidateClick} />
          </div>
        )}

        {/* Job summary chips when collapsed */}
        {!expanded && Object.keys(jobGroups).length > 0 && (
          <div className="flex items-center gap-1.5 ml-1 flex-wrap flex-1 min-w-0">
            {Object.entries(jobGroups).map(([job, acts]) => (
              <span key={job} className="text-[10px] text-gray-500 bg-white border border-gray-200 px-2 py-0.5 rounded-full whitespace-nowrap truncate max-w-[160px]">
                {job} · {acts.length}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2 ml-auto flex-shrink-0">
          {followUpCount > 0 && (
            <span className="flex items-center gap-1 text-[10.5px] font-bold text-amber-600 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full">
              <AlertCircle className="w-2.5 h-2.5" />
              {followUpCount} รอติดตาม
            </span>
          )}
          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </div>
      </button>

      {/* Expanded items */}
      {expanded && (
        <div className="divide-y divide-gray-50">
          {items.map((activity) => (
            <div key={activity.id} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50/50 transition-colors">
              {/* Candidate avatar */}
              {activity.candidate ? (
                <button
                  onClick={() => onCandidateClick(activity.candidate!)}
                  className="flex-shrink-0 hover:scale-105 transition-transform"
                  title={activity.candidate.name}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-bold shadow-sm"
                    style={{ backgroundColor: activity.candidate.avatarColor }}
                  >
                    {activity.candidate.initials.slice(0, 1)}
                  </div>
                </button>
              ) : (
                <div className="w-8 flex-shrink-0" />
              )}

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {activity.candidate ? (
                    <button
                      onClick={() => onCandidateClick(activity.candidate!)}
                      className="text-[13px] font-semibold text-[#127EE3] hover:underline underline-offset-2 leading-snug"
                    >
                      {activity.candidate.name}
                    </button>
                  ) : (
                    <span className="text-[13px] font-medium text-[#1A1A2E]">{activity.title}</span>
                  )}
                  {activity.candidate && (
                    <span className="text-[11.5px] text-gray-400">{activity.candidate.currentTitle}</span>
                  )}
                </div>
                <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                  <span className="text-[11px] text-gray-400">{activity.subtitle}</span>
                  {activity.meta && (
                    <span className="text-[10px] text-gray-400 bg-gray-50 border border-gray-100 px-1.5 py-0.5 rounded-full">{activity.meta}</span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                {activity.candidate && (
                  <span className="text-[11px] font-bold text-[#127EE3]">{activity.candidate.matchScore}%</span>
                )}
                <span className="text-[11px] text-gray-400 whitespace-nowrap">{activity.timeAgo}</span>
                {activity.needsFollowUp && !activity.done && (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-amber-600 bg-amber-50 border border-amber-100 px-1.5 py-0.5 rounded-full">
                    <AlertCircle className="w-2.5 h-2.5" />
                    ติดตาม
                  </span>
                )}
                {activity.done && (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded-full">
                    <CheckCircle2 className="w-2.5 h-2.5" />
                    เสร็จ
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Collapsed summary line — only for single item */}
      {!expanded && !hasMultiple && items[0] && (
        <div className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50/30 transition-colors">
          <div className="flex-1 min-w-0">
            {items[0].candidate ? (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => onCandidateClick(items[0].candidate!)}
                  className="text-[12.5px] font-semibold text-[#127EE3] hover:underline underline-offset-2"
                >
                  {items[0].candidate.name}
                </button>
                <span className="text-[11.5px] text-gray-400">{items[0].candidate.currentTitle}</span>
              </div>
            ) : (
              <span className="text-[12.5px] font-medium text-[#1A1A2E]">{items[0].title}</span>
            )}
            <p className="text-[11px] text-gray-400 mt-0.5">{items[0].subtitle}</p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-[11px] text-gray-400">{items[0].timeAgo}</span>
            {items[0].needsFollowUp && !items[0].done && (
              <span className="flex items-center gap-1 text-[10px] font-bold text-amber-600 bg-amber-50 border border-amber-100 px-1.5 py-0.5 rounded-full">
                <AlertCircle className="w-2.5 h-2.5" />
                ติดตาม
              </span>
            )}
            {items[0].done && (
              <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded-full">
                <CheckCircle2 className="w-2.5 h-2.5" />
                เสร็จ
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

interface MyDashboardPageProps {
  onBack: () => void;
}

export default function MyDashboardPage({ onBack }: MyDashboardPageProps) {
  const [dateRange, setDateRange] = useState("7d");
  const [jobFilter, setJobFilter] = useState("ทุกตำแหน่ง");
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateRef | null>(null);

  // Filter activities
  const filtered = ACTIVITIES.filter((a) => {
    if (jobFilter !== "ทุกตำแหน่ง" && a.jobTitle !== jobFilter) return false;
    if (dateRange === "7d") return true;
    if (dateRange === "30d") return true;
    return true;
  });

  // Group by date
  const dateGroupOrder = ["วันนี้", "เมื่อวาน", "2 วันที่แล้ว"];
  const dateGroups: GroupedActivities = dateGroupOrder
    .map((g) => ({ dateGroup: g, items: filtered.filter((a) => a.dateGroup === g) }))
    .filter((g) => g.items.length > 0);

  const followUpCount = filtered.filter((a) => a.needsFollowUp && !a.done).length;
  const doneCount = filtered.filter((a) => a.done).length;
  const highCount = SUGGESTIONS.filter((s) => s.priority === "high").length;

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-6">
      {/* Page header */}
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0DC2FF] to-[#127EE3] flex items-center justify-center text-white text-[16px] font-bold shadow-sm">
            อ
          </div>
          <div>
            <h1 className="text-[20px] font-bold text-[#1A1A2E] leading-tight">อลิสา สุขใจ</h1>
            <p className="text-[12px] text-gray-400">HR Manager · TechVibe Solutions</p>
          </div>
        </div>
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-[12.5px] text-gray-400 hover:text-[#127EE3] transition-colors mt-2"
        >
          <X className="w-3.5 h-3.5" />
          ปิด
        </button>
      </div>

      {/* Stat chips */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        {[
          { icon: TrendingUp, color: "text-[#127EE3]", bg: "bg-[#127EE3]/10", val: filtered.length, label: "กิจกรรมทั้งหมด", border: "border-gray-100" },
          { icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50", val: doneCount, label: "จัดการแล้ว", border: "border-gray-100" },
          { icon: AlertCircle, color: "text-amber-500", bg: "bg-amber-50", val: followUpCount, label: "รอติดตาม", border: "border-amber-100" },
          { icon: Zap, color: "text-red-400", bg: "bg-red-50", val: highCount, label: "เร่งด่วน", border: "border-red-100" },
        ].map((s) => (
          <div key={s.label} className={`bg-white rounded-2xl border ${s.border} shadow-sm px-4 py-3 flex items-center gap-3`}>
            <div className={`w-8 h-8 rounded-lg ${s.bg} flex items-center justify-center flex-shrink-0`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <div>
              <p className="text-[20px] font-bold text-[#1A1A2E] leading-none">{s.val}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-5 flex-wrap">
        <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-sm">
          <Clock className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-[12px] text-gray-400">ช่วงเวลา:</span>
          <div className="flex items-center gap-1 ml-1">
            {DATE_OPTIONS.map((d) => (
              <button
                key={d.value}
                onClick={() => setDateRange(d.value)}
                className={`text-[12px] font-medium px-2.5 py-1 rounded-lg transition-colors ${dateRange === d.value ? "bg-[#127EE3] text-white" : "text-gray-500 hover:bg-gray-50"}`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-sm">
          <Briefcase className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-[12px] text-gray-400">ตำแหน่ง:</span>
          <select
            value={jobFilter}
            onChange={(e) => setJobFilter(e.target.value)}
            className="text-[12px] font-medium text-[#1A1A2E] bg-transparent border-none outline-none ml-1 cursor-pointer"
          >
            {JOB_OPTIONS.map((j) => (
              <option key={j} value={j}>{j}</option>
            ))}
          </select>
        </div>
        {(jobFilter !== "ทุกตำแหน่ง" || dateRange !== "7d") && (
          <button
            onClick={() => { setJobFilter("ทุกตำแหน่ง"); setDateRange("7d"); }}
            className="text-[11.5px] text-gray-400 hover:text-red-400 transition-colors flex items-center gap-1"
          >
            <X className="w-3 h-3" />
            ล้าง filter
          </button>
        )}
      </div>

      {/* Main 2-col grid */}
      <div className="grid grid-cols-[1fr_360px] gap-5 items-start">

        {/* LEFT — Grouped activity by date then by type */}
        <div className="flex flex-col gap-5">
          {dateGroups.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex items-center justify-center py-16 text-gray-400 text-[13px]">
              ไม่มีกิจกรรมในช่วงเวลาที่เลือก
            </div>
          ) : (
            dateGroups.map(({ dateGroup, items }) => {
              const typeGroups = groupByType(items);
              return (
                <div key={dateGroup} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  {/* Date header */}
                  <div className="flex items-center gap-3 px-5 py-3.5 border-b border-gray-50">
                    <Calendar className="w-4 h-4 text-[#127EE3]" />
                    <h3 className="text-[13px] font-bold text-[#1A1A2E]">{dateGroup}</h3>
                    <span className="text-[11px] text-gray-400">{items.length} กิจกรรม</span>
                  </div>
                  {/* Type groups */}
                  <div className="p-4 flex flex-col gap-3">
                    {typeGroups.map((g) => (
                      <ActivityGroupBlock
                        key={g.type}
                        type={g.type}
                        label={g.label}
                        items={g.items}
                        onCandidateClick={setSelectedCandidate}
                      />
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* RIGHT — AI Suggestions */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm sticky top-6">
          <div className="flex items-center gap-2.5 px-5 py-4 border-b border-gray-50">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#127EE3] to-[#0DC2FF] flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <div>
              <h2 className="text-[13px] font-bold text-[#1A1A2E] leading-none">AI แนะนำให้ทำต่อ</h2>
              <p className="text-[10.5px] text-gray-400 mt-0.5">วิเคราะห์จากกิจกรรมและสถานะงาน</p>
            </div>
          </div>

          <div className="p-4 flex flex-col gap-2.5">
            {SUGGESTIONS.map((s) => {
              const Icon = s.icon;
              const pStyle = PRIORITY_STYLE[s.priority];
              return (
                <div
                  key={s.id}
                  className="group p-3.5 rounded-xl border border-gray-100 hover:border-[#127EE3]/30 hover:bg-[#127EE3]/[0.02] transition-all cursor-pointer"
                >
                  <div className="flex items-start gap-2.5">
                    <div className={`w-1.5 h-1.5 rounded-full ${pStyle.dot} mt-2 flex-shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <p className="text-[12.5px] font-semibold text-[#1A1A2E] leading-snug">{s.title}</p>
                        <span className={`text-[9.5px] font-bold border px-1.5 py-0.5 rounded-full flex-shrink-0 ${pStyle.badge}`}>
                          {PRIORITY_LABEL[s.priority]}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-gray-500 leading-relaxed">{s.description}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-[10px] text-gray-400 bg-gray-50 border border-gray-100 px-1.5 py-0.5 rounded-full">
                          {s.tag}
                        </span>
                        <button className="flex items-center gap-1 text-[11.5px] font-semibold text-[#127EE3] opacity-0 group-hover:opacity-100 transition-opacity">
                          {s.action}
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Candidate drawer */}
      {selectedCandidate && (
        <CandidateDrawer
          candidate={selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
        />
      )}
    </div>
  );
}
