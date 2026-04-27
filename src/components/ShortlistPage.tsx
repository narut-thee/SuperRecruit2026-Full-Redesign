import { useState } from "react";
import {
  ArrowLeft, Search, Star, Briefcase, MapPin, Clock,
  Circle, Mail, MessageCircle, Send, Award, AlertCircle, UserCheck, Sparkles, Users
} from "lucide-react";
import type { ShortlistCandidate, PipelineStage } from "../data/applicants";
import {
  mockShortlistByJob, PIPELINE_STAGES,
  SOURCE_LABELS_SEARCH, SOURCE_COLORS_SEARCH
} from "../data/applicants";
import ApplicantDetailPanel from "./ApplicantDetailPanel";
import type { ApplicantRow } from "../data/applicants";

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 90
      ? "bg-emerald-50 text-emerald-600 border-emerald-200"
      : score >= 80
      ? "bg-blue-50 text-blue-600 border-blue-200"
      : "bg-amber-50 text-amber-600 border-amber-200";
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11.5px] font-bold border ${color}`}>
      <Star className="w-2.5 h-2.5 fill-current" />
      {score}%
    </span>
  );
}

function StageBadge({ stage }: { stage: PipelineStage }) {
  const cfg = PIPELINE_STAGES.find((s) => s.key === stage)!;
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${cfg.bg} ${cfg.color}`}>
      {cfg.label}
    </span>
  );
}

function toApplicantRow(c: ShortlistCandidate): ApplicantRow {
  return {
    id: c.id,
    name: c.name,
    initials: c.initials,
    avatarColor: c.avatarColor,
    currentTitle: c.currentTitle,
    currentCompany: c.currentCompany,
    experience: c.experience,
    education: c.education,
    location: c.location,
    salaryExpect: c.salaryExpect,
    appliedAt: c.addedAt,
    source: c.source === "headhunt" ? "direct" : c.source === "refer" ? "refer" : "linkedin",
    stage: c.stage,
    matchScore: c.matchScore,
    aiSummary: c.aiSummary,
    strengths: c.strengths,
    concerns: c.concerns,
    skills: c.skills,
    note: c.note,
    interviewDate: c.interviewDate,
    offerAmount: c.offerAmount,
    isRead: c.isRead,
  };
}

const STAGE_FILTER_OPTIONS: { key: PipelineStage | "all"; label: string }[] = [
  { key: "all", label: "ทั้งหมด" },
  { key: "new", label: "ใหม่" },
  { key: "approached", label: "Approached" },
  { key: "interview_1", label: "สัมภาษณ์" },
  { key: "offer", label: "Offer" },
  { key: "hired", label: "รับเข้าทำงาน" },
  { key: "rejected", label: "ไม่ผ่าน" },
];

interface ShortlistPageProps {
  jobId: string;
  jobTitle: string;
  onBack: () => void;
}

export default function ShortlistPage({ jobId, jobTitle, onBack }: ShortlistPageProps) {
  const [stageFilter, setStageFilter] = useState<PipelineStage | "all">("all");
  const [sourceFilter, setSourceFilter] = useState<"all" | "top_pick" | "self_apply">("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<ShortlistCandidate | null>(null);
  const [candidates, setCandidates] = useState<ShortlistCandidate[]>(
    mockShortlistByJob[jobId] ?? []
  );

  const isOnlineJob = !["s1", "s2", "s3", "j9", "j10", "j11"].includes(jobId);

  const filtered = candidates.filter((c) => {
    if (stageFilter !== "all" && c.stage !== stageFilter) return false;
    if (isOnlineJob && sourceFilter !== "all" && c.source !== sourceFilter) return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.currentTitle.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const stageStats = PIPELINE_STAGES.reduce((acc, s) => {
    acc[s.key] = candidates.filter((c) => c.stage === s.key).length;
    return acc;
  }, {} as Record<PipelineStage, number>);

  const unreadCount = candidates.filter((c) => !c.isRead).length;

  const handleStageChange = (candidateId: string, newStage: PipelineStage) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === candidateId ? { ...c, stage: newStage } : c))
    );
    if (selected && selected.id === candidateId) {
      setSelected((prev) => prev ? { ...prev, stage: newStage } : prev);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5]">
      <div className="max-w-screen-2xl mx-auto px-6 py-6">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-xl bg-white border border-gray-100 flex items-center justify-center hover:border-[#127EE3] hover:text-[#127EE3] transition-all"
          >
            <ArrowLeft className="w-4.5 h-4.5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <p className="text-[12px] font-bold text-emerald-600 uppercase tracking-widest">Shortlist</p>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[11px] font-bold">
                  {unreadCount} ใหม่
                </span>
              )}
            </div>
            <h1 className="text-[22px] font-bold text-[#1A1A2E]">{jobTitle}</h1>
            <p className="text-[13px] text-gray-400">
              {candidates.length} คนใน Shortlist · {(stageStats.interview_1 ?? 0) + (stageStats.interview_2 ?? 0)} สัมภาษณ์ · {stageStats.offer ?? 0} Offer
            </p>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-3 mb-5">
          {[
            { label: "Shortlist ใหม่", key: "new" as PipelineStage, icon: <Circle className="w-4 h-4 text-gray-500" />, color: "text-gray-600" },
            { label: "Approached", key: "approached" as PipelineStage, icon: <Mail className="w-4 h-4 text-[#0DC2FF]" />, color: "text-[#0277a8]" },
            { label: "สัมภาษณ์", key: "interview_1" as PipelineStage, icon: <MessageCircle className="w-4 h-4 text-amber-500" />, color: "text-amber-600" },
            { label: "ส่ง Offer", key: "offer" as PipelineStage, icon: <Send className="w-4 h-4 text-emerald-500" />, color: "text-emerald-600" },
            { label: "รับเข้าทำงาน", key: "hired" as PipelineStage, icon: <Award className="w-4 h-4 text-emerald-600" />, color: "text-emerald-700" },
          ].map((s) => (
            <button
              key={s.key}
              onClick={() => setStageFilter(stageFilter === s.key ? "all" : s.key)}
              className={`bg-white rounded-xl border p-4 text-left transition-all ${
                stageFilter === s.key ? "border-emerald-400" : "border-gray-100 hover:border-gray-200"
              }`}
            >
              <div className="flex items-center gap-2 mb-1.5">
                {s.icon}
                <span className="text-[11.5px] font-semibold text-gray-400 uppercase tracking-wide">{s.label}</span>
              </div>
              <p className={`text-[24px] font-black leading-none ${s.color}`}>
                {s.key === "interview_1"
                  ? (stageStats.interview_1 ?? 0) + (stageStats.interview_2 ?? 0)
                  : stageStats[s.key] ?? 0}
              </p>
            </button>
          ))}
        </div>

        {selected && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            />
            <div className="relative w-[860px] max-w-[92vw] h-full bg-white shadow-2xl flex flex-col animate-slide-in-right overflow-hidden">
              <ApplicantDetailPanel
                applicant={toApplicantRow(selected)}
                onClose={() => setSelected(null)}
                onStageChange={handleStageChange}
              />
            </div>
          </div>
        )}

        <div className="flex gap-5">
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-xl border border-gray-100 p-3.5 mb-4 flex items-center gap-3 flex-wrap">
              <div className="relative flex-1 min-w-[180px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="ค้นหาชื่อหรือตำแหน่ง..."
                  className="w-full pl-9 pr-3 py-2 text-[13px] bg-[#F0F2F5] rounded-xl border border-transparent focus:outline-none focus:border-emerald-400 focus:bg-white transition-all"
                />
              </div>

              {isOnlineJob && (
                <div className="flex items-center gap-1.5 p-1 bg-[#F0F2F5] rounded-xl">
                  {[
                    { key: "all" as const, label: "ทั้งหมด", count: candidates.length },
                    { key: "top_pick" as const, label: "ค้นหาเชิงรุก", count: candidates.filter((c) => c.source === "top_pick").length },
                    { key: "self_apply" as const, label: "สมัครเอง", count: candidates.filter((c) => c.source === "self_apply").length },
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      onClick={() => setSourceFilter(opt.key)}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[12px] font-medium transition-all ${
                        sourceFilter === opt.key
                          ? "bg-white text-emerald-600 shadow-sm font-semibold"
                          : "text-gray-500 hover:text-[#1A1A2E]"
                      }`}
                    >
                      {opt.key === "top_pick" && <Sparkles className="w-3 h-3" />}
                      {opt.key === "self_apply" && <Users className="w-3 h-3" />}
                      {opt.label}
                      <span className={`text-[10.5px] font-bold ${sourceFilter === opt.key ? "text-emerald-500" : "text-gray-400"}`}>
                        {opt.count}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-1.5 p-1 bg-[#F0F2F5] rounded-xl flex-wrap">
                {STAGE_FILTER_OPTIONS.map((opt) => {
                  const cnt =
                    opt.key === "all"
                      ? filtered.length
                      : opt.key === "interview_1"
                      ? (stageStats.interview_1 ?? 0) + (stageStats.interview_2 ?? 0)
                      : stageStats[opt.key as PipelineStage] ?? 0;
                  return (
                    <button
                      key={opt.key}
                      onClick={() => setStageFilter(opt.key)}
                      className={`px-2.5 py-1.5 rounded-lg text-[12px] font-medium transition-all ${
                        stageFilter === opt.key
                          ? "bg-white text-emerald-600 shadow-sm font-semibold"
                          : "text-gray-500 hover:text-[#1A1A2E]"
                      }`}
                    >
                      {opt.label}
                      <span className={`ml-1 text-[10.5px] font-bold ${stageFilter === opt.key ? "text-emerald-500" : "text-gray-400"}`}>
                        {cnt}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-gray-100">
                <AlertCircle className="w-10 h-10 text-gray-200 mb-3" />
                <p className="text-[14px] font-semibold text-gray-400">ไม่พบข้อมูล Shortlist</p>
                <p className="text-[13px] text-gray-300 mt-1">ยังไม่มีคนใน Shortlist สำหรับตำแหน่งนี้</p>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50">
                {filtered.map((candidate) => (
                  <ShortlistCard
                    key={candidate.id}
                    candidate={candidate}
                    onSelect={() => setSelected(candidate)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ShortlistCard({
  candidate,
  onSelect,
}: {
  candidate: ShortlistCandidate;
  onSelect: () => void;
}) {
  return (
    <div
      onClick={onSelect}
      className={`relative flex items-start gap-4 px-4 py-4 cursor-pointer hover:bg-gray-50/70 transition-colors group first:rounded-t-xl last:rounded-b-xl ${
        !candidate.isRead ? "border-l-[3px] border-l-amber-400 pl-[13px]" : ""
      }`}
    >
      <div className="flex-shrink-0 pt-0.5">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-[12px] font-bold"
          style={{ backgroundColor: candidate.avatarColor }}
        >
          {candidate.initials}
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="text-[14px] font-bold text-[#1A1A2E] leading-snug group-hover:text-amber-700 transition-colors">
                {candidate.name}
              </p>
              {!candidate.isRead && (
                <span className="px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-600 text-[10px] font-bold border border-amber-200">ใหม่</span>
              )}
            </div>
            <p className="text-[12.5px] text-gray-500 mt-0.5 truncate">
              {candidate.currentTitle} · {candidate.currentCompany}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <ScoreBadge score={candidate.matchScore} />
            <StageBadge stage={candidate.stage} />
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap mt-2">
          <span className="flex items-center gap-1 text-[11.5px] text-gray-400">
            <Briefcase className="w-3 h-3" />
            {candidate.experience}
          </span>
          <span className="flex items-center gap-1 text-[11.5px] text-gray-400">
            <MapPin className="w-3 h-3" />
            {candidate.location}
          </span>
          <span className="flex items-center gap-1 text-[11.5px] text-gray-400">
            <Clock className="w-3 h-3" />
            {candidate.addedAt}
          </span>
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${SOURCE_COLORS_SEARCH[candidate.source]}`}>
            <UserCheck className="w-3 h-3" />
            {SOURCE_LABELS_SEARCH[candidate.source]}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap mt-2">
          {candidate.skills.slice(0, 4).map((s) => (
            <span key={s} className="px-2 py-0.5 rounded-full text-[10.5px] font-medium bg-gray-100 text-gray-500">
              {s}
            </span>
          ))}
          <p className="text-[12px] text-gray-400 truncate max-w-[320px]">
            <span className="text-emerald-600 font-semibold">AI: </span>
            {candidate.aiSummary}
          </p>
        </div>
      </div>
    </div>
  );
}
