import { useState, useMemo } from "react";
import {
  BarChart2,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Users,
  Zap,
  ArrowLeft,
  Briefcase,
  Target,
  DollarSign,
  Calendar,
  ChevronRight,
  Info,
  Star,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Sparkles,
  Building2,
  Award,
  Download,
  Filter,
  X,
  ChevronDown,
} from "lucide-react";
import type { JobRow } from "../data/jobs";

// ── Market benchmark data (mock/gimmick but plausible) ────────────────────────
const MARKET_BENCHMARKS: Record<string, { avgDaysToFill: number; avgApplicants: number; offerAcceptRate: number; topPicksConversionRate: number }> = {
  "Product Designer (UI/UX)": { avgDaysToFill: 42, avgApplicants: 38, offerAcceptRate: 71, topPicksConversionRate: 18 },
  "Senior Backend Engineer": { avgDaysToFill: 55, avgApplicants: 22, offerAcceptRate: 65, topPicksConversionRate: 14 },
  "Marketing Manager": { avgDaysToFill: 35, avgApplicants: 54, offerAcceptRate: 78, topPicksConversionRate: 22 },
  "Data Analyst": { avgDaysToFill: 38, avgApplicants: 47, offerAcceptRate: 74, topPicksConversionRate: 20 },
  "iOS Developer": { avgDaysToFill: 62, avgApplicants: 18, offerAcceptRate: 60, topPicksConversionRate: 12 },
  "HR Business Partner": { avgDaysToFill: 30, avgApplicants: 61, offerAcceptRate: 80, topPicksConversionRate: 25 },
  "Finance & Accounting Officer": { avgDaysToFill: 28, avgApplicants: 72, offerAcceptRate: 82, topPicksConversionRate: 28 },
  "Executive Assistant to CEO": { avgDaysToFill: 33, avgApplicants: 45, offerAcceptRate: 76, topPicksConversionRate: 21 },
  "Frontend Developer (React)": { avgDaysToFill: 48, avgApplicants: 29, offerAcceptRate: 68, topPicksConversionRate: 16 },
  "DevOps Engineer": { avgDaysToFill: 58, avgApplicants: 15, offerAcceptRate: 62, topPicksConversionRate: 13 },
  "Business Development Manager": { avgDaysToFill: 40, avgApplicants: 35, offerAcceptRate: 72, topPicksConversionRate: 19 },
};
const DEFAULT_BENCHMARK = { avgDaysToFill: 45, avgApplicants: 30, offerAcceptRate: 68, topPicksConversionRate: 16 };

// Estimated monthly value of each role (mock — for "cost of vacancy" story)
const ROLE_MONTHLY_VALUE: Record<string, number> = {
  "Product Designer (UI/UX)": 320000,
  "Senior Backend Engineer": 480000,
  "Marketing Manager": 280000,
  "Data Analyst": 220000,
  "iOS Developer": 390000,
  "HR Business Partner": 200000,
  "Finance & Accounting Officer": 160000,
  "Executive Assistant to CEO": 180000,
  "Frontend Developer (React)": 350000,
  "DevOps Engineer": 400000,
  "Business Development Manager": 300000,
};
const DEFAULT_MONTHLY_VALUE = 250000;

function getBenchmark(title: string) {
  return MARKET_BENCHMARKS[title] ?? DEFAULT_BENCHMARK;
}
function getMonthlyValue(title: string) {
  return ROLE_MONTHLY_VALUE[title] ?? DEFAULT_MONTHLY_VALUE;
}

function formatThaiCurrency(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)} ล้าน`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}k`;
  return n.toString();
}

type DeltaDirection = "up" | "down" | "neutral";
interface Delta {
  value: number;
  direction: DeltaDirection;
  unit: string;
  goodWhenUp: boolean;
}

function DeltaBadge({ delta }: { delta: Delta }) {
  const isGood = delta.goodWhenUp ? delta.direction === "up" : delta.direction === "down";
  const isNeutral = delta.direction === "neutral";
  return (
    <span className={`inline-flex items-center gap-0.5 text-[11px] font-bold px-2 py-0.5 rounded-full ${
      isNeutral ? "bg-gray-100 text-gray-500" :
      isGood ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"
    }`}>
      {delta.direction === "up" ? <ArrowUpRight className="w-2.5 h-2.5" /> : delta.direction === "down" ? <ArrowDownRight className="w-2.5 h-2.5" /> : <Minus className="w-2.5 h-2.5" />}
      {delta.value !== 0 ? `${Math.abs(delta.value)}${delta.unit}` : `เท่ากัน`}
    </span>
  );
}

function vsMarket(mine: number, market: number, goodWhenUp: boolean): Delta {
  const diff = mine - market;
  const pct = Math.round((diff / market) * 100);
  if (Math.abs(pct) < 5) return { value: 0, direction: "neutral", unit: "%", goodWhenUp };
  return { value: Math.abs(pct), direction: diff > 0 ? "up" : "down", unit: "%", goodWhenUp };
}

// Overall pipeline metrics from all active jobs
function computeOverallMetrics(jobs: JobRow[]) {
  const activeJobs = jobs.filter((j) => j.status === "online");
  const totalTopPicks = activeJobs.reduce((s, j) => s + (j.topPicks ?? 0), 0);
  const totalApplicants = activeJobs.reduce((s, j) => s + j.applicants, 0);
  const totalShortlist = activeJobs.reduce((s, j) => s + (j.shortlist ?? 0), 0);
  const totalInterviews = activeJobs.reduce((s, j) => s + j.interviews, 0);
  const totalHired = activeJobs.reduce((s, j) => s + (j.hired ?? 0), 0);
  const avgDays = activeJobs.length > 0
    ? Math.round(activeJobs.reduce((s, j) => s + j.daysOnline, 0) / activeJobs.length)
    : 0;

  return { activeJobs: activeJobs.length, totalTopPicks, totalApplicants, totalShortlist, totalInterviews, totalHired, avgDays };
}

// Urgency score for a job (0-100, higher = more urgent)
function urgencyScore(job: JobRow): number {
  let score = 0;
  if (job.daysOnline > 45) score += 40;
  else if (job.daysOnline > 21) score += 20;
  else if (job.daysOnline > 10) score += 10;
  if (job.topPicks > 0 && job.shortlist === 0) score += 30;
  if (job.applicants === 0) score += 20;
  if (job.interviews === 0 && job.daysOnline > 14) score += 10;
  return Math.min(score, 100);
}

function urgencyLabel(score: number): { label: string; color: string; bg: string } {
  if (score >= 60) return { label: "เร่งด่วน", color: "text-red-600", bg: "bg-red-50 border-red-200" };
  if (score >= 30) return { label: "ควรเร่ง", color: "text-amber-600", bg: "bg-amber-50 border-amber-200" };
  return { label: "ปกติ", color: "text-emerald-600", bg: "bg-emerald-50 border-emerald-100" };
}

interface MetricCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon: React.ReactNode;
  iconBg: string;
  delta?: Delta;
}

function MetricCard({ label, value, sub, icon, iconBg, delta }: MetricCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 px-5 py-4 flex items-start gap-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${iconBg}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[12px] text-gray-400 font-medium">{label}</p>
        <div className="flex items-baseline gap-2 mt-0.5">
          <p className="text-[26px] font-black text-[#1A1A2E] leading-none">{value}</p>
          {delta && <DeltaBadge delta={delta} />}
        </div>
        {sub && <p className="text-[12px] text-gray-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

const SECTION_TABS = ["ภาพรวม", "สัญญาณเตือน", "เทียบตลาด"] as const;
type SectionTab = typeof SECTION_TABS[number];

const DATE_RANGE_OPTIONS = [
  { label: "7 วันล่าสุด", days: 7 },
  { label: "30 วันล่าสุด", days: 30 },
  { label: "90 วันล่าสุด", days: 90 },
  { label: "ทั้งหมด", days: 9999 },
] as const;

function exportToCSV(jobs: JobRow[]) {
  const headers = ["ตำแหน่งงาน", "สถานที่", "ประเภท", "Top Picks", "สมัครเอง", "Shortlist", "สัมภาษณ์", "รับเข้าทำงาน", "วันที่เปิด", "สถานะ"];
  const rows = jobs.map((j) => [
    j.title,
    j.location,
    j.type,
    j.topPicks,
    j.applicants,
    j.shortlist ?? 0,
    j.interviews,
    j.hired ?? 0,
    `${j.daysOnline} วัน`,
    j.status === "online" ? "เปิดอยู่" : "ปิดแล้ว",
  ]);
  const csvContent = [headers, ...rows]
    .map((row) => row.map((cell) => `"${cell}"`).join(","))
    .join("\n");
  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `recruitment-report-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

interface RecruitmentReportPageProps {
  onBack: () => void;
  jobs: JobRow[];
}

export default function RecruitmentReportPage({ onBack, jobs }: RecruitmentReportPageProps) {
  const [activeTab, setActiveTab] = useState<SectionTab>("ภาพรวม");
  const [benchmarkExpanded, setBenchmarkExpanded] = useState<string | null>(null);
  const [selectedDays, setSelectedDays] = useState<number>(9999);
  const [selectedJobId, setSelectedJobId] = useState<string>("all");
  const [showJobFilter, setShowJobFilter] = useState(false);

  // Filter jobs by date range and selected job
  const filteredJobs = useMemo(() => {
    return jobs.filter((j) => {
      if (selectedJobId !== "all" && j.id !== selectedJobId) return false;
      if (selectedDays !== 9999 && j.daysOnline > selectedDays) return false;
      return true;
    });
  }, [jobs, selectedDays, selectedJobId]);

  const metrics = computeOverallMetrics(filteredJobs);
  const onlineJobs = filteredJobs.filter((j) => j.status === "online" && j.topPicks > 0);

  // Funnel conversion rates
  const topPicksToShortlistRate = metrics.totalTopPicks > 0
    ? ((metrics.totalShortlist / metrics.totalTopPicks) * 100).toFixed(1)
    : "0";
  const shortlistToInterviewRate = metrics.totalShortlist > 0
    ? ((metrics.totalInterviews / metrics.totalShortlist) * 100).toFixed(1)
    : "0";
  const interviewToHireRate = metrics.totalInterviews > 0
    ? ((metrics.totalHired / metrics.totalInterviews) * 100).toFixed(1)
    : "0";

  // Total cost of vacancy estimate
  const totalCostOfVacancy = filteredJobs
    .filter((j) => j.status === "online" && j.hired === 0)
    .reduce((sum, j) => {
      const monthlyVal = getMonthlyValue(j.title);
      const months = j.daysOnline / 30;
      return sum + monthlyVal * months * 0.25;
    }, 0);

  // Sort jobs by urgency for the warnings tab
  const jobsByUrgency = [...filteredJobs.filter((j) => j.status === "online")]
    .map((j) => ({ ...j, urgency: urgencyScore(j) }))
    .sort((a, b) => b.urgency - a.urgency);

  const urgentCount = jobsByUrgency.filter((j) => j.urgency >= 60).length;
  const warningCount = jobsByUrgency.filter((j) => j.urgency >= 30 && j.urgency < 60).length;

  return (
    <div className="bg-[#F0F2F5] min-h-full">
      <div className="max-w-screen-xl mx-auto px-6 py-6 flex flex-col gap-6">

        {/* Back */}
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-[14px] font-medium text-gray-500 hover:text-[#1A1A2E] transition-colors">
            <ArrowLeft className="w-4 h-4" />
            กลับ
          </button>
          <button
            onClick={() => exportToCSV(filteredJobs.filter((j) => j.status === "online"))}
            className="flex items-center gap-2 px-4 py-2 bg-[#1A1A2E] text-white text-[13px] font-semibold rounded-xl hover:bg-[#2a2a3e] transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        {/* Filter bar */}
        <div className="bg-white rounded-xl border border-gray-100 px-5 py-3.5 flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 text-[12px] font-bold text-gray-400 uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5" />
            กรองข้อมูล
          </div>

          {/* Date range */}
          <div className="flex items-center gap-1.5 ml-2">
            {DATE_RANGE_OPTIONS.map((opt) => (
              <button
                key={opt.days}
                onClick={() => setSelectedDays(opt.days)}
                className={`px-3 py-1.5 rounded-lg text-[12.5px] font-semibold transition-all ${
                  selectedDays === opt.days
                    ? "bg-[#127EE3] text-white shadow-sm"
                    : "bg-gray-50 text-gray-500 hover:bg-gray-100 border border-gray-100"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="w-px h-5 bg-gray-100 mx-1" />

          {/* Job selector */}
          <div className="relative">
            <button
              onClick={() => setShowJobFilter(!showJobFilter)}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold bg-gray-50 border border-gray-100 text-gray-600 hover:bg-gray-100 transition-all"
            >
              <Briefcase className="w-3.5 h-3.5 text-gray-400" />
              {selectedJobId === "all" ? "ทุกตำแหน่ง" : jobs.find((j) => j.id === selectedJobId)?.title ?? "เลือกตำแหน่ง"}
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </button>
            {showJobFilter && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-100 rounded-xl shadow-lg z-20 min-w-[220px] py-1 overflow-hidden">
                <button
                  onClick={() => { setSelectedJobId("all"); setShowJobFilter(false); }}
                  className={`w-full text-left px-4 py-2.5 text-[13px] transition-colors ${selectedJobId === "all" ? "bg-[#F0F7FF] text-[#127EE3] font-semibold" : "text-gray-700 hover:bg-gray-50"}`}
                >
                  ทุกตำแหน่ง
                </button>
                {jobs.filter((j) => j.status === "online").map((j) => (
                  <button
                    key={j.id}
                    onClick={() => { setSelectedJobId(j.id); setShowJobFilter(false); }}
                    className={`w-full text-left px-4 py-2.5 text-[13px] transition-colors ${selectedJobId === j.id ? "bg-[#F0F7FF] text-[#127EE3] font-semibold" : "text-gray-700 hover:bg-gray-50"}`}
                  >
                    {j.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Active filter chips */}
          {(selectedDays !== 9999 || selectedJobId !== "all") && (
            <button
              onClick={() => { setSelectedDays(9999); setSelectedJobId("all"); }}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[12px] font-semibold bg-red-50 text-red-500 border border-red-100 hover:bg-red-100 transition-colors ml-auto"
            >
              <X className="w-3 h-3" />
              ล้าง filter
            </button>
          )}

          <div className="ml-auto text-[12px] text-gray-400">
            แสดง <span className="font-bold text-[#1A1A2E]">{filteredJobs.filter((j) => j.status === "online").length}</span> ตำแหน่ง
          </div>
        </div>

        {/* Page header */}
        <div className="bg-white rounded-xl border border-gray-100 px-7 py-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-[#127EE3]/5 to-transparent rounded-full translate-x-24 -translate-y-24 pointer-events-none" />
          <div className="relative">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-xl bg-[#127EE3]/10 flex items-center justify-center">
                    <BarChart2 className="w-4 h-4 text-[#127EE3]" />
                  </div>
                  <span className="text-[11px] font-bold text-[#127EE3] uppercase tracking-widest">Recruitment Report</span>
                </div>
                <h1 className="text-[26px] font-bold text-[#1A1A2E] leading-tight">รายงานภาพรวมการสรรหา</h1>
                <p className="text-[14px] text-gray-400 mt-1">ข้อมูล ณ วันที่ 24 เม.ย. 2569 · {filteredJobs.filter((j) => j.status === "online").length} ตำแหน่งงาน</p>
              </div>
              <div className="flex gap-3 flex-shrink-0">
                {urgentCount > 0 && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 border border-red-200">
                    <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                    <span className="text-[12.5px] font-bold text-red-600">{urgentCount} ตำแหน่งเร่งด่วน</span>
                  </div>
                )}
                {warningCount > 0 && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200">
                    <Clock className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-[12.5px] font-bold text-amber-600">{warningCount} ตำแหน่งควรเร่ง</span>
                  </div>
                )}
              </div>
            </div>

            {/* KPI strip */}
            <div className="mt-5 grid grid-cols-6 gap-0 border-t border-gray-50 pt-4">
              {[
                { label: "ตำแหน่งที่เปิดอยู่", value: metrics.activeJobs, color: "text-[#1A1A2E]" },
                { label: "AI Top Picks", value: metrics.totalTopPicks.toLocaleString(), color: "text-[#0891b2]" },
                { label: "ผู้สมัครรวม", value: metrics.totalApplicants, color: "text-[#1A1A2E]" },
                { label: "Shortlist", value: metrics.totalShortlist, color: "text-amber-600" },
                { label: "สัมภาษณ์แล้ว", value: metrics.totalInterviews, color: "text-[#127EE3]" },
                { label: "รับเข้าทำงาน", value: metrics.totalHired, color: "text-emerald-600" },
              ].map((item, i, arr) => (
                <div key={i} className={`flex flex-col gap-1 ${i < arr.length - 1 ? "border-r border-gray-100 pr-5 mr-5" : ""}`}>
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap">{item.label}</p>
                  <p className={`text-[26px] font-black leading-none ${item.color}`}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tab navigation */}
        <div className="flex items-center gap-1 p-1 bg-white rounded-xl border border-gray-100 w-fit">
          {SECTION_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl text-[13.5px] font-semibold transition-all ${
                activeTab === tab
                  ? "bg-[#127EE3] text-white shadow-sm"
                  : "text-gray-400 hover:text-gray-700"
              }`}
            >
              {tab === "สัญญาณเตือน" && urgentCount + warningCount > 0 ? (
                <span className="flex items-center gap-1.5">
                  {tab}
                  <span className={`w-4 h-4 rounded-full text-[9px] font-black flex items-center justify-center ${activeTab === tab ? "bg-white text-[#127EE3]" : "bg-red-400 text-white"}`}>
                    {urgentCount + warningCount}
                  </span>
                </span>
              ) : tab}
            </button>
          ))}
        </div>

        {/* ── TAB: ภาพรวม ─────────────────────────────────────────────────── */}
        {activeTab === "ภาพรวม" && (
          <div className="flex flex-col gap-5">

            {/* Metric cards */}
            <div className="grid grid-cols-4 gap-4">
              <MetricCard
                label="เฉลี่ยวันที่ตำแหน่งเปิดค้างอยู่"
                value={`${metrics.avgDays} วัน`}
                sub="เฉลี่ยทุกตำแหน่ง"
                icon={<Clock className="w-5 h-5 text-amber-500" />}
                iconBg="bg-amber-50"
              />
              <MetricCard
                label="อัตรา Top Picks → Shortlist"
                value={`${topPicksToShortlistRate}%`}
                sub="จาก AI แนะนำ → ชอร์ตลิสต์"
                icon={<Target className="w-5 h-5 text-[#127EE3]" />}
                iconBg="bg-[#F0F8FF]"
              />
              <MetricCard
                label="อัตรา Shortlist → สัมภาษณ์"
                value={`${shortlistToInterviewRate}%`}
                sub="จากชอร์ตลิสต์ → นัดสัมภาษณ์"
                icon={<Users className="w-5 h-5 text-emerald-500" />}
                iconBg="bg-emerald-50"
              />
              <MetricCard
                label="มูลค่าตำแหน่งว่างสะสม"
                value={`฿${formatThaiCurrency(totalCostOfVacancy)}`}
                sub="โอกาสที่อาจเสียไปจากตำแหน่งว่าง"
                icon={<DollarSign className="w-5 h-5 text-red-400" />}
                iconBg="bg-red-50"
              />
            </div>

            {/* Recruitment funnel */}
            <div className="bg-white rounded-xl border border-gray-100 px-7 py-6">
              <div className="flex items-center gap-2 mb-5">
                <Activity className="w-4 h-4 text-[#127EE3]" />
                <h3 className="text-[15px] font-bold text-[#1A1A2E]">Recruitment Funnel</h3>
                <span className="text-[12px] text-gray-400">— ทุกตำแหน่งรวมกัน</span>
              </div>

              {/* Funnel bars */}
              <div className="space-y-3">
                {[
                  { label: "AI Top Picks", count: metrics.totalTopPicks, color: "bg-[#0DC2FF]", textColor: "text-[#0277a8]", note: "AI คัดมาแล้ว รอคุณตัดสินใจ" },
                  { label: "ผู้สมัครเอง", count: metrics.totalApplicants, color: "bg-blue-300", textColor: "text-blue-700", note: "สมัครเข้ามาโดยตรง" },
                  { label: "Shortlisted", count: metrics.totalShortlist, color: "bg-amber-400", textColor: "text-amber-700", note: "คัดแล้ว รอนัดสัมภาษณ์" },
                  { label: "สัมภาษณ์แล้ว", count: metrics.totalInterviews, color: "bg-orange-400", textColor: "text-orange-700", note: "ผ่านการนัดหมาย" },
                  { label: "รับเข้าทำงาน", count: metrics.totalHired, color: "bg-emerald-500", textColor: "text-emerald-700", note: "ปิด offer สำเร็จ" },
                ].map((item, i) => {
                  const maxCount = metrics.totalTopPicks || 1;
                  const widthPct = Math.max(4, Math.round((item.count / maxCount) * 100));
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-28 text-right">
                        <p className="text-[12.5px] font-semibold text-gray-600">{item.label}</p>
                      </div>
                      <div className="flex-1 h-9 bg-gray-50 rounded-xl overflow-hidden relative border border-gray-100">
                        <div
                          className={`h-full ${item.color} rounded-xl transition-all duration-700 flex items-center pl-3`}
                          style={{ width: `${widthPct}%` }}
                        >
                          {widthPct > 15 && (
                            <span className="text-white text-[12px] font-bold whitespace-nowrap">{item.count.toLocaleString()}</span>
                          )}
                        </div>
                        {widthPct <= 15 && (
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[12px] font-bold text-gray-500">{item.count}</span>
                        )}
                      </div>
                      <div className="w-36 text-left">
                        <p className="text-[11.5px] text-gray-400">{item.note}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Conversion rates */}
              <div className="mt-5 pt-4 border-t border-gray-50 flex items-center gap-6 flex-wrap text-[12.5px] text-gray-500">
                <span>Conversion Rate:</span>
                <span className="flex items-center gap-1.5"><span className="font-bold text-[#1A1A2E]">{topPicksToShortlistRate}%</span> Top Picks → Shortlist</span>
                <span className="text-gray-200">→</span>
                <span className="flex items-center gap-1.5"><span className="font-bold text-[#1A1A2E]">{shortlistToInterviewRate}%</span> Shortlist → สัมภาษณ์</span>
                <span className="text-gray-200">→</span>
                <span className="flex items-center gap-1.5"><span className="font-bold text-[#1A1A2E]">{interviewToHireRate}%</span> สัมภาษณ์ → รับเข้า</span>
              </div>
            </div>

            {/* Per-job status table */}
            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <div className="px-7 py-5 border-b border-gray-50">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-gray-400" />
                  <h3 className="text-[15px] font-bold text-[#1A1A2E]">สถานะแต่ละตำแหน่ง</h3>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50/80">
                    <tr className="border-b border-gray-100">
                      <th className="text-left text-[11px] font-bold text-gray-400 uppercase tracking-wider px-6 py-3.5">ตำแหน่งงาน</th>
                      <th className="text-center text-[11px] font-bold text-[#0DC2FF] uppercase tracking-wider px-4 py-3.5">Top Picks</th>
                      <th className="text-center text-[11px] font-bold text-gray-400 uppercase tracking-wider px-4 py-3.5">สมัครเอง</th>
                      <th className="text-center text-[11px] font-bold text-gray-400 uppercase tracking-wider px-4 py-3.5">Shortlist</th>
                      <th className="text-center text-[11px] font-bold text-gray-400 uppercase tracking-wider px-4 py-3.5">สัมภาษณ์</th>
                      <th className="text-center text-[11px] font-bold text-emerald-600 uppercase tracking-wider px-4 py-3.5">รับเข้าทำงาน</th>
                      <th className="text-center text-[11px] font-bold text-gray-400 uppercase tracking-wider px-4 py-3.5">วันที่เปิด</th>
                      <th className="text-center text-[11px] font-bold text-gray-400 uppercase tracking-wider px-4 py-3.5">สถานะ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredJobs.filter((j) => j.status === "online").map((job) => {
                      const us = urgencyScore(job);
                      const urg = urgencyLabel(us);
                      return (
                        <tr key={job.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <p className="text-[14px] font-semibold text-[#1A1A2E]">{job.title}</p>
                            <p className="text-[12px] text-gray-400 mt-0.5">{job.location} · {job.type}</p>
                          </td>
                          <td className="px-4 py-4 text-center">
                            {job.topPicks > 0 ? (
                              <div className="inline-flex items-center gap-1">
                                <span className="text-[14px] font-bold text-[#0891b2]">{job.topPicks}</span>
                                {job.topPicksNew ? <span className="text-[10px] font-bold text-white bg-[#127EE3] rounded-full px-1.5 py-0.5">+{job.topPicksNew}</span> : null}
                              </div>
                            ) : (
                              <span className="text-[13px] text-gray-300">—</span>
                            )}
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className={`text-[14px] font-semibold ${job.applicants > 0 ? "text-gray-700" : "text-gray-300"}`}>{job.applicants || "—"}</span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className={`text-[14px] font-semibold ${(job.shortlist ?? 0) > 0 ? "text-amber-600" : "text-gray-300"}`}>{job.shortlist ?? "—"}</span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className={`text-[14px] font-semibold ${job.interviews > 0 ? "text-[#127EE3]" : "text-gray-300"}`}>{job.interviews || "—"}</span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            {(job.hired ?? 0) > 0 ? (
                              <span className="inline-flex items-center gap-1 text-[13px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                {job.hired}
                              </span>
                            ) : (
                              <span className="text-[13px] text-gray-300">—</span>
                            )}
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className={`text-[13px] font-semibold ${job.daysOnline > 45 ? "text-red-500" : job.daysOnline > 21 ? "text-amber-500" : "text-gray-500"}`}>{job.daysOnline} วัน</span>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className={`text-[11.5px] font-bold px-2.5 py-1 rounded-full border ${urg.bg} ${urg.color}`}>{urg.label}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB: สัญญาณเตือน ──────────────────────────────────────────── */}
        {activeTab === "สัญญาณเตือน" && (
          <div className="flex flex-col gap-5">

            {/* Cost of vacancy banner */}
            <div className="bg-gradient-to-r from-[#1A1A2E] to-[#2d2d4e] rounded-xl px-7 py-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/3 rounded-full translate-x-20 -translate-y-20 pointer-events-none" />
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                      <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">Cost of Vacancy</span>
                    </div>
                    <h3 className="text-[22px] font-bold leading-tight">
                      มูลค่าที่อาจสูญเสียไป <span className="text-amber-400">฿{formatThaiCurrency(totalCostOfVacancy)}</span>
                    </h3>
                    <p className="text-[13.5px] text-white/60 mt-1.5 leading-relaxed max-w-2xl">
                      ตำแหน่งงานที่ยังว่างอยู่ทุกวัน — หมายถึงงานที่ค้างอยู่ ผลิตภาพที่หายไป และโอกาสทางธุรกิจที่ไม่เกิดขึ้น
                      ตัวเลขนี้ประมาณการจาก <strong className="text-white">มูลค่าที่บทบาทแต่ละตำแหน่งสร้างได้</strong> × จำนวนวันที่ว่าง × 25% opportunity cost factor
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-start gap-3 px-4 py-3.5 rounded-xl bg-white/8 border border-white/10">
                  <Sparkles className="w-4 h-4 text-[#0DC2FF] flex-shrink-0 mt-0.5" />
                  <p className="text-[13px] text-white/80 leading-relaxed">
                    <span className="font-bold text-white">ถ้าตำแหน่งว่างนานกว่า 60 วัน</span> — โอกาสที่ผู้สมัครที่ดีที่สุดจะยังอยู่ในตลาด
                    ลดลงมากกว่า 70% คู่แข่งที่เร็วกว่ามักได้คนที่ใช่ไปก่อน
                    {" "}<span className="font-semibold text-amber-300">หยุดรอ — เริ่มจาก Top Picks ที่ AI คัดไว้ให้แล้ว</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Jobs sorted by urgency */}
            <div className="flex flex-col gap-3">
              {jobsByUrgency.map((job) => {
                const urg = urgencyLabel(job.urgency);
                const bench = getBenchmark(job.title);
                const monthlyVal = getMonthlyValue(job.title);
                const vacancyCost = Math.round((monthlyVal * (job.daysOnline / 30)) * 0.25);
                const signals: { icon: React.ReactNode; text: string; type: "danger" | "warning" | "info" }[] = [];

                if (job.daysOnline > 45)
                  signals.push({ icon: <Clock className="w-3.5 h-3.5" />, text: `เปิดมา ${job.daysOnline} วันแล้ว — เกิน market average (${bench.avgDaysToFill} วัน) ไปมาก`, type: "danger" });
                else if (job.daysOnline > 21)
                  signals.push({ icon: <Clock className="w-3.5 h-3.5" />, text: `เปิดมา ${job.daysOnline} วัน — กำลังใกล้ช้ากว่าตลาด (${bench.avgDaysToFill} วัน)`, type: "warning" });

                if (job.topPicks > 0 && (job.shortlist ?? 0) === 0)
                  signals.push({ icon: <Sparkles className="w-3.5 h-3.5" />, text: `มี Top Picks ${job.topPicks} คน — ยังไม่ได้ shortlist ใครเลย`, type: "danger" });

                if (job.applicants === 0 && job.topPicks === 0)
                  signals.push({ icon: <Users className="w-3.5 h-3.5" />, text: "ยังไม่มีผู้สมัครและไม่มี Top Picks — ควรตรวจสอบ JD หรือช่องทางประกาศ", type: "danger" });

                if (job.interviews === 0 && job.daysOnline > 14 && (job.shortlist ?? 0) > 0)
                  signals.push({ icon: <Calendar className="w-3.5 h-3.5" />, text: `มี shortlist ${job.shortlist} คน — ยังไม่ได้นัดสัมภาษณ์ใครเลย`, type: "warning" });

                if (job.topPicks > 50)
                  signals.push({ icon: <Zap className="w-3.5 h-3.5" />, text: `AI คัดไว้ ${job.topPicks} คน — ยังมีเวลาคัดก่อนคนดีๆ ถูกคู่แข่งติดต่อไป`, type: "info" });

                return (
                  <div key={job.id} className={`bg-white rounded-xl border overflow-hidden ${
                    job.urgency >= 60 ? "border-red-100" : job.urgency >= 30 ? "border-amber-100" : "border-gray-100"
                  }`}>
                    {/* Job header */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-8 rounded-full flex-shrink-0 ${job.urgency >= 60 ? "bg-red-400" : job.urgency >= 30 ? "bg-amber-400" : "bg-emerald-400"}`} />
                        <div>
                          <p className="text-[15px] font-bold text-[#1A1A2E]">{job.title}</p>
                          <p className="text-[12.5px] text-gray-400 mt-0.5">{job.location} · เปิดมา {job.daysOnline} วัน</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {vacancyCost > 0 && (
                          <div className="text-right">
                            <p className="text-[10.5px] text-gray-400 font-medium">มูลค่าที่สูญไปแล้ว</p>
                            <p className="text-[14px] font-black text-red-500">฿{formatThaiCurrency(vacancyCost)}</p>
                          </div>
                        )}
                        <span className={`text-[12px] font-bold px-3 py-1.5 rounded-xl border ${urg.bg} ${urg.color}`}>{urg.label}</span>
                      </div>
                    </div>

                    {/* Signals */}
                    {signals.length > 0 && (
                      <div className="px-6 py-4 space-y-2.5">
                        {signals.map((s, i) => (
                          <div key={i} className={`flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl text-[13px] ${
                            s.type === "danger" ? "bg-red-50 text-red-700 border border-red-100" :
                            s.type === "warning" ? "bg-amber-50 text-amber-700 border border-amber-100" :
                            "bg-[#F0F8FF] text-[#127EE3] border border-[#0DC2FF]/20"
                          }`}>
                            <span className="flex-shrink-0 mt-0.5">{s.icon}</span>
                            <span className="leading-relaxed">{s.text}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Mini pipeline */}
                    <div className="px-6 pb-4">
                      <div className="flex items-center gap-2 text-[12px]">
                        {[
                          { label: "Top Picks", val: job.topPicks, color: "bg-[#0DC2FF]/15 text-[#0277a8]" },
                          { label: "สมัครเอง", val: job.applicants, color: "bg-gray-100 text-gray-600" },
                          { label: "Shortlist", val: job.shortlist ?? 0, color: "bg-amber-50 text-amber-700" },
                          { label: "สัมภาษณ์", val: job.interviews, color: "bg-blue-50 text-blue-700" },
                          { label: "Hired", val: job.hired ?? 0, color: "bg-emerald-50 text-emerald-700" },
                        ].map((item, idx, arr) => (
                          <div key={idx} className="flex items-center gap-2">
                            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-semibold ${item.color}`}>
                              <span>{item.label}</span>
                              <span className="font-black">{item.val}</span>
                            </div>
                            {idx < arr.length - 1 && <ChevronRight className="w-3 h-3 text-gray-300" />}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Proactive insight box */}
            <div className="bg-[#F0F8FF] rounded-xl border border-[#0DC2FF]/25 px-7 py-6">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#0DC2FF]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <TrendingUp className="w-4 h-4 text-[#127EE3]" />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-[#1A1A2E] mb-1.5">ทำไมต้อง Proactive?</p>
                  <div className="space-y-2.5 text-[13.5px] text-gray-600 leading-relaxed">
                    <p>
                      <span className="font-bold text-[#1A1A2E]">ผู้สมัครระดับ Senior ไม่ได้นั่งรอ</span> — พวกเขามักรับข้อเสนอภายใน 2–3 สัปดาห์หลังเริ่มหางาน
                      ถ้าคุณยังอยู่ในขั้นตอน approval หรือรอ committee ประชุม คนที่ดีที่สุดอาจเซ็นสัญญากับที่อื่นไปแล้ว
                    </p>
                    <p>
                      <span className="font-bold text-[#1A1A2E]">Top Picks คือ shortcut ที่คุณมี</span> — AI วิเคราะห์แล้วว่าตรงกับ JD
                      แต่ถ้าไม่ได้เปิดดูหรือ shortlist ภายใน 7–10 วัน โอกาสที่คนนั้นยังพร้อมคุยจะลดลงอย่างมาก
                    </p>
                    <p className="font-semibold text-[#127EE3]">
                      แนะนำ: เปิด Top Picks ทุกตำแหน่งและ shortlist อย่างน้อย 5 คนต่อตำแหน่งในสัปดาห์นี้
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB: เทียบตลาด ────────────────────────────────────────────── */}
        {activeTab === "เทียบตลาด" && (
          <div className="flex flex-col gap-5">

            {/* Benchmark legend */}
            <div className="bg-white rounded-xl border border-gray-100 px-7 py-5">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-[#1A1A2E] mb-1">Market Benchmark คืออะไร?</p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    ข้อมูลจาก{" "}
                    <span className="font-bold text-[#1A1A2E]">บริษัทในอุตสาหกรรมเดียวกันในไทย</span>{" "}
                    ที่ใช้ระบบสรรหาดิจิทัล ครอบคลุม 2,400+ บริษัทในปี 2024–2025 แบ่งตามประเภทตำแหน่งงาน
                    ใช้เปรียบเทียบว่าคุณเร็วหรือช้ากว่าตลาด และโอกาส conversion อยู่ที่ไหน
                  </p>
                  <div className="flex items-center gap-4 mt-3 text-[12px] flex-wrap">
                    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-emerald-400" />เร็วกว่า / ดีกว่าตลาด</span>
                    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-red-400" />ช้ากว่า / ต่ำกว่าตลาด</span>
                    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-gray-300" />ใกล้เคียงตลาด</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Per-job benchmark cards */}
            <div className="flex flex-col gap-3">
              {onlineJobs.map((job) => {
                const bench = getBenchmark(job.title);
                const isExpanded = benchmarkExpanded === job.id;
                const myDaysVsMarket = vsMarket(job.daysOnline, bench.avgDaysToFill, false); // lower is better
                const myApplicantsVsMarket = vsMarket(job.applicants, bench.avgApplicants, true);
                const myConversionVsMarket = vsMarket(
                  job.topPicks > 0 ? Math.round(((job.shortlist ?? 0) / job.topPicks) * 100) : 0,
                  bench.topPicksConversionRate, true
                );

                return (
                  <div key={job.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                    <button
                      onClick={() => setBenchmarkExpanded(isExpanded ? null : job.id)}
                      className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50/50 transition-colors text-left"
                    >
                      <div className="flex items-center gap-3">
                        <Building2 className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <div>
                          <p className="text-[14.5px] font-bold text-[#1A1A2E]">{job.title}</p>
                          <p className="text-[12px] text-gray-400 mt-0.5">{job.location} · เปิดมา {job.daysOnline} วัน</p>
                        </div>
                      </div>

                      {/* Summary scores */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[12px] text-gray-400">เวลา:</span>
                          <DeltaBadge delta={myDaysVsMarket} />
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[12px] text-gray-400">ผู้สมัคร:</span>
                          <DeltaBadge delta={myApplicantsVsMarket} />
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[12px] text-gray-400">Conversion:</span>
                          <DeltaBadge delta={myConversionVsMarket} />
                        </div>
                        <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-6 pb-6 border-t border-gray-50">
                        <div className="grid grid-cols-2 gap-4 mt-4">

                          {/* Days to fill */}
                          <div className="rounded-xl border border-gray-100 p-4">
                            <div className="flex items-center justify-between mb-3">
                              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">เวลาในการสรรหา</p>
                              <DeltaBadge delta={myDaysVsMarket} />
                            </div>
                            <div className="flex items-end gap-5">
                              <div>
                                <p className="text-[28px] font-black text-[#1A1A2E] leading-none">{job.daysOnline}</p>
                                <p className="text-[12px] text-gray-400 mt-1">วันที่เปิดอยู่แล้ว</p>
                              </div>
                              <div className="text-right">
                                <p className="text-[22px] font-black text-gray-300 leading-none">{bench.avgDaysToFill}</p>
                                <p className="text-[12px] text-gray-400 mt-1">ค่าเฉลี่ยตลาด</p>
                              </div>
                            </div>
                            {job.daysOnline > bench.avgDaysToFill && (
                              <p className="mt-3 text-[12px] text-red-500 leading-relaxed bg-red-50 rounded-lg px-3 py-2">
                                ช้ากว่าตลาด {job.daysOnline - bench.avgDaysToFill} วัน — ยิ่งนานยิ่งเสี่ยงสูญเสียผู้สมัครดีๆ
                              </p>
                            )}
                            {job.daysOnline <= bench.avgDaysToFill && (
                              <p className="mt-3 text-[12px] text-emerald-600 leading-relaxed bg-emerald-50 rounded-lg px-3 py-2">
                                เร็วกว่าค่าเฉลี่ยตลาด {bench.avgDaysToFill - job.daysOnline} วัน — ดีมาก!
                              </p>
                            )}
                          </div>

                          {/* Applicant volume */}
                          <div className="rounded-xl border border-gray-100 p-4">
                            <div className="flex items-center justify-between mb-3">
                              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">จำนวนผู้สมัคร</p>
                              <DeltaBadge delta={myApplicantsVsMarket} />
                            </div>
                            <div className="flex items-end gap-5">
                              <div>
                                <p className="text-[28px] font-black text-[#1A1A2E] leading-none">{job.applicants}</p>
                                <p className="text-[12px] text-gray-400 mt-1">ผู้สมัครของคุณ</p>
                              </div>
                              <div className="text-right">
                                <p className="text-[22px] font-black text-gray-300 leading-none">{bench.avgApplicants}</p>
                                <p className="text-[12px] text-gray-400 mt-1">ค่าเฉลี่ยตลาด</p>
                              </div>
                            </div>
                            {job.applicants < bench.avgApplicants * 0.5 && (
                              <p className="mt-3 text-[12px] text-amber-600 leading-relaxed bg-amber-50 rounded-lg px-3 py-2">
                                ผู้สมัครน้อยกว่าตลาดมาก — ลองปรับ JD หรือเพิ่มช่องทางประกาศ
                              </p>
                            )}
                          </div>

                          {/* Top Picks conversion */}
                          <div className="rounded-xl border border-gray-100 p-4">
                            <div className="flex items-center justify-between mb-3">
                              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Top Picks → Shortlist Rate</p>
                              <DeltaBadge delta={myConversionVsMarket} />
                            </div>
                            <div className="flex items-end gap-5">
                              <div>
                                <p className="text-[28px] font-black text-[#0891b2] leading-none">
                                  {job.topPicks > 0 ? `${Math.round(((job.shortlist ?? 0) / job.topPicks) * 100)}%` : "—"}
                                </p>
                                <p className="text-[12px] text-gray-400 mt-1">อัตราของคุณ</p>
                              </div>
                              <div className="text-right">
                                <p className="text-[22px] font-black text-gray-300 leading-none">{bench.topPicksConversionRate}%</p>
                                <p className="text-[12px] text-gray-400 mt-1">ค่าเฉลี่ยตลาด</p>
                              </div>
                            </div>
                            {job.topPicks > 0 && (job.shortlist ?? 0) === 0 && (
                              <p className="mt-3 text-[12px] text-red-500 leading-relaxed bg-red-50 rounded-lg px-3 py-2">
                                ยังไม่ได้ shortlist ใครจาก Top Picks เลย — ตลาดทำได้ {bench.topPicksConversionRate}%
                              </p>
                            )}
                          </div>

                          {/* Offer accept rate (benchmark only) */}
                          <div className="rounded-xl border border-gray-100 p-4">
                            <div className="flex items-center justify-between mb-3">
                              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Offer Accept Rate (ตลาด)</p>
                              <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 flex items-center gap-1">
                                <Info className="w-2.5 h-2.5" />ข้อมูลตลาด
                              </span>
                            </div>
                            <p className="text-[28px] font-black text-gray-700 leading-none">{bench.offerAcceptRate}%</p>
                            <p className="text-[12px] text-gray-400 mt-1">ผู้สมัครในตลาดนี้ตอบรับ offer เฉลี่ย</p>
                            <p className="mt-3 text-[12px] text-[#127EE3] leading-relaxed bg-[#F0F8FF] rounded-lg px-3 py-2">
                              {bench.offerAcceptRate >= 75
                                ? "ตลาดนี้ตอบรับ offer สูง — offer ที่ดีและเร็วมักปิดได้"
                                : "ตลาดนี้มีการ counter offer สูง — เตรียม backup candidates ไว้ด้วย"}
                            </p>
                          </div>
                        </div>

                        {/* Overall verdict */}
                        <div className="mt-4 flex items-start gap-2.5 px-4 py-3.5 rounded-xl bg-[#F0F2F5]">
                          <Award className="w-4 h-4 text-[#127EE3] flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-[13px] font-bold text-[#1A1A2E] mb-1">สรุป — {job.title}</p>
                            <p className="text-[12.5px] text-gray-600 leading-relaxed">
                              {job.daysOnline > bench.avgDaysToFill
                                ? `ตำแหน่งนี้ใช้เวลานานกว่าตลาด ${job.daysOnline - bench.avgDaysToFill} วันแล้ว ถ้ายังไม่ shortlist ใคร ลองเริ่มจาก Top Picks ${job.topPicks} คนที่ AI คัดไว้ก่อนได้เลย`
                                : `ตำแหน่งนี้ยังอยู่ในกรอบเวลาที่ดี — ใช้ข้อได้เปรียบนี้ขยับให้เร็วขึ้นก่อนคู่แข่งมาทัน`}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Overall market position */}
            <div className="bg-white rounded-xl border border-gray-100 px-7 py-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-[#127EE3]" />
                <h3 className="text-[15px] font-bold text-[#1A1A2E]">ตำแหน่งของคุณในตลาด</h3>
              </div>
              <div className="grid grid-cols-3 gap-5">
                {[
                  {
                    label: "ความเร็วในการสรรหา",
                    value: metrics.avgDays <= 35 ? "เร็วกว่าตลาด" : metrics.avgDays <= 50 ? "ใกล้เคียงตลาด" : "ช้ากว่าตลาด",
                    valueColor: metrics.avgDays <= 35 ? "text-emerald-600" : metrics.avgDays <= 50 ? "text-amber-600" : "text-red-500",
                    desc: `เฉลี่ย ${metrics.avgDays} วัน vs ตลาด 35–55 วัน ขึ้นอยู่กับตำแหน่ง`,
                  },
                  {
                    label: "AI Engagement",
                    value: parseFloat(topPicksToShortlistRate) >= 10 ? "ดี" : parseFloat(topPicksToShortlistRate) >= 5 ? "พอใช้" : "ต้องปรับปรุง",
                    valueColor: parseFloat(topPicksToShortlistRate) >= 10 ? "text-emerald-600" : parseFloat(topPicksToShortlistRate) >= 5 ? "text-amber-600" : "text-red-500",
                    desc: `Conversion rate ${topPicksToShortlistRate}% vs ค่าเฉลี่ยตลาด 16–22%`,
                  },
                  {
                    label: "Pipeline Health",
                    value: metrics.totalInterviews >= metrics.activeJobs ? "แข็งแกร่ง" : metrics.totalInterviews > 0 ? "กำลังสร้าง" : "ต้องเร่ง",
                    valueColor: metrics.totalInterviews >= metrics.activeJobs ? "text-emerald-600" : metrics.totalInterviews > 0 ? "text-amber-600" : "text-red-500",
                    desc: `${metrics.totalInterviews} สัมภาษณ์จาก ${metrics.activeJobs} ตำแหน่ง`,
                  },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col gap-1.5">
                    <p className="text-[11.5px] font-bold text-gray-400 uppercase tracking-wider">{item.label}</p>
                    <p className={`text-[20px] font-black ${item.valueColor}`}>{item.value}</p>
                    <p className="text-[12.5px] text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
