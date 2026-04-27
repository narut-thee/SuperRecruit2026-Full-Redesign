import { useState } from "react";
import {
  Plus,
  Search,
  Sparkles,
  MapPin,
  Briefcase,
  Clock,
  Eye,
  EyeOff,
  Pencil,
  Trash2,
  MoreHorizontal,
  ChevronDown,
  X,
  CheckCircle2,
  XCircle,
  FileText,
  Users,
  ArrowUpDown,
  DollarSign,
  AlertCircle,
  Send,
  ChevronRight,
  Zap,
  LayoutGrid,
  List,
  BookmarkCheck,
  UserCheck,
  Calendar,
} from "lucide-react";
import type { JobRow, JobStatus } from "../data/jobs";

interface ManageJobsPageProps {
  jobs: JobRow[];
  onJobStatusChange: (id: string, status: JobStatus) => void;
  onCreateJob: () => void;
  onViewTopPicks: () => void;
}

type Period = "7d" | "30d" | "90d" | "all";

const PERIOD_OPTIONS: { key: Period; label: string }[] = [
  { key: "7d", label: "7 วัน" },
  { key: "30d", label: "30 วัน" },
  { key: "90d", label: "90 วัน" },
  { key: "all", label: "ทั้งหมด" },
];

const STATUS_CONFIG: Record<JobStatus, { label: string; color: string; icon: React.ReactNode }> = {
  online: {
    label: "ออนไลน์",
    color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    icon: <CheckCircle2 className="w-3.5 h-3.5" />,
  },
  offline: {
    label: "ออฟไลน์",
    color: "bg-gray-100 text-gray-500 border-gray-200",
    icon: <XCircle className="w-3.5 h-3.5" />,
  },
  draft: {
    label: "ร่าง",
    color: "bg-[#0DC2FF]/10 text-[#127EE3] border-[#0DC2FF]/30",
    icon: <FileText className="w-3.5 h-3.5" />,
  },
};

function DayTag({ days }: { days: number }) {
  const isNew = days <= 3;
  const isRecent = days <= 7;
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
        isNew
          ? "bg-emerald-50 text-emerald-600"
          : isRecent
          ? "bg-[#0DC2FF]/10 text-[#0891b2]"
          : "bg-gray-100 text-gray-500"
      }`}
    >
      {days === 1 ? "วันนี้" : `${days} วัน`}
    </span>
  );
}

function StatusBadge({ status }: { status: JobStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-semibold border ${cfg.color}`}>
      {cfg.icon}
      {cfg.label}
    </span>
  );
}

function ActionMenu({
  job,
  onStatusChange,
  onClose,
}: {
  job: JobRow;
  onStatusChange: (id: string, status: JobStatus) => void;
  onClose: () => void;
}) {
  const actions: { label: string; status?: JobStatus; icon: React.ReactNode; danger?: boolean }[] = [
    { label: "แก้ไขประกาศ", icon: <Pencil className="w-3.5 h-3.5" /> },
    ...(job.status !== "online"
      ? [{ label: "เผยแพร่ออนไลน์", status: "online" as JobStatus, icon: <Eye className="w-3.5 h-3.5" /> }]
      : []),
    ...(job.status === "online"
      ? [{ label: "นำลงออฟไลน์", status: "offline" as JobStatus, icon: <EyeOff className="w-3.5 h-3.5" /> }]
      : []),
    { label: "ลบประกาศ", icon: <Trash2 className="w-3.5 h-3.5" />, danger: true },
  ];

  return (
    <div className="absolute right-0 top-8 z-30 w-48 bg-white rounded-xl border border-gray-100 shadow-xl py-1.5 overflow-hidden">
      {actions.map((a, i) => (
        <button
          key={i}
          onClick={() => {
            if (a.status) onStatusChange(job.id, a.status);
            onClose();
          }}
          className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] font-medium transition-colors ${
            a.danger
              ? "text-red-500 hover:bg-red-50"
              : "text-gray-600 hover:bg-gray-50 hover:text-[#1A1A2E]"
          }`}
        >
          {a.icon}
          {a.label}
        </button>
      ))}
    </div>
  );
}

function TopPicksNudge({ topPicks, onViewTopPicks }: { topPicks: number; onViewTopPicks: () => void }) {
  return (
    <div className="mt-3 rounded-xl bg-gradient-to-r from-[#0DC2FF]/8 to-[#127EE3]/10 border border-[#0DC2FF]/20 p-3">
      <div className="flex items-start gap-2.5">
        <div className="w-7 h-7 rounded-lg bg-[#127EE3] flex items-center justify-center flex-shrink-0 mt-0.5">
          <Zap className="w-3.5 h-3.5 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[12px] font-bold text-[#127EE3] mb-0.5">
            ไม่ต้องรอให้เค้า apply มาเอง
          </p>
          <p className="text-[11.5px] text-gray-500 leading-relaxed">
            Top Picks <span className="font-semibold text-[#1A1A2E]">{topPicks} คน</span> ถูก AI คัดมาแล้ว
            — ส่ง invite ให้เค้าได้ทันที ไม่ต้องรอ
          </p>
        </div>
      </div>
      <button
        onClick={onViewTopPicks}
        className="mt-2.5 w-full flex items-center justify-center gap-1.5 py-2 bg-[#127EE3] hover:bg-[#0f6bc7] text-white text-[12px] font-bold rounded-lg transition-colors"
      >
        <Send className="w-3 h-3" />
        ส่ง invite ให้ Top Picks
        <ChevronRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

// Grid card (existing card view)
function JobCard({
  job,
  onStatusChange,
  onViewTopPicks,
}: {
  job: JobRow;
  onStatusChange: (id: string, status: JobStatus) => void;
  onViewTopPicks: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isOffline = job.status === "offline";

  return (
    <div className={`bg-white rounded-xl border transition-all hover:shadow-sm relative overflow-hidden ${
      isOffline ? "border-gray-100 opacity-60" : "border-gray-100"
    }`}>
      {/* top accent for online jobs */}
      {job.status === "online" && <div className="h-0.5 bg-emerald-400 w-full" />}

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              <StatusBadge status={job.status} />
              <DayTag days={job.daysOnline} />
            </div>
            <h3 className={`text-[15px] font-semibold leading-snug ${isOffline ? "text-gray-500" : "text-[#1A1A2E]"}`}>{job.title}</h3>
            <div className="flex items-center gap-3 mt-1 flex-wrap">
              <span className="flex items-center gap-1 text-[12px] text-gray-400">
                <MapPin className="w-3 h-3" />
                {job.location}
              </span>
              <span className="flex items-center gap-1 text-[12px] text-gray-400">
                <Briefcase className="w-3 h-3" />
                {job.type}
              </span>
              {job.salary && (
                <span className="flex items-center gap-1 text-[12px] text-emerald-600 font-medium">
                  <DollarSign className="w-3 h-3" />
                  {job.salary}
                </span>
              )}
            </div>
          </div>

          <div className="relative flex-shrink-0">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-20" onClick={() => setMenuOpen(false)} />
                <ActionMenu job={job} onStatusChange={onStatusChange} onClose={() => setMenuOpen(false)} />
              </>
            )}
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-2">
          <div
            onClick={job.topPicks > 0 ? onViewTopPicks : undefined}
            className={`rounded-lg p-3 text-center transition-all border ${
              job.topPicks > 0
                ? "bg-[#EEF6FF] border-[#0DC2FF]/15 cursor-pointer hover:bg-[#E0EEFF]"
                : "bg-gray-50 border-gray-100"
            }`}
          >
            <div className="flex items-center justify-center gap-1 mb-1">
              <Sparkles className="w-3 h-3 text-[#0DC2FF]" />
              <span className="text-[9.5px] font-bold text-[#0DC2FF] uppercase tracking-wide">Top Picks</span>
            </div>
            <p className={`text-[20px] font-black leading-none ${job.topPicks > 0 ? "text-[#127EE3]" : "text-gray-300"}`}>{job.topPicks}</p>
            {job.topPicksNew ? (
              <p className="text-[10px] text-[#0DC2FF] font-semibold mt-0.5">+{job.topPicksNew} ใหม่</p>
            ) : null}
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-lg p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Users className="w-3 h-3 text-gray-400" />
              <span className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wide">สมัคร</span>
            </div>
            <p className={`text-[20px] font-black leading-none ${job.applicants > 0 ? "text-[#1A1A2E]" : "text-gray-300"}`}>{job.applicants}</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-lg p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <BookmarkCheck className="w-3 h-3 text-gray-400" />
              <span className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wide">Short</span>
            </div>
            <p className={`text-[20px] font-black leading-none ${(job.shortlist ?? 0) > 0 ? "text-emerald-600" : "text-gray-300"}`}>
              {job.shortlist ?? 0}
            </p>
          </div>
        </div>

        {job.status === "online" && job.topPicks > 0 && (
          <TopPicksNudge topPicks={job.topPicks} onViewTopPicks={onViewTopPicks} />
        )}

        <div className="flex items-center gap-2 pt-3 mt-3 border-t border-gray-100">
          {job.status === "online" ? (
            <button
              onClick={() => onStatusChange(job.id, "offline")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-[12px] font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700 transition-all"
            >
              <EyeOff className="w-3.5 h-3.5" />
              นำลงออฟไลน์
            </button>
          ) : (
            <button
              onClick={() => onStatusChange(job.id, "online")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-200 text-[12px] font-medium text-emerald-600 hover:bg-emerald-50 transition-all"
            >
              <Eye className="w-3.5 h-3.5" />
              เผยแพร่ออนไลน์
            </button>
          )}
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-[12px] font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700 transition-all">
            <Pencil className="w-3.5 h-3.5" />
            แก้ไข
          </button>
        </div>
      </div>
    </div>
  );
}

// List row
function JobListRow({
  job,
  onStatusChange,
  onViewTopPicks,
}: {
  job: JobRow;
  onStatusChange: (id: string, status: JobStatus) => void;
  onViewTopPicks: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isOffline = job.status === "offline";

  return (
    <div className={`border-b border-gray-100 last:border-0 hover:bg-gray-50/60 transition-colors relative ${isOffline ? "opacity-55" : ""}`}>
      <div className="flex items-center gap-4 px-5 py-3.5">
        {/* Status indicator */}
        <div className="flex-shrink-0 flex items-center gap-2">
          <div className={`w-1.5 h-8 rounded-full flex-shrink-0 ${
            job.status === "online" ? "bg-emerald-400" : job.status === "draft" ? "bg-[#0DC2FF]" : "bg-gray-200"
          }`} />
        </div>

        {/* Title + meta */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
            <span className={`text-[14px] font-semibold truncate ${isOffline ? "text-gray-500" : "text-[#1A1A2E]"}`}>{job.title}</span>
            <StatusBadge status={job.status} />
            <DayTag days={job.daysOnline} />
            {job.searchNote && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-[10.5px] font-semibold text-amber-600 flex-shrink-0">
                <Search className="w-2.5 h-2.5" />
                {job.searchNote.split(" — ")[0]}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="flex items-center gap-1 text-[11.5px] text-gray-400">
              <MapPin className="w-3 h-3" />
              {job.location}
            </span>
            <span className="flex items-center gap-1 text-[11.5px] text-gray-400">
              <Briefcase className="w-3 h-3" />
              {job.type}
            </span>
            {job.salary && (
              <span className="flex items-center gap-1 text-[11.5px] text-emerald-600 font-medium">
                <DollarSign className="w-3 h-3" />
                {job.salary}
              </span>
            )}
          </div>
        </div>

        {/* Metrics */}
        <div className="flex items-center gap-px flex-shrink-0 border border-gray-100 rounded-xl overflow-hidden">
          {/* Top Picks */}
          <button
            onClick={job.topPicks > 0 ? onViewTopPicks : undefined}
            className={`flex flex-col items-center justify-center w-20 h-[52px] transition-all border-r border-gray-100 ${
              job.topPicks > 0 ? "bg-[#EEF6FF] hover:bg-[#E0EEFF] cursor-pointer" : "bg-gray-50 cursor-default"
            }`}
          >
            <div className="flex items-center gap-0.5 mb-0.5">
              <Sparkles className="w-2.5 h-2.5 text-[#0DC2FF]" />
              <span className="text-[9px] font-bold text-[#0DC2FF] uppercase tracking-wide">Top Picks</span>
            </div>
            <span className={`text-[15px] font-black leading-none ${job.topPicks > 0 ? "text-[#127EE3]" : "text-gray-300"}`}>
              {job.topPicks}
            </span>
          </button>

          {/* Applicants */}
          <div className="flex flex-col items-center justify-center w-20 h-[52px] bg-gray-50 border-r border-gray-100">
            <div className="flex items-center gap-0.5 mb-0.5">
              <Users className="w-2.5 h-2.5 text-gray-400" />
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">สมัคร</span>
            </div>
            <span className={`text-[15px] font-black leading-none ${job.applicants > 0 ? "text-[#1A1A2E]" : "text-gray-300"}`}>
              {job.applicants}
            </span>
          </div>

          {/* Shortlist */}
          <div className="flex flex-col items-center justify-center w-20 h-[52px] bg-gray-50 border-r border-gray-100">
            <div className="flex items-center gap-0.5 mb-0.5">
              <BookmarkCheck className="w-2.5 h-2.5 text-gray-400" />
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">Short</span>
            </div>
            <span className={`text-[15px] font-black leading-none ${(job.shortlist ?? 0) > 0 ? "text-emerald-600" : "text-gray-300"}`}>
              {job.shortlist ?? 0}
            </span>
          </div>

          {/* Hired */}
          <div className="flex flex-col items-center justify-center w-20 h-[52px] bg-gray-50">
            <div className="flex items-center gap-0.5 mb-0.5">
              <UserCheck className="w-2.5 h-2.5 text-gray-400" />
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">รับเข้า</span>
            </div>
            <span className={`text-[15px] font-black leading-none ${(job.hired ?? 0) > 0 ? "text-[#127EE3]" : "text-gray-300"}`}>
              {job.hired ?? 0}
            </span>
          </div>
        </div>

        {/* Quick actions + menu */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {job.status === "online" ? (
            <button
              onClick={() => onStatusChange(job.id, "offline")}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-gray-200 text-[11.5px] font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700 transition-all"
            >
              <EyeOff className="w-3 h-3" />
              นำลง
            </button>
          ) : (
            <button
              onClick={() => onStatusChange(job.id, "online")}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-emerald-200 text-[11.5px] font-medium text-emerald-600 hover:bg-emerald-50 transition-all"
            >
              <Eye className="w-3 h-3" />
              เผยแพร่
            </button>
          )}
          <div className="relative">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-[#1A1A2E] transition-colors"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-20" onClick={() => setMenuOpen(false)} />
                <ActionMenu job={job} onStatusChange={onStatusChange} onClose={() => setMenuOpen(false)} />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const STATUS_FILTER_OPTIONS: { key: JobStatus | "all"; label: string }[] = [
  { key: "all", label: "ทั้งหมด" },
  { key: "online", label: "ออนไลน์" },
  { key: "offline", label: "ออฟไลน์" },
  { key: "draft", label: "ร่าง" },
];

export default function ManageJobsPage({ jobs, onJobStatusChange, onCreateJob, onViewTopPicks }: ManageJobsPageProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<JobStatus | "all">("all");
  const [channelFilter, setChannelFilter] = useState<"all" | "online" | "search" | "jobfair">("all");
  const [sortBy, setSortBy] = useState<"daysOnline" | "topPicks" | "applicants">("daysOnline");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [period, setPeriod] = useState<Period>("30d");

  const filtered = jobs
    .filter((j) => {
      if (statusFilter !== "all" && j.status !== statusFilter) return false;
      if (channelFilter !== "all" && j.channel !== channelFilter) return false;
      if (search && !j.title.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "topPicks") return b.topPicks - a.topPicks;
      if (sortBy === "applicants") return b.applicants - a.applicants;
      return a.daysOnline - b.daysOnline;
    });

  // Period multiplier for demo purposes (simulating historical data)
  const periodMultiplier = period === "7d" ? 0.25 : period === "30d" ? 1 : period === "90d" ? 2.8 : 3.5;
  const round = (n: number) => Math.round(n * periodMultiplier);

  const totalOnline = jobs.filter((j) => j.status === "online").length;
  const totalSearchJobs = jobs.filter((j) => j.channel === "search").length;
  const totalApplicants = round(jobs.reduce((s, j) => s + j.applicants, 0));
  const totalShortlist = round(jobs.reduce((s, j) => s + (j.shortlist ?? 0), 0));
  const totalHired = round(jobs.reduce((s, j) => s + (j.hired ?? 0), 0));

  const statCards = [
    {
      label: "ประกาศออนไลน์",
      value: totalOnline,
      icon: <Eye className="w-4.5 h-4.5 text-[#127EE3]" />,
      color: "bg-[#127EE3]/10 text-[#127EE3]",
      note: `${jobs.length} ทั้งหมด`,
      noPeriod: true,
    },
    {
      label: "ค้นหาเชิงรุก",
      value: totalSearchJobs,
      icon: <Zap className="w-4.5 h-4.5 text-amber-500" />,
      color: "bg-amber-50 text-amber-500",
      note: "ตำแหน่ง Active Search",
      noPeriod: true,
    },
    {
      label: "สมัครเอง",
      value: totalApplicants,
      icon: <Users className="w-4.5 h-4.5 text-emerald-500" />,
      color: "bg-emerald-50 text-emerald-500",
      note: `ใน ${period === "all" ? "ทุกช่วง" : period}`,
    },
    {
      label: "ชอร์ตลิสต์",
      value: totalShortlist,
      icon: <BookmarkCheck className="w-4.5 h-4.5 text-[#0DC2FF]" />,
      color: "bg-[#0DC2FF]/10 text-[#0DC2FF]",
      note: `ใน ${period === "all" ? "ทุกช่วง" : period}`,
    },
    {
      label: "รับเข้าทำงาน",
      value: totalHired,
      icon: <UserCheck className="w-4.5 h-4.5 text-violet-500 hidden" />,
      iconNode: <UserCheck className="w-[18px] h-[18px] text-rose-500" />,
      color: "bg-rose-50 text-rose-500",
      note: `ใน ${period === "all" ? "ทุกช่วง" : period}`,
    },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F0F2F5]">
      <div className="max-w-screen-xl mx-auto px-6 py-6">
        {/* Page header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-[12px] font-bold text-[#0DC2FF] uppercase tracking-widest mb-0.5">Super Recruit</p>
            <h1 className="text-[22px] font-bold text-[#1A1A2E]">จัดการประกาศงาน</h1>
            <p className="text-[13px] text-gray-400 mt-0.5">
              {totalOnline} ประกาศออนไลน์ · {jobs.length} ทั้งหมด
            </p>
          </div>
          <button
            onClick={onCreateJob}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#127EE3] text-white text-[14px] font-semibold rounded-xl hover:bg-[#0f6bc7] transition-colors shadow-md shadow-[#127EE3]/20"
          >
            <Plus className="w-4 h-4" />
            สร้างประกาศใหม่
          </button>
        </div>

        {/* Stats section */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 mb-4">
          {/* Period selector */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span className="text-[13px] font-semibold text-gray-500">ภาพรวมการสรรหา</span>
            </div>
            <div className="flex items-center gap-1 p-1 bg-[#F0F2F5] rounded-xl">
              {PERIOD_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setPeriod(opt.key)}
                  className={`px-3 py-1 rounded-lg text-[12px] font-medium transition-all ${
                    period === opt.key
                      ? "bg-white text-[#127EE3] shadow-sm font-semibold"
                      : "text-gray-500 hover:text-[#1A1A2E]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-5 gap-3">
            {statCards.map((s, i) => (
              <div key={i} className="rounded-xl border border-gray-100 p-4">
                <div className="flex items-center gap-2 mb-2.5">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${s.color}`}>
                    {s.iconNode ?? s.icon}
                  </div>
                  <span className="text-[12px] text-gray-500 font-medium leading-tight">{s.label}</span>
                </div>
                <p className="text-[26px] font-black text-[#1A1A2E] leading-none mb-1">{s.value}</p>
                <p className="text-[11px] text-gray-400">{s.noPeriod ? s.note : s.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Filter bar */}
        <div className="bg-white rounded-xl border border-gray-100 px-4 py-3 mb-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ค้นหาตำแหน่งงาน..."
              className="w-full pl-9 pr-3 py-2 text-[13.5px] bg-[#F0F2F5] rounded-xl border border-transparent focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all placeholder:text-gray-400"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                <X className="w-3.5 h-3.5 text-gray-400" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-[#F0F2F5] rounded-xl">
            {STATUS_FILTER_OPTIONS.map((opt) => {
              const count = opt.key === "all" ? jobs.length : jobs.filter((j) => j.status === opt.key).length;
              return (
                <button
                  key={opt.key}
                  onClick={() => setStatusFilter(opt.key)}
                  className={`px-3 py-1.5 rounded-lg text-[12.5px] font-medium transition-all ${
                    statusFilter === opt.key
                      ? "bg-white text-[#127EE3] shadow-sm font-semibold"
                      : "text-gray-500 hover:text-[#1A1A2E]"
                  }`}
                >
                  {opt.label}
                  {count > 0 && (
                    <span className={`ml-1.5 text-[10.5px] font-bold ${statusFilter === opt.key ? "text-[#127EE3]" : "text-gray-400"}`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Channel filter */}
          <div className="relative">
            <select
              value={channelFilter}
              onChange={(e) => setChannelFilter(e.target.value as typeof channelFilter)}
              className="appearance-none bg-[#F0F2F5] border border-transparent rounded-xl pl-3 pr-8 py-2 text-[12.5px] font-medium text-gray-600 focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all cursor-pointer"
            >
              <option value="all">ทุกช่องทาง</option>
              <option value="online">ประกาศออนไลน์</option>
              <option value="search">ค้นหาเชิงรุก</option>
              <option value="jobfair">Job Fair</option>
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-[12.5px] text-gray-500">
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>เรียงตาม</span>
            </div>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="appearance-none bg-[#F0F2F5] border border-transparent rounded-xl pl-3 pr-8 py-2 text-[12.5px] font-medium text-gray-600 focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all cursor-pointer"
              >
                <option value="daysOnline">วันที่ประกาศ</option>
                <option value="topPicks">Top Picks</option>
                <option value="applicants">ผู้สมัคร</option>
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* View toggle */}
          <div className="flex items-center gap-0.5 p-1 bg-[#F0F2F5] rounded-xl ml-auto">
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition-all ${viewMode === "list" ? "bg-white text-[#127EE3] shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-all ${viewMode === "grid" ? "bg-white text-[#127EE3] shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Job list / grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-gray-100">
            <div className="w-14 h-14 rounded-2xl bg-[#F0F2F5] flex items-center justify-center mb-3">
              <AlertCircle className="w-6 h-6 text-gray-300" />
            </div>
            <p className="text-[15px] font-semibold text-gray-400 mb-1">ไม่พบประกาศงาน</p>
            <p className="text-[13px] text-gray-400">ลองปรับ filter หรือสร้างประกาศใหม่</p>
            <button
              onClick={onCreateJob}
              className="mt-4 flex items-center gap-2 px-5 py-2.5 bg-[#127EE3] text-white text-[13.5px] font-semibold rounded-xl hover:bg-[#0f6bc7] transition-colors"
            >
              <Plus className="w-4 h-4" />
              สร้างประกาศใหม่
            </button>
          </div>
        ) : viewMode === "list" ? (
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            {/* List header */}
            <div className="flex items-center gap-4 px-5 py-2 border-b border-gray-100 bg-gray-50/80">
              <div className="w-4 flex-shrink-0" />
              <div className="flex-1 text-[10.5px] font-bold text-gray-400 uppercase tracking-wider">ตำแหน่งงาน</div>
              <div className="flex items-center flex-shrink-0" style={{ width: "calc(4 * 80px)" }}>
                {["Top Picks", "สมัคร", "Shortlist", "รับเข้า"].map((label) => (
                  <div key={label} className="w-20 text-center text-[10.5px] font-bold text-gray-400 uppercase tracking-wider">
                    {label}
                  </div>
                ))}
              </div>
              <div className="flex-shrink-0" style={{ width: "calc(2.5rem + 6.5rem)" }} />
            </div>
            {filtered.map((job) => (
              <JobListRow
                key={job.id}
                job={job}
                onStatusChange={onJobStatusChange}
                onViewTopPicks={onViewTopPicks}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                onStatusChange={onJobStatusChange}
                onViewTopPicks={onViewTopPicks}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
