import { useState } from "react";
import { X, Phone, Mail, MapPin, GraduationCap, Briefcase, Star, Music, Dumbbell, Languages, Eye, User, ChevronDown, ChevronUp, MessageCircle, Calendar, ThumbsUp, ThumbsDown, Send, FileText, Sparkles, UserCheck, CheckCircle2, AlertCircle, Award, TrendingUp, Target, Shield, Zap, Flame, Users, BookOpen, Users as Users2 } from "lucide-react";
import InterviewScheduler from "./InterviewScheduler";
import ReferToInput from "./ReferToInput";

interface ResumePanelProps {
  onClose: () => void;
}

const REVEALED_NAME = "นายอนันต์ สุริยะพร";
const REVEALED_PHONE = "081-234-5678";
const REVEALED_EMAIL = "anant.suriyaporn@gmail.com";
const REVEALED_PHOTO_INITIALS = "อส";

function CollapsibleSection({ title, icon, defaultOpen = false, children }: {
  title: string; icon: React.ReactNode; defaultOpen?: boolean; children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-7 py-4 hover:bg-gray-50/60 transition-colors text-left"
      >
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-[13px] font-bold text-[#1A1A2E]">{title}</span>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
      </button>
      {open && <div className="px-7 pb-5">{children}</div>}
    </div>
  );
}

function ResumeContent({ contactRevealed, revealLoading, onReveal }: {
  contactRevealed: boolean; revealLoading: boolean; onReveal: () => void;
}) {
  return (
    <>
      {/* Profile header */}
      <div className="px-7 pt-6 pb-6 border-b border-gray-100">
        <div className="flex items-start gap-5">
          <div className="w-24 h-24 rounded-2xl flex-shrink-0 overflow-hidden">
            {contactRevealed ? (
              <div className="w-full h-full bg-gradient-to-br from-[#0DC2FF] to-[#127EE3] flex items-center justify-center">
                <span className="text-white text-2xl font-black">{REVEALED_PHOTO_INITIALS}</span>
              </div>
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-12 h-12 text-gray-400" stroke="currentColor" strokeWidth="1.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-[22px] font-bold text-[#1A1A2E]">
                  {contactRevealed ? REVEALED_NAME : "Senior Product Designer"}
                </h3>
                <p className="text-[15px] font-semibold text-[#127EE3] mt-0.5">LINE MAN Wongnai</p>
              </div>
              <div className="flex-shrink-0 flex items-center justify-center">
                <img src="/src/assets/Super_Resume_LOGO.svg" alt="Super Resume" className="h-9 w-auto object-contain" />
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-gray-500">
              {contactRevealed ? (
                <>
                  <span className="flex items-center gap-1.5 text-[#1A1A2E] font-medium"><Phone className="w-3.5 h-3.5 text-[#0DC2FF]" />{REVEALED_PHONE}</span>
                  <span className="flex items-center gap-1.5 text-[#1A1A2E] font-medium"><Mail className="w-3.5 h-3.5 text-[#0DC2FF]" />{REVEALED_EMAIL}</span>
                </>
              ) : (
                <>
                  <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" />09x-xxx-xxxx</span>
                  <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" />***@gmail.com</span>
                </>
              )}
              <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />กรุงเทพฯ</span>
            </div>
            <div className="mt-1.5 text-[13px] text-gray-500">
              <span className="flex items-center gap-1.5"><GraduationCap className="w-3.5 h-3.5" />จุฬาลงกรณ์มหาวิทยาลัย นิเทศศิลป์</span>
            </div>
            <div className="mt-3 flex items-center gap-3 flex-wrap">
              <span className="text-[13px] text-gray-500">ปัจจุบัน: <strong className="text-[#1A1A2E]">75,000 บาท/เดือน</strong></span>
              <span className="text-gray-300">|</span>
              <span className="text-[13px] text-gray-500">คาดหวัง: <strong className="text-[#1A1A2E]">80,000–95,000 บาท/เดือน</strong></span>
            </div>
            <div className="mt-3">
              {contactRevealed ? (
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-100 text-[13px] font-semibold text-emerald-600">
                  <User className="w-3.5 h-3.5" />
                  เปิดเผยข้อมูลแล้ว
                </div>
              ) : (
                <button onClick={onReveal} disabled={revealLoading}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0DC2FF]/10 border border-[#0DC2FF]/30 text-[13px] font-semibold text-[#127EE3] hover:bg-[#0DC2FF]/20 transition-colors disabled:opacity-60"
                >
                  {revealLoading ? (
                    <><span className="w-3.5 h-3.5 border-2 border-[#0DC2FF] border-t-transparent rounded-full animate-spin" />กำลังเปิดเผย...</>
                  ) : (
                    <><Eye className="w-3.5 h-3.5" />ดูข้อมูลการติดต่อ</>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <CollapsibleSection title="My Lifestyle in Action" icon={<Star className="w-4 h-4 text-amber-400" />} defaultOpen={true}>
        <div className="grid grid-cols-4 gap-2 mt-1">
          {[
            { label: "Photography projects", bg: "from-blue-100 to-blue-200" },
            { label: "International design conf.", bg: "from-emerald-100 to-emerald-200" },
            { label: "Side project showcase", bg: "from-amber-100 to-amber-200" },
            { label: "Hiking & outdoors", bg: "from-rose-100 to-rose-200" },
          ].map((item, i) => (
            <div key={i} className={`aspect-square rounded-xl bg-gradient-to-br ${item.bg} flex items-end p-2.5`}>
              <span className="text-[10px] font-medium text-gray-600 leading-tight">{item.label}</span>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="What Drives Me" icon={<Star className="w-4 h-4 text-[#0DC2FF]" />} defaultOpen={true}>
        <ul className="space-y-2 mb-3 mt-1">
          <li className="flex gap-2.5 text-[14px] text-gray-700"><span className="w-1.5 h-1.5 rounded-full bg-[#0DC2FF] flex-shrink-0 mt-[7px]" />สร้างงาน design ที่มีผลกระทบต่อผู้ใช้งานจริง ไม่ใช่แค่สวยงาม</li>
          <li className="flex gap-2.5 text-[14px] text-gray-700"><span className="w-1.5 h-1.5 rounded-full bg-[#0DC2FF] flex-shrink-0 mt-[7px]" />เติบโตเป็น design leader ที่ mentor คนรุ่นต่อไปได้</li>
        </ul>
        <p className="text-[13px] text-gray-600 leading-[1.7] bg-gray-50 rounded-xl p-4">
          ผมเชื่อว่า great design ไม่ใช่แค่สิ่งที่สวยงาม แต่คือสิ่งที่แก้ปัญหาได้จริงและทำให้ชีวิตคนง่ายขึ้น
        </p>
      </CollapsibleSection>

      <CollapsibleSection title="Experience" icon={<Briefcase className="w-4 h-4 text-gray-400" />} defaultOpen={true}>
        <div className="space-y-5 mt-1">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#0DC2FF]/10 flex items-center justify-center flex-shrink-0 text-[10px] font-black text-[#0DC2FF]">LMW</div>
            <div className="flex-1">
              <p className="text-[15px] font-bold text-[#1A1A2E]">Senior Product Designer</p>
              <p className="text-[13px] text-[#127EE3] font-semibold mt-0.5">LINE MAN Wongnai</p>
              <p className="text-[12px] text-gray-400 mt-1">Full Time · มี.ค. 2020 – ปัจจุบัน (4+ ปี) · 75,000 บาท/เดือน</p>
              <div className="mt-3 space-y-1.5">
                <p className="flex gap-2 text-[12.5px] text-gray-700"><span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0 mt-[7px]" />ออกแบบ UX/UI ให้ feature หลักของ LINE MAN ตั้งแต่ discovery ถึง launch</p>
                <p className="flex gap-2 text-[12.5px] text-gray-700"><span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0 mt-[7px]" />นำ design system ทีม 8 คน พัฒนา component library กว่า 120 components</p>
                <p className="flex gap-2 text-[12.5px] text-gray-700"><span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0 mt-[7px]" />วาง user research framework ลด design rework ลง 35%</p>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0 text-[10px] font-black text-amber-600">SCB</div>
            <div className="flex-1">
              <p className="text-[15px] font-bold text-[#1A1A2E]">UX Designer</p>
              <p className="text-[13px] text-[#127EE3] font-semibold mt-0.5">SCB (Siam Commercial Bank)</p>
              <p className="text-[12px] text-gray-400 mt-1">Full Time · มิ.ย. 2018 – ก.พ. 2020 (1 ปี 8 เดือน)</p>
              <div className="mt-2.5 space-y-1.5">
                <p className="flex gap-2 text-[12.5px] text-gray-700"><span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0 mt-[7px]" />ออกแบบ mobile banking flow ลด step checkout จาก 7 เหลือ 3 ขั้นตอน</p>
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Education" icon={<GraduationCap className="w-4 h-4 text-gray-400" />} defaultOpen={true}>
        <div className="flex gap-4 mt-1">
          <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center flex-shrink-0 text-[10px] font-black text-rose-500">CU</div>
          <div>
            <p className="text-[15px] font-bold text-[#1A1A2E]">จุฬาลงกรณ์มหาวิทยาลัย</p>
            <p className="text-[13.5px] text-gray-600 mt-0.5">ปริญญาตรี นิเทศศิลป์ สาขา Visual Communication</p>
            <p className="text-[12px] text-gray-400 mt-1">ปีที่จบ 2018 · GPA: 3.72</p>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Skills and Languages" icon={<Star className="w-4 h-4 text-gray-400" />} defaultOpen={true}>
        <div className="space-y-4 mt-1">
          <div>
            <p className="text-[12.5px] font-bold text-[#1A1A2E] mb-2 flex items-center gap-2"><Dumbbell className="w-3.5 h-3.5 text-gray-400" />My Skills</p>
            <p className="text-[13.5px] text-gray-700">Figma, Design System, Prototyping, User Research, Motion Design, A/B Testing</p>
          </div>
          <div>
            <p className="text-[12.5px] font-bold text-[#1A1A2E] mb-2 flex items-center gap-2"><Music className="w-3.5 h-3.5 text-gray-400" />Music I Love</p>
            <p className="text-[13.5px] text-gray-700">Indie · Lo-Fi · Jazz · Electronic · Acoustic</p>
          </div>
          <div>
            <p className="text-[12.5px] font-bold text-[#1A1A2E] mb-2 flex items-center gap-2"><Languages className="w-3.5 h-3.5 text-gray-400" />Languages</p>
            <div className="space-y-2.5">
              <div><p className="text-[14px] font-semibold text-[#1A1A2E]">ภาษาไทย</p><p className="text-[12px] text-gray-400 mt-0.5">Native</p></div>
              <div>
                <p className="text-[14px] font-semibold text-[#1A1A2E]">English</p>
                <p className="text-[13px] text-gray-600 mt-0.5">Listening: Advanced · Speaking: Upper-Intermediate · Reading: Advanced</p>
                <p className="text-[13px] text-[#0DC2FF] font-semibold mt-1">TOEIC: 885</p>
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <div className="h-6" />
    </>
  );
}

function AIAnalysisContent() {
  const matchScore = 87;

  return (
    <div>
      <div className="px-7 pt-6 pb-5">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-[#127EE3]" />
              <span className="text-[11px] font-bold text-[#127EE3] uppercase tracking-widest">AI Analysis</span>
            </div>
            <h4 className="text-[18px] font-bold text-[#1A1A2E]">Senior Product Designer</h4>
            <p className="text-[13px] text-gray-400 mt-0.5">LINE MAN Wongnai · 4+ ปี</p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-[36px] font-black leading-none text-[#127EE3]">{matchScore}</p>
            <p className="text-[11px] text-gray-400 font-medium -mt-0.5">คะแนน match</p>
          </div>
        </div>
        <p className="text-[13.5px] text-gray-600 leading-[1.75]">
          ผู้สมัครมีทักษะ UX/UI ครบ pipeline ตั้งแต่ research ถึง delivery จบจุฬาฯ นิเทศศิลป์ GPA 3.72 ทำงานที่ LINE MAN มา 4 ปี มีประสบการณ์ design system และ cross-functional collaboration โดยตรง
        </p>
      </div>

      <div className="border-t border-gray-100" />

      {/* ① Why this candidate stands out */}
      <div className="px-7 py-5">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4">① Why this candidate stands out</p>
        <div className="space-y-4">
          {[
            {
              headline: "ประสบการณ์ end-to-end design system ที่ scale จริง (120+ components)",
              detail: "ไม่ใช่แค่ออกแบบหน้าตา — เธอวาง architecture ของ design system ที่ทีมทั้งหมดใช้งานจริงใน production มาแล้ว สะท้อนความเข้าใจทั้งในฝั่ง designer และ engineer",
            },
            {
              headline: "วาง user research framework ลด rework ได้จริง 35%",
              detail: "สร้าง process ที่ทำให้ทีมตัดสินใจด้วยข้อมูล ไม่ใช่ความรู้สึก — ผลลัพธ์วัดได้จริงเป็นตัวเลข ไม่ใช่แค่พูดว่า 'ทำ research'",
            },
            {
              headline: "จบจุฬาฯ นิเทศศิลป์ GPA 3.72 — ความรับผิดชอบสูง",
              detail: "GPA ระดับนี้บอกว่ามีวินัยและความตั้งใจจริงในช่วงเรียน — ไม่ใช่แค่เรียนผ่าน เมื่อรวมกับสาขาที่ตรงสาย ทำให้มีทั้งพื้นฐานเชิงทฤษฎีและทักษะปฏิบัติ",
            },
            {
              headline: "ทำงาน LINE MAN Wongnai มา 4 ปี — stability และ trust สูง",
              detail: "องค์กรไม่ให้คนอยู่นานถ้าไม่ deliver ได้จริง — 4 ปีที่ผ่านมาสะท้อนว่าเธอสร้างคุณค่าให้ทีมอย่างต่อเนื่อง ไม่ใช่แค่ผ่านช่วง probation",
            },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              </div>
              <div>
                <p className="text-[13.5px] font-semibold text-[#1A1A2E] leading-snug">{item.headline}</p>
                <p className="text-[12.5px] text-gray-500 mt-0.5 leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 space-y-3">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">ข้อควรระวัง</p>
          {[
            { headline: "เงินเดือนคาดหวัง 80–95k อาจสูงกว่า budget ควรตรวจสอบ", detail: "ประสบการณ์และ portfolio ที่แข็งแกร่งทำให้ความคาดหวังเรื่องค่าตอบแทนสูงขึ้นตามธรรมชาติ — ควร clarify ก่อนนัด interview รอบแรก" },
          ].map((c, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                <AlertCircle className="w-3 h-3 text-amber-500" />
              </div>
              <div>
                <p className="text-[13.5px] font-semibold text-gray-700 leading-snug">{c.headline}</p>
                <p className="text-[12.5px] text-gray-500 mt-0.5 leading-relaxed">{c.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100" />

      {/* ② ตัวตน */}
      <div className="px-7 py-5">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4">② ตัวตน</p>

        <div className="grid grid-cols-2 gap-3 mb-4">
          {/* Strengths persona */}
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">จากจุดแข็ง</p>
            <p className="text-[13px] font-bold text-[#1A1A2E] mb-3 leading-snug">"คนที่ทำงานได้กว้าง กล้าลงมือ และไม่หยุดพัฒนาตัวเอง"</p>
            <div className="space-y-2">
              {[
                { label: "Career Growth", icon: <TrendingUp className="w-3 h-3 text-[#127EE3]" />, value: "เติบโตจาก Designer → Senior ใน 2 ปี — ไม่หยุดนิ่ง" },
                { label: "Reliability", icon: <Shield className="w-3 h-3 text-gray-400" />, value: "อยู่กับองค์กรเดิมนาน trust ได้สูง" },
                { label: "Work Orientation", icon: <Target className="w-3 h-3 text-emerald-500" />, value: "มุ่งผลลัพธ์ที่วัดได้ ไม่ใช่แค่ทำสวย" },
                { label: "Work Style", icon: <Zap className="w-3 h-3 text-amber-500" />, value: "Validate ด้วย data ก่อน commit — ไม่เดา" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-lg bg-white flex items-center justify-center flex-shrink-0 border border-gray-100">{item.icon}</div>
                  <div>
                    <span className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wide">{item.label} </span>
                    <span className="text-[11.5px] text-gray-600">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hobbies persona */}
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">จาก Hobbies & Life</p>
            <p className="text-[13px] font-bold text-[#1A1A2E] mb-3 leading-snug">"ข้างในมีทั้งความอดทนและความใส่ใจในรายละเอียด — ไม่ใช่แค่คนที่ขับเคลื่อนด้วยความเร็ว"</p>
            <div className="space-y-2.5">
              {[
                { activity: "กิจกรรมที่ต้องอดทน", insight: "ทำงานได้นานในสถานการณ์ที่ผลลัพธ์ยังไม่ชัด — ไม่หมดแรงเมื่อความสำเร็จช้า" },
                { activity: "กิจกรรมที่ต้องละเอียด", insight: "ในชีวิตส่วนตัวก็ให้ความสำคัญกับทุกรายละเอียด — เหมือนในที่ทำงาน" },
                { activity: "กิจกรรมสังคม / ทีม", insight: "เคยคุ้นกับพลวัตของกลุ่ม รู้ว่าต้องอ่านคนและจังหวะให้ถูก" },
              ].map((item, i) => (
                <div key={i} className="border-l-2 border-gray-200 pl-2.5">
                  <p className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wide leading-none">{item.activity}</p>
                  <p className="text-[11.5px] text-gray-600 mt-0.5 leading-relaxed">{item.insight}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Synthesis */}
        <div className="bg-[#1A1A2E]/[0.03] rounded-2xl px-5 py-4 border border-[#1A1A2E]/[0.07]">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">เมื่อผสานกัน — เธอเป็นคนแบบไหน</p>
          <p className="text-[13.5px] text-[#1A1A2E] leading-[1.8] font-medium">
            คนที่ <span className="font-bold">ขับเคลื่อนได้แรงเมื่อจำเป็น</span> แต่ยัง<span className="font-bold">อดทนรอได้เมื่อสถานการณ์ต้องการ</span> — ไม่ได้ทำงานหนักเพื่อพิสูจน์ตัวเอง แต่ทำเพราะ<span className="font-bold">อยากเห็นผลลัพธ์ที่ดีจริงๆ</span>
          </p>
          <p className="text-[12.5px] text-gray-500 mt-1.5 leading-relaxed">ให้งานที่มีทั้งความท้าทายเชิงกลยุทธ์และการลงมือทำจริง — จะได้เห็นเธอในเวอร์ชันที่ดีที่สุด</p>
        </div>
      </div>

      <div className="border-t border-gray-100" />

      {/* ③ Behavioral Signals */}
      <div className="px-7 py-5">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">③ Behavioral Signals</p>
        <p className="text-[12px] text-gray-400 mb-5 leading-relaxed">วิเคราะห์เชิงลึกจาก AI — อ้างอิงจากประสบการณ์, จุดแข็ง, สไตล์การทำงาน และกิจกรรมในชีวิต</p>
        <div className="space-y-4">
          {[
            {
              star: "ดาวคู่มิตร",
              label: "วิธีทำงานร่วมกับผู้อื่น",
              body: "เข้าร่วมทีมเพื่อผลักดันความคืบหน้า ไม่ใช่เพื่อรับบทบาทแบบตั้งรับ — แบ่งงานชัด คาดหวังให้ทุกคนรับผิดชอบในส่วนของตัวเอง",
              note: "มิตรในแบบที่ช่วยให้งานเดิน ไม่ใช่มิตรเพื่อรักษาบรรยากาศกลมเกลียวเป็นเป้าหมายหลัก",
            },
            {
              star: "ดาวการแสดงออก",
              label: "วิธีสื่อสารและสร้างสรรค์",
              body: "สื่อสารตรงไปตรงมา ใช้งานได้จริง จัดวางไอเดียโดยยึดว่าอะไรใช้ได้ในตลาดและทำได้จริงภายใต้ทรัพยากรที่มีอยู่",
              note: "ไม่สร้างงานเพื่อแสดงออก แต่สร้างโดยมีผลลัพธ์ปลายทางอยู่ในใจ — เหมาะกับ SME ที่ต้องเปลี่ยนไอเดียให้เป็นแคมเปญได้เอง",
            },
            {
              star: "ดาวความมั่งคั่ง",
              label: "วิธีขับเคลื่อนผลลัพธ์",
              body: "ต้องการเห็นแรงส่งและความคืบหน้าที่จับต้องได้ — ทำงานเชื่อมการตลาดเข้ากับผลการขายและการเปลี่ยนลูกค้าให้เป็นยอดขายได้โดยตรง",
              note: "อาจหมดพลังในบทบาทที่ความพยายามทั้งหมดจมหายไปกับกระบวนการ โดยไม่มีผลลัพธ์ที่มองเห็นได้ชัด",
            },
            {
              star: "ดาวอิทธิพล",
              label: "วิธีรับมือกับอำนาจและโครงสร้าง",
              body: "เคารพอำนาจเมื่ออำนาจนั้นมีความสามารถและมีประโยชน์จริง — ต้องการเป้าหมายชัดเจน พื้นที่ให้ลงมือทำ และหัวหน้าที่ตัดสินใจได้",
              note: "ภาพตัวตนที่ผูกกับภาวะผู้นำบ่งบอกว่าต้องการเติบโตสู่การมีอำนาจตัดสินใจ บทบาทที่แบนเกินไปอาจรั้งไว้ไม่ได้นาน",
            },
            {
              star: "ดาวทรัพยากร",
              label: "วิธีเรียนรู้และเติบโต",
              body: "เรียนรู้ได้ดีที่สุดผ่านการลงมือเจอสถานการณ์จริง ไม่รอจนกว่าจะรู้สึกว่าตัวเองพร้อมเต็มที่ — สร้างความสามารถจากการลงมือทำงานจริง",
              note: "รูปแบบการพัฒนาเอนเอียงไปทางประสบการณ์มากกว่าระบบ อาจต้องการแรงสนับสนุนด้าน documentation และ analytics ในองค์กรขนาดใหญ่",
            },
          ].map((item, i) => (
            <div key={i} className="flex gap-3">
              <div className="flex flex-col items-center gap-1 flex-shrink-0">
                <div className="w-2 h-2 rounded-full bg-[#127EE3] mt-1.5 flex-shrink-0" />
                {i < 4 && <div className="w-px flex-1 bg-gray-100 min-h-[28px]" />}
              </div>
              <div className="pb-1 flex-1">
                <p className="text-[13px] font-semibold text-[#1A1A2E] mb-1 leading-snug">{item.label}</p>
                <p className="text-[12.5px] text-gray-600 leading-[1.65]">{item.body}</p>
                <p className="text-[11.5px] text-gray-400 mt-1 leading-relaxed italic">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100" />

      <div className="px-7 py-5">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">สรุปสำหรับ HR</p>
        <p className="text-[14px] text-[#1A1A2E] leading-[1.75]">
          อนันต์คือคนที่{" "}
          <span className="font-bold">"design ได้ระดับ senior — validate ด้วย data และสร้าง system ให้ทีมได้"</span>
          {" "}— เหมาะกับ role ที่ต้องการคนมากกว่าแค่ visual designer
        </p>
      </div>

      <div className="border-t border-gray-100" />

      <div className="px-7 py-5">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">④ คำถามสัมภาษณ์ (AI แนะนำ)</p>
        <div className="space-y-3">
          {[
            { category: "Design System", q: "Design system ที่คุณดูแลมี 120 components เกิดจากความต้องการอะไร และ maintain อย่างไร" },
            { category: "Research", q: "บอก framework ที่คุณวางไว้สำหรับ user research — มันช่วยลด rework ได้อย่างไรในทางปฏิบัติ" },
            { category: "Collaboration", q: "เล่าถึงครั้งที่คุณต้องโน้มน้าว PM หรือ Engineering เปลี่ยน direction จาก user data" },
            { category: "Growth", q: "ใน 2–3 ปีข้างหน้า คุณอยากเป็น IC ระดับสูงขึ้น หรืออยากโต manage คน" },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="text-[10px] font-bold text-[#127EE3] bg-[#127EE3]/8 px-2 py-1 rounded-lg flex-shrink-0 mt-0.5 whitespace-nowrap">{item.category}</span>
              <p className="text-[13px] text-gray-600 leading-relaxed">{item.q}</p>
            </div>
          ))}
        </div>
      </div>

      {/* AI Disclaimer Footnote */}
      <div className="mx-7 mb-6 mt-1 rounded-2xl bg-amber-50 border border-amber-100 px-5 py-4">
        <div className="flex items-start gap-3">
          <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-amber-600 text-[11px] font-black">!</span>
          </div>
          <div>
            <p className="text-[11.5px] font-bold text-amber-700 mb-1">เกี่ยวกับการวิเคราะห์ด้วย AI</p>
            <p className="text-[11.5px] text-amber-700/80 leading-[1.7]">
              การวิเคราะห์นี้มองเห็น <span className="font-semibold">potential และจุดแข็ง</span> เป็นหลัก — เราตั้งใจไม่ตัดสินในเชิงลบ เพราะเชื่อว่าแต่ละคนมีคุณค่าในบริบทที่เหมาะสม
            </p>
            <p className="text-[11.5px] text-amber-700/80 leading-[1.7] mt-1.5">
              ก่อนตัดสินใจ ให้ <span className="font-semibold">ดูเรซูเม่จริงประกอบ</span> พิจารณาความเหมาะสมกับตำแหน่งและช่วงเงินเดือนด้วยตัวเอง AI วิเคราะห์ใช้เป็นข้อมูลประกอบการพิจารณา ไม่ใช่บทสรุปสุดท้าย <span className="font-semibold">AI อาจมีความคลาดเคลื่อนได้</span> โปรดใช้วิจารณญาณของคุณในการตัดสินใจเสมอ
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

type PipelineStage = "new" | "shortlisted" | "interview_1" | "interview_2" | "referred" | "hired" | "rejected";

const PIPELINE_STAGES: { key: PipelineStage; label: string; color: string; bg: string }[] = [
  { key: "new", label: "ใหม่", color: "text-gray-600", bg: "bg-gray-100" },
  { key: "shortlisted", label: "Shortlist", color: "text-blue-700", bg: "bg-blue-50" },
  { key: "interview_1", label: "สัมภาษณ์รอบ 1", color: "text-amber-700", bg: "bg-amber-50" },
  { key: "interview_2", label: "สัมภาษณ์รอบ 2", color: "text-orange-700", bg: "bg-orange-50" },
  { key: "referred", label: "ส่งต่อพิจารณา", color: "text-sky-700", bg: "bg-sky-50" },
  { key: "hired", label: "รับเข้าทำงาน", color: "text-emerald-700", bg: "bg-emerald-50" },
  { key: "rejected", label: "ไม่ผ่าน", color: "text-red-600", bg: "bg-red-50" },
];

interface ReferContact {
  id: string;
  name: string;
  title: string;
  email: string;
  department: string;
  initials: string;
  color: string;
}

function ManageContent() {
  const [stage, setStage] = useState<PipelineStage>("shortlisted");
  const [note, setNote] = useState("");
  const [referQuery, setReferQuery] = useState("");
  const [referContacts, setReferContacts] = useState<ReferContact[]>([]);
  const [offerSalary, setOfferSalary] = useState("");

  const activeStage = PIPELINE_STAGES.find((s) => s.key === stage)!;

  return (
    <div className="px-7 py-6 space-y-6">

      {/* Current status */}
      <div>
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">สถานะปัจจุบัน</p>
        <div className="flex flex-wrap gap-2">
          {PIPELINE_STAGES.map((s) => (
            <button
              key={s.key}
              onClick={() => setStage(s.key)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-[13px] font-semibold transition-all border ${
                stage === s.key
                  ? `${s.bg} ${s.color} border-current/20 shadow-sm`
                  : "bg-white text-gray-400 border-gray-100 hover:border-gray-200 hover:text-gray-600"
              }`}
            >
              {stage === s.key && <CheckCircle2 className="w-3.5 h-3.5" />}
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Actions</p>

        {/* Row 1: Primary decision actions */}
        <div className="grid grid-cols-2 gap-2 mb-2">
          <button
            onClick={() => setStage("shortlisted")}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-[13px] font-semibold transition-all ${
              stage === "shortlisted"
                ? "bg-[#00ADEF]/10 border-[#00ADEF] text-[#00ADEF]"
                : "bg-white border-[#00ADEF] text-[#00ADEF] hover:bg-[#00ADEF]/5"
            }`}
          >
            <ThumbsUp className="w-4 h-4 flex-shrink-0" />
            Shortlist
          </button>
          <button
            onClick={() => setStage("rejected")}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-[13px] font-semibold transition-all ${
              stage === "rejected"
                ? "bg-red-50 border-red-300 text-red-600"
                : "bg-white border-red-200 text-red-500 hover:bg-red-50 hover:border-red-300"
            }`}
          >
            <ThumbsDown className="w-4 h-4 flex-shrink-0" />
            ไม่ผ่านการคัดเลือก
          </button>
        </div>

        {/* Row 2: Secondary actions */}
        <div className="grid grid-cols-4 gap-2">
          <button
            className="flex flex-col items-center justify-center gap-1.5 px-2 py-3 rounded-xl border border-gray-200 bg-white text-[12px] font-semibold text-gray-600 hover:border-gray-300 hover:bg-gray-50 transition-all"
          >
            <MessageCircle className="w-4 h-4 flex-shrink-0" />
            ส่งข้อความ
          </button>
          <button
            onClick={() => setStage("interview_1")}
            className={`flex flex-col items-center justify-center gap-1.5 px-2 py-3 rounded-xl border text-[12px] font-semibold transition-all ${
              stage === "interview_1" || stage === "interview_2"
                ? "bg-amber-50 border-amber-300 text-amber-600"
                : "bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50"
            }`}
          >
            <Calendar className="w-4 h-4 flex-shrink-0" />
            นัดสัมภาษณ์
          </button>
          <button
            onClick={() => setStage("referred")}
            className={`flex flex-col items-center justify-center gap-1.5 px-2 py-3 rounded-xl border text-[12px] font-semibold transition-all ${
              stage === "referred"
                ? "bg-sky-50 border-sky-300 text-sky-600"
                : "bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50"
            }`}
          >
            <Users2 className="w-4 h-4 flex-shrink-0" />
            ส่งต่อพิจารณา
          </button>
          <button
            onClick={() => setStage("hired")}
            className={`flex flex-col items-center justify-center gap-1.5 px-2 py-3 rounded-xl border text-[12px] font-semibold transition-all ${
              stage === "hired"
                ? "bg-emerald-50 border-emerald-300 text-emerald-600"
                : "bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50"
            }`}
          >
            <Award className="w-4 h-4 flex-shrink-0" />
            รับเข้าทำงาน
          </button>
        </div>
      </div>

      {/* Context fields based on stage */}
      {(stage === "interview_1" || stage === "interview_2") && (
        <div>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">นัดสัมภาษณ์</p>
          <InterviewScheduler
            candidateName="Senior Product Designer"
            candidateTitle="LINE MAN Wongnai"
          />
        </div>
      )}

      {stage === "referred" && (
        <div>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">ส่งต่อให้</p>
          <ReferToInput
            value={referQuery}
            onChange={setReferQuery}
            selectedContacts={referContacts}
            onSelectContact={(c) => setReferContacts((prev) => [...prev, c])}
            onRemoveContact={(id) => setReferContacts((prev) => prev.filter((c) => c.id !== id))}
          />
          {(referContacts.length > 0 || referQuery) && (
            <button className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 bg-sky-500 text-white text-[13px] font-bold rounded-xl hover:bg-sky-600 transition-colors">
              <Send className="w-3.5 h-3.5" />
              ส่งต่อพร้อม AI Summary
            </button>
          )}
        </div>
      )}

      {stage === "hired" && (
        <div>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">รายละเอียด Offer</p>
          <div className="space-y-2">
            <input
              type="text"
              value={offerSalary}
              onChange={(e) => setOfferSalary(e.target.value)}
              placeholder="เงินเดือนที่เสนอ เช่น 80,000 บาท"
              className="w-full px-3.5 py-2.5 text-[13px] bg-[#F0F2F5] rounded-xl border border-transparent focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all placeholder:text-gray-400"
            />
            <input
              type="text"
              placeholder="วันเริ่มงาน เช่น 1 พฤษภาคม 2568"
              className="w-full px-3.5 py-2.5 text-[13px] bg-[#F0F2F5] rounded-xl border border-transparent focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all placeholder:text-gray-400"
            />
            <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-emerald-500 text-white text-[13px] font-bold rounded-xl hover:bg-emerald-600 transition-colors">
              <Send className="w-3.5 h-3.5" />
              ส่ง Offer Letter
            </button>
          </div>
        </div>
      )}

      {/* HR Note */}
      <div>
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">บันทึก HR</p>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="บันทึกความเห็น, คะแนนหลังสัมภาษณ์, หรือ note เพิ่มเติม..."
          rows={4}
          className="w-full px-3.5 py-2.5 text-[13px] bg-[#F0F2F5] rounded-xl border border-transparent focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all resize-none placeholder:text-gray-400"
        />
        <button className="mt-2 w-full flex items-center justify-center gap-2 py-2.5 bg-[#1A1A2E] text-white text-[13px] font-semibold rounded-xl hover:bg-[#2a2a3e] transition-colors">
          <UserCheck className="w-4 h-4" />
          บันทึกข้อมูล
        </button>
      </div>

      <div className="h-2" />
    </div>
  );
}

export default function ResumePanel({ onClose }: ResumePanelProps) {
  const [tab, setTab] = useState<"resume" | "ai" | "manage">("resume");
  const [contactRevealed, setContactRevealed] = useState(false);
  const [revealLoading, setRevealLoading] = useState(false);

  const handleReveal = () => {
    setRevealLoading(true);
    setTimeout(() => { setRevealLoading(false); setContactRevealed(true); }, 900);
  };

  const tabs = [
    { key: "resume" as const, label: "Resume", icon: <FileText className="w-3.5 h-3.5" /> },
    { key: "ai" as const, label: "AI วิเคราะห์", icon: <Sparkles className="w-3.5 h-3.5" /> },
    { key: "manage" as const, label: "จัดการ", icon: <UserCheck className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-[820px] max-w-[92vw] h-full bg-white shadow-2xl flex flex-col animate-slide-in-right overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-7 py-4 border-b border-gray-100 flex-shrink-0 bg-white">
          <div>
            <p className="text-[11px] font-bold text-[#127EE3] uppercase tracking-widest">Super Resume</p>
            <h2 className="text-[18px] font-bold text-[#1A1A2E] mt-0.5">
              {contactRevealed ? REVEALED_NAME : "Profile Preview"}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-[#F0F2F5] rounded-xl">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[12.5px] font-semibold transition-all ${
                    tab === t.key ? "bg-white text-[#127EE3] shadow-sm" : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  {t.icon}
                  {t.label}
                </button>
              ))}
            </div>
            <button onClick={onClose} className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {tab === "resume" && (
            <ResumeContent
              contactRevealed={contactRevealed}
              revealLoading={revealLoading}
              onReveal={handleReveal}
            />
          )}
          {tab === "ai" && <AIAnalysisContent />}
          {tab === "manage" && <ManageContent />}
        </div>

        {/* Bottom action bar — only on resume tab */}
        {tab === "resume" && (
          <div className="flex-shrink-0 border-t border-gray-100 bg-white px-6 py-3.5">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setTab("manage")}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#127EE3] text-white text-[13.5px] font-bold rounded-xl hover:bg-[#0f6bc7] transition-colors"
              >
                <ThumbsUp className="w-4 h-4" />
                Shortlist
              </button>
              <button
                onClick={() => setTab("manage")}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F0F2F5] text-gray-600 text-[13px] font-medium rounded-xl hover:bg-gray-200 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                ส่งข้อความ
              </button>
              <button
                onClick={() => setTab("manage")}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F0F2F5] text-gray-600 text-[13px] font-medium rounded-xl hover:bg-gray-200 transition-colors whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                นัดสัมภาษณ์
              </button>
              <button
                onClick={() => setTab("manage")}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F0F2F5] text-gray-600 text-[13px] font-medium rounded-xl hover:bg-gray-200 transition-colors whitespace-nowrap"
              >
                <Users2 className="w-4 h-4" />
                ส่งต่อ
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
