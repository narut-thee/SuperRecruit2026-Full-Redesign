import { useState, useRef, useEffect } from "react";
import {
  Search, Send, Paperclip, ChevronDown, Check, CheckCheck,
  MapPin, Briefcase, Star, Clock, Filter, X, Phone, Video,
  MoreHorizontal, Sparkles, ArrowLeft, FileText, Mail, Eye,
  ThumbsUp, HelpCircle, Clock3, ExternalLink, Building2
} from "lucide-react";

interface MessagesPageProps {
  onBack: () => void;
}

type MessageType = "text" | "email-sent" | "candidate-reply";

interface Message {
  id: string;
  sender: "hr" | "candidate" | "system";
  type: MessageType;
  text: string;
  time: string;
  read: boolean;
  candidateReply?: "interested" | "more-info" | "later";
}

interface Conversation {
  id: string;
  candidateName: string;
  candidateRole: string;
  candidateAvatar: string;
  jobPosition: string;
  jobId: string;
  companyName: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
  status: "active" | "pending" | "archived";
  initMethod: "email" | "direct";
  emailSubject: string;
  emailBody: string;
  messages: Message[];
  candidateDetails: {
    location: string;
    experience: string;
    education: string;
    matchScore: number;
    skills: string[];
    appliedDate: string;
  };
}

const JOB_POSITIONS = [
  { id: "all", label: "ทุกตำแหน่ง" },
  { id: "designer", label: "Senior Product Designer" },
  { id: "frontend", label: "Frontend Engineer" },
  { id: "marketing", label: "Marketing Manager" },
];

const CONVERSATIONS: Conversation[] = [
  {
    id: "c1",
    candidateName: "ปุณณวิช สุวรรณ",
    candidateRole: "Senior UX Designer",
    candidateAvatar: "ป",
    jobPosition: "Senior Product Designer",
    jobId: "designer",
    companyName: "TechFlow Co., Ltd.",
    lastMessage: "ขอบคุณมากเลยครับ รอฟังข่าวนะครับ",
    lastTime: "09:41",
    unread: 0,
    status: "active",
    initMethod: "email",
    emailSubject: "โอกาสพิเศษ — Senior Product Designer @ TechFlow",
    emailBody: `เรียน คุณปุณณวิช\n\nทีมงาน TechFlow Co., Ltd. ได้ติดตาม portfolio และผลงานของคุณมาสักระยะ และต้องบอกเลยว่าประทับใจมากครับ โดยเฉพาะ case study เรื่อง mobile banking experience ที่คุณทำ ถือว่าโดดเด่นมากในวงการ\n\nเราเปิดรับสมัครตำแหน่ง Senior Product Designer ซึ่งน่าจะเหมาะกับ background และความสามารถของคุณมากเลย\n\nไฮไลต์ของตำแหน่ง:\n• เงินเดือน 80,000 – 120,000 บาท/เดือน\n• Hybrid work (3 วันออฟฟิศ, 2 วัน WFH)\n• ทีมเล็ก autonomy สูง มีผลกระทบต่อ product จริง\n• ออฟฟิศย่านอโศก ใกล้ BTS\n\nถ้าสนใจ กดปุ่มด้านล่างเพื่อบอกให้เราทราบได้เลยนะครับ\n\nด้วยความนับถือ\nอลิสา สุขใจ — HR Manager, TechFlow Co., Ltd.`,
    messages: [
      { id: "m0", sender: "system", type: "email-sent", text: "ส่งอีเมลจีบแล้ว", time: "เมื่อวาน 14:00", read: true },
      { id: "m0r", sender: "candidate", type: "candidate-reply", text: "สนใจพูดคุยด้วย", time: "เมื่อวาน 14:18", read: true, candidateReply: "interested" },
      { id: "m1", sender: "hr", type: "text", text: "ยินดีมากเลยครับที่คุณสนใจ! ขอนัดคุยกันสั้น ๆ ได้เลยไหมครับ?", time: "เมื่อวาน 14:20", read: true },
      { id: "m2", sender: "candidate", type: "text", text: "ได้เลยครับ ช่วงบ่ายพรุ่งนี้ว่างครับ", time: "เมื่อวาน 15:03", read: true },
      { id: "m3", sender: "hr", type: "text", text: "แน่นอนครับ ตำแหน่ง Senior Product Designer ของเราเน้นงาน mobile-first design สำหรับ B2C platform ทีมเราเล็ก แต่มี autonomy สูงครับ เงินเดือน 80,000-120,000 บาท/เดือน", time: "เมื่อวาน 15:15", read: true },
      { id: "m4", sender: "candidate", type: "text", text: "ฟังดูน่าสนใจมากครับ ขอถามเรื่อง work from home policy หน่อยได้ไหมครับ?", time: "เมื่อวาน 16:22", read: true },
      { id: "m5", sender: "hr", type: "text", text: "เราทำ hybrid ครับ — มาออฟฟิศ 3 วัน WFH 2 วัน ออฟฟิศอยู่แถวอโศกครับ ใกล้ BTS สะดวกมาก", time: "เมื่อวาน 16:35", read: true },
      { id: "m6", sender: "candidate", type: "text", text: "ขอบคุณมากเลยครับ รอฟังข่าวนะครับ", time: "09:41", read: true },
    ],
    candidateDetails: {
      location: "กรุงเทพฯ",
      experience: "6 ปี",
      education: "ม.เกษตรศาสตร์ — Digital Design",
      matchScore: 94,
      skills: ["Figma", "Prototyping", "User Research", "Design System"],
      appliedDate: "2 วันที่แล้ว",
    },
  },
  {
    id: "c2",
    candidateName: "ณัฐนรี วิชัยดิษฐ์",
    candidateRole: "Product Designer",
    candidateAvatar: "ณ",
    jobPosition: "Senior Product Designer",
    jobId: "designer",
    companyName: "TechFlow Co., Ltd.",
    lastMessage: "ได้เลยค่ะ แต่ขอดูรายละเอียดงานก่อนนะคะ",
    lastTime: "เมื่อวาน",
    unread: 2,
    status: "active",
    initMethod: "email",
    emailSubject: "ชวนคุยเรื่องโอกาสใหม่ — Senior Product Designer",
    emailBody: `เรียน คุณณัฐนรี\n\nเราเห็น profile ของคุณบน Jobtopgun และประทับใจมากค่ะ คุณมีประสบการณ์ด้าน Product Design ที่ match กับที่เราต้องการพอดีเลย\n\nTechFlow กำลังมองหา Senior Product Designer ที่มีความสามารถด้าน iOS design และ Illustration เหมือนคุณ\n\nอยากชวนมาคุยกันสั้น ๆ ได้ไหมคะ?\n\nด้วยความนับถือ\nอลิสา สุขใจ`,
    messages: [
      { id: "m0", sender: "system", type: "email-sent", text: "ส่งอีเมลจีบแล้ว", time: "3 วันที่แล้ว 09:30", read: true },
      { id: "m0r", sender: "candidate", type: "candidate-reply", text: "ขอข้อมูลเพิ่มเติม", time: "3 วันที่แล้ว 10:15", read: true, candidateReply: "more-info" },
      { id: "m1", sender: "hr", type: "text", text: "สวัสดีค่ะ คุณณัฐนรี เราเห็น profile ของคุณบน Jobtopgun แล้วประทับใจมากเลยค่ะ", time: "3 วันที่แล้ว 10:00", read: true },
      { id: "m2", sender: "candidate", type: "text", text: "ขอบคุณค่ะ ดีใจที่ได้รับการติดต่อ ตอนนี้กำลังพิจารณาหลายที่อยู่ค่ะ", time: "3 วันที่แล้ว 11:30", read: true },
      { id: "m3", sender: "hr", type: "text", text: "เข้าใจค่ะ เราอยากให้มาลองคุยกันก่อน เพราะ culture ของเราน่าจะ match มาก อยากนัด video call 30 นาทีได้ไหมคะ?", time: "เมื่อวาน 09:15", read: true },
      { id: "m4", sender: "candidate", type: "text", text: "ได้เลยค่ะ แต่ขอดูรายละเอียดงานก่อนนะคะ", time: "เมื่อวาน 14:22", read: false },
    ],
    candidateDetails: {
      location: "กรุงเทพฯ",
      experience: "4 ปี",
      education: "จุฬาลงกรณ์มหาวิทยาลัย — Fine Arts",
      matchScore: 88,
      skills: ["Figma", "Adobe XD", "iOS Design", "Illustration"],
      appliedDate: "3 วันที่แล้ว",
    },
  },
  {
    id: "c3",
    candidateName: "กวีวัต ธรรมสุวรรณ",
    candidateRole: "Frontend Engineer",
    candidateAvatar: "ก",
    jobPosition: "Frontend Engineer",
    jobId: "frontend",
    companyName: "TechFlow Co., Ltd.",
    lastMessage: "ผมสนใจมากครับ เมื่อกี้ส่งไฟล์ให้แล้วนะครับ",
    lastTime: "อังคาร",
    unread: 0,
    status: "active",
    initMethod: "direct",
    emailSubject: "",
    emailBody: "",
    messages: [
      { id: "m1", sender: "hr", type: "text", text: "สวัสดีครับ คุณกวีวัต เราชอบ open source project ที่คุณทำมากเลยครับ โดยเฉพาะ React component library ที่ได้ 2k stars", time: "อังคาร 11:00", read: true },
      { id: "m2", sender: "candidate", type: "text", text: "ขอบคุณมากครับ นั่นเป็น side project ที่ผมทำมา 2 ปีแล้วครับ", time: "อังคาร 11:45", read: true },
      { id: "m3", sender: "hr", type: "text", text: "น่าประทับใจมากเลยครับ ทางเรามีตำแหน่ง Frontend Engineer ที่น่าจะ match กับ skill ของคุณพอดี ส่ง portfolio มาดูได้เลยครับ", time: "อังคาร 13:00", read: true },
      { id: "m4", sender: "candidate", type: "text", text: "ผมสนใจมากครับ เมื่อกี้ส่งไฟล์ให้แล้วนะครับ", time: "อังคาร 13:22", read: true },
    ],
    candidateDetails: {
      location: "กรุงเทพฯ",
      experience: "5 ปี",
      education: "สจล. — Computer Engineering",
      matchScore: 91,
      skills: ["React", "TypeScript", "Next.js", "GraphQL", "Tailwind"],
      appliedDate: "5 วันที่แล้ว",
    },
  },
  {
    id: "c4",
    candidateName: "วริษฐา เกษมจิตร",
    candidateRole: "Marketing Manager",
    candidateAvatar: "ว",
    jobPosition: "Marketing Manager",
    jobId: "marketing",
    companyName: "TechFlow Co., Ltd.",
    lastMessage: "ขอนัดวันสัมภาษณ์ได้เลยค่ะ",
    lastTime: "จันทร์",
    unread: 1,
    status: "pending",
    initMethod: "email",
    emailSubject: "ร่วมทีม TechFlow — Marketing Manager",
    emailBody: `เรียน คุณวริษฐา\n\nเราประทับใจผลงานที่คุณทำ growth campaign ให้บริษัทก่อนหน้ามากค่ะ ยอดเติบโต 3x ใน 6 เดือนนั้นน่าทึ่งมากเลย\n\nTechFlow กำลังมองหา Marketing Manager ที่จะมาดูแล digital marketing ทั้งหมด และนำทีม 5 คนค่ะ เราเชื่อว่าคุณคือคนที่เราตามหา\n\nด้วยความนับถือ\nอลิสา สุขใจ`,
    messages: [
      { id: "m0", sender: "system", type: "email-sent", text: "ส่งอีเมลจีบแล้ว", time: "จันทร์ 09:00", read: true },
      { id: "m0r", sender: "candidate", type: "candidate-reply", text: "ไว้โอกาสหน้า", time: "จันทร์ 09:45", read: true, candidateReply: "later" },
      { id: "m1", sender: "hr", type: "text", text: "เข้าใจค่ะ ขอบคุณที่แจ้งนะคะ ถ้าถึงเวลาพร้อมแล้ว ยินดีคุยเสมอเลยค่ะ", time: "จันทร์ 10:00", read: true },
      { id: "m2", sender: "candidate", type: "text", text: "ขอบคุณมากค่ะ จริง ๆ แล้วตอนนี้สถานการณ์เปลี่ยนไปแล้วค่ะ อยากคุยเพิ่มได้ไหมคะ?", time: "จันทร์ 10:30", read: true },
      { id: "m3", sender: "hr", type: "text", text: "ยินดีมากเลยค่ะ! ตำแหน่ง Marketing Manager จะดูแล digital marketing ทั้งหมดของบริษัท มีทีมใต้บังคับบัญชา 5 คนค่ะ", time: "จันทร์ 11:00", read: true },
      { id: "m4", sender: "candidate", type: "text", text: "ขอนัดวันสัมภาษณ์ได้เลยค่ะ", time: "จันทร์ 15:10", read: false },
    ],
    candidateDetails: {
      location: "กรุงเทพฯ",
      experience: "7 ปี",
      education: "ม.ธรรมศาสตร์ — Business Administration",
      matchScore: 86,
      skills: ["Growth Hacking", "SEO/SEM", "Data Analytics", "Content Strategy"],
      appliedDate: "1 สัปดาห์ที่แล้ว",
    },
  },
];

const AVATAR_COLORS: Record<string, string> = {
  "ป": "from-blue-400 to-blue-600",
  "ณ": "from-rose-400 to-rose-600",
  "ก": "from-emerald-400 to-emerald-600",
  "ว": "from-amber-400 to-amber-600",
};

const REPLY_CONFIG = {
  interested: { label: "สนใจพูดคุยด้วย", icon: ThumbsUp, color: "bg-emerald-50 border-emerald-200 text-emerald-700", dot: "bg-emerald-500" },
  "more-info": { label: "ขอข้อมูลเพิ่มเติม", icon: HelpCircle, color: "bg-blue-50 border-blue-200 text-blue-700", dot: "bg-blue-500" },
  later: { label: "ไว้โอกาสหน้า", icon: Clock3, color: "bg-gray-50 border-gray-200 text-gray-600", dot: "bg-gray-400" },
};

function Avatar({ char, size = "md" }: { char: string; size?: "sm" | "md" | "lg" }) {
  const gradient = AVATAR_COLORS[char] || "from-[#0DC2FF] to-[#127EE3]";
  const sizeClass = size === "sm" ? "w-8 h-8 text-[12px]" : size === "lg" ? "w-11 h-11 text-[16px]" : "w-10 h-10 text-[14px]";
  return (
    <div className={`${sizeClass} rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-bold flex-shrink-0`}>
      {char}
    </div>
  );
}

function EmailPreviewModal({ conv, onClose }: { conv: Conversation; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white w-[640px] max-h-[85vh] rounded-xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-amber-50 border border-amber-100 rounded-lg flex items-center justify-center">
              <Mail className="w-4 h-4 text-amber-600" />
            </div>
            <div>
              <p className="text-[13px] font-bold text-[#1A1A2E]">Email Preview</p>
              <p className="text-[11px] text-gray-400">อีเมลที่ส่งไปหา {conv.candidateName}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors">
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="bg-[#F8F9FB] px-6 py-3 border-b border-gray-100 space-y-1.5">
            <div className="flex items-center gap-2 text-[12px]">
              <span className="text-gray-400 w-14 flex-shrink-0">จาก:</span>
              <span className="text-[#1A1A2E] font-medium">อลิสา สุขใจ &lt;alisa@techflow.co.th&gt;</span>
            </div>
            <div className="flex items-center gap-2 text-[12px]">
              <span className="text-gray-400 w-14 flex-shrink-0">ถึง:</span>
              <span className="text-[#1A1A2E] font-medium">{conv.candidateName}</span>
            </div>
            <div className="flex items-center gap-2 text-[12px]">
              <span className="text-gray-400 w-14 flex-shrink-0">หัวข้อ:</span>
              <span className="text-[#1A1A2E] font-semibold">{conv.emailSubject}</span>
            </div>
          </div>

          <div className="px-8 py-6">
            <div className="mb-6 flex items-center gap-2.5">
              <div className="w-9 h-9 bg-[#0DC2FF] rounded-lg flex items-center justify-center flex-shrink-0">
                <Building2 className="w-4.5 h-4.5 text-white" style={{ width: 18, height: 18 }} />
              </div>
              <div>
                <p className="text-[14px] font-bold text-[#1A1A2E]">{conv.companyName}</p>
                <p className="text-[11px] text-gray-400">Super Recruit — Talent Outreach</p>
              </div>
            </div>

            <div className="text-[14px] text-[#374151] leading-[1.8] whitespace-pre-line mb-8">
              {conv.emailBody}
            </div>

            <div className="border-t border-gray-100 pt-6">
              <p className="text-[12px] text-gray-500 font-semibold text-center mb-4">คุณ{conv.candidateName} รู้สึกอย่างไรกับโอกาสนี้?</p>
              <div className="flex gap-3 justify-center">
                <div className="flex-1 max-w-[170px] flex flex-col items-center gap-2 p-3.5 rounded-xl bg-emerald-50 border-2 border-emerald-200 cursor-default">
                  <div className="w-9 h-9 bg-emerald-100 rounded-full flex items-center justify-center">
                    <ThumbsUp className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="text-[12px] font-bold text-emerald-700 text-center leading-tight">สนใจพูดคุยด้วย</span>
                  <span className="text-[10px] text-emerald-600 text-center">เราจะติดต่อกลับทันที</span>
                </div>
                <div className="flex-1 max-w-[170px] flex flex-col items-center gap-2 p-3.5 rounded-xl bg-blue-50 border-2 border-blue-200 cursor-default">
                  <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center">
                    <HelpCircle className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-[12px] font-bold text-blue-700 text-center leading-tight">ขอข้อมูลเพิ่มเติม</span>
                  <span className="text-[10px] text-blue-600 text-center">ส่งรายละเอียดเพิ่ม</span>
                </div>
                <div className="flex-1 max-w-[170px] flex flex-col items-center gap-2 p-3.5 rounded-xl bg-gray-50 border-2 border-gray-200 cursor-default">
                  <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center">
                    <Clock3 className="w-4 h-4 text-gray-500" />
                  </div>
                  <span className="text-[12px] font-bold text-gray-600 text-center leading-tight">ไว้โอกาสหน้า</span>
                  <span className="text-[10px] text-gray-500 text-center">เก็บ profile ไว้ก่อน</span>
                </div>
              </div>
              <p className="text-[11px] text-gray-400 text-center mt-4">ปุ่มเหล่านี้จะอยู่ในอีเมลจริง · การตอบกลับจะแสดงใน Chat นี้</p>
            </div>
          </div>
        </div>

        <div className="px-6 py-3.5 border-t border-gray-100 bg-[#F8F9FB] flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11.5px] text-gray-500">
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Tracking link สำหรับ <span className="font-semibold">{conv.candidateName}</span></span>
          </div>
          <button onClick={onClose} className="px-4 py-1.5 bg-[#127EE3] text-white text-[12px] font-semibold rounded-lg hover:bg-[#0e6bc7] transition-colors">
            ปิด
          </button>
        </div>
      </div>
    </div>
  );
}

function EmailSentBubble({ msg, conv, onPreview }: { msg: Message; conv: Conversation; onPreview: () => void }) {
  return (
    <div className="flex justify-center my-2">
      <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 max-w-[380px] w-full">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center">
              <Mail className="w-3.5 h-3.5 text-amber-600" />
            </div>
            <span className="text-[12px] font-bold text-amber-800">ส่งอีเมลจีบ Top Pick</span>
          </div>
          <span className="text-[10.5px] text-amber-500">{msg.time}</span>
        </div>
        <p className="text-[12px] text-amber-700 leading-relaxed line-clamp-2 mb-2.5">
          <span className="font-semibold">{conv.emailSubject}</span>
        </p>
        <button
          onClick={onPreview}
          className="flex items-center gap-1.5 text-[11.5px] font-semibold text-amber-700 hover:text-amber-900 bg-amber-100 hover:bg-amber-200 transition-colors px-3 py-1.5 rounded-lg"
        >
          <Eye className="w-3.5 h-3.5" />
          Preview อีเมล
        </button>
      </div>
    </div>
  );
}

function CandidateReplyBubble({ msg }: { msg: Message }) {
  const reply = msg.candidateReply ? REPLY_CONFIG[msg.candidateReply] : null;
  if (!reply) return null;
  const Icon = reply.icon;
  return (
    <div className="flex justify-center my-1">
      <div className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border ${reply.color} max-w-[340px]`}>
        <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${msg.candidateReply === "interested" ? "bg-emerald-100" : msg.candidateReply === "more-info" ? "bg-blue-100" : "bg-gray-100"}`}>
          <Icon className="w-3 h-3" />
        </div>
        <div>
          <p className="text-[11px] font-medium opacity-70">Candidate ตอบกลับ</p>
          <p className="text-[13px] font-bold leading-tight">{reply.label}</p>
        </div>
        <span className="text-[10.5px] opacity-60 ml-auto flex-shrink-0">{msg.time}</span>
      </div>
    </div>
  );
}

export default function MessagesPage({ onBack }: MessagesPageProps) {
  const [selectedConv, setSelectedConv] = useState<Conversation>(CONVERSATIONS[0]);
  const [jobFilter, setJobFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [conversations, setConversations] = useState<Conversation[]>(CONVERSATIONS);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showEmailPreview, setShowEmailPreview] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const filtered = conversations.filter((c) => {
    const matchJob = jobFilter === "all" || c.jobId === jobFilter;
    const matchSearch = !searchQuery || c.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) || c.jobPosition.toLowerCase().includes(searchQuery.toLowerCase());
    return matchJob && matchSearch;
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedConv]);

  const sendMessage = () => {
    const text = newMessage.trim();
    if (!text) return;
    const msg: Message = {
      id: `m${Date.now()}`,
      sender: "hr",
      type: "text",
      text,
      time: new Date().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" }),
      read: false,
    };
    setConversations((prev) =>
      prev.map((c) =>
        c.id === selectedConv.id
          ? { ...c, messages: [...c.messages, msg], lastMessage: text, lastTime: msg.time }
          : c
      )
    );
    setSelectedConv((prev) => ({ ...prev, messages: [...prev.messages, msg], lastMessage: text, lastTime: msg.time }));
    setNewMessage("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const selectConv = (conv: Conversation) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === conv.id ? { ...c, unread: 0 } : c))
    );
    setSelectedConv({ ...conv, unread: 0 });
  };

  const currentJobLabel = JOB_POSITIONS.find((j) => j.id === jobFilter)?.label || "ทุกตำแหน่ง";

  const renderMessage = (msg: Message, i: number) => {
    if (msg.type === "email-sent") {
      return (
        <EmailSentBubble
          key={msg.id}
          msg={msg}
          conv={selectedConv}
          onPreview={() => setShowEmailPreview(true)}
        />
      );
    }
    if (msg.type === "candidate-reply") {
      return <CandidateReplyBubble key={msg.id} msg={msg} />;
    }

    const isHR = msg.sender === "hr";
    const showAvatar = !isHR && (i === 0 || selectedConv.messages[i - 1].sender !== "candidate" || selectedConv.messages[i - 1].type !== "text");
    return (
      <div key={msg.id} className={`flex items-end gap-2.5 ${isHR ? "flex-row-reverse" : "flex-row"}`}>
        {!isHR && (
          <div className={`${showAvatar ? "opacity-100" : "opacity-0"} flex-shrink-0`}>
            <Avatar char={selectedConv.candidateAvatar} size="sm" />
          </div>
        )}
        <div className={`max-w-[65%] ${isHR ? "items-end" : "items-start"} flex flex-col gap-1`}>
          <div
            className={`px-4 py-2.5 rounded-xl text-[14px] leading-relaxed ${
              isHR
                ? "bg-[#127EE3] text-white rounded-br-sm"
                : "bg-white text-[#1A1A2E] rounded-bl-sm border border-gray-100"
            }`}
          >
            {msg.text}
          </div>
          <div className={`flex items-center gap-1 text-[11px] text-gray-400 ${isHR ? "flex-row-reverse" : ""}`}>
            <span>{msg.time}</span>
            {isHR && (
              msg.read
                ? <CheckCheck className="w-3.5 h-3.5 text-[#0DC2FF]" />
                : <Check className="w-3.5 h-3.5 text-gray-400" />
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {showEmailPreview && selectedConv.initMethod === "email" && (
        <EmailPreviewModal conv={selectedConv} onClose={() => setShowEmailPreview(false)} />
      )}

      <div className="h-[calc(100vh-64px)] flex bg-[#F0F2F5] overflow-hidden">
        <div className="w-[320px] min-w-[320px] flex flex-col bg-white border-r border-gray-100">
          <div className="px-5 pt-5 pb-3">
            <div className="flex items-center gap-3 mb-4">
              <button
                onClick={onBack}
                className="w-8 h-8 rounded-full bg-[#F0F2F5] flex items-center justify-center hover:bg-gray-200 transition-colors text-gray-500"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h1 className="text-[17px] font-bold text-[#1A1A2E] leading-tight">ข้อความ</h1>
                <p className="text-[11px] text-gray-400">
                  {conversations.reduce((s, c) => s + c.unread, 0)} ข้อความยังไม่ได้อ่าน
                </p>
              </div>
            </div>

            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาชื่อหรือตำแหน่ง..."
                className="w-full pl-8 pr-4 py-2 text-[13px] bg-[#F0F2F5] rounded-xl border border-transparent focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all placeholder:text-gray-400"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-2.5 top-1/2 -translate-y-1/2">
                  <X className="w-3.5 h-3.5 text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setShowFilterDropdown((v) => !v)}
                className="w-full flex items-center justify-between px-3 py-2 bg-[#F0F2F5] hover:bg-gray-100 rounded-xl transition-colors text-[13px]"
              >
                <div className="flex items-center gap-2 text-gray-600">
                  <Filter className="w-3.5 h-3.5 text-gray-400" />
                  <span className="font-medium">{currentJobLabel}</span>
                </div>
                <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${showFilterDropdown ? "rotate-180" : ""}`} />
              </button>
              {showFilterDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded-xl shadow-lg z-10 overflow-hidden">
                  {JOB_POSITIONS.map((j) => (
                    <button
                      key={j.id}
                      onClick={() => { setJobFilter(j.id); setShowFilterDropdown(false); }}
                      className={`w-full flex items-center justify-between px-4 py-2.5 text-[13px] hover:bg-[#F0F2F5] transition-colors ${jobFilter === j.id ? "text-[#127EE3] font-semibold" : "text-gray-600"}`}
                    >
                      {j.label}
                      {jobFilter === j.id && <Check className="w-3.5 h-3.5 text-[#127EE3]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-40 text-gray-400">
                <p className="text-[13px]">ไม่พบการสนทนา</p>
              </div>
            ) : (
              filtered.map((conv) => {
                const lastEmailReply = [...conv.messages].reverse().find((m: Message) => m.type === "candidate-reply");
                const replyConfig = lastEmailReply?.candidateReply ? REPLY_CONFIG[lastEmailReply.candidateReply] : null;
                return (
                  <button
                    key={conv.id}
                    onClick={() => selectConv(conv)}
                    className={`w-full flex items-start gap-3 px-4 py-3.5 border-b border-gray-50 hover:bg-[#F8F9FB] transition-colors text-left ${selectedConv.id === conv.id ? "bg-[#EBF5FF] border-l-2 border-l-[#127EE3]" : ""}`}
                  >
                    <div className="relative">
                      <Avatar char={conv.candidateAvatar} />
                      {conv.unread > 0 && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#127EE3] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-[13.5px] font-semibold truncate text-[#1A1A2E]">
                          {conv.candidateName}
                        </span>
                        <span className="text-[11px] text-gray-400 flex-shrink-0 ml-2">{conv.lastTime}</span>
                      </div>
                      <p className="text-[11.5px] text-[#127EE3] font-medium truncate mb-1">{conv.jobPosition}</p>
                      {replyConfig ? (
                        <div className="flex items-center gap-1">
                          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${replyConfig.dot}`} />
                          <p className="text-[11.5px] truncate font-medium text-gray-500">{replyConfig.label}</p>
                        </div>
                      ) : (
                        <p className={`text-[12px] truncate ${conv.unread > 0 ? "font-semibold text-[#1A1A2E]" : "text-gray-400"}`}>
                          {conv.lastMessage}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        <div className="flex-1 flex flex-col min-w-0">
          <div className="h-[64px] bg-white border-b border-gray-100 px-5 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              <Avatar char={selectedConv.candidateAvatar} />
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-[15px] font-bold text-[#1A1A2E]">{selectedConv.candidateName}</h2>
                  <span className="text-[10px] bg-emerald-50 text-emerald-600 font-semibold px-2 py-0.5 rounded-full border border-emerald-100">
                    {selectedConv.candidateDetails.matchScore}% match
                  </span>
                </div>
                <p className="text-[12px] text-gray-400">{selectedConv.candidateRole} · {selectedConv.jobPosition}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {selectedConv.initMethod === "email" && (
                <button
                  onClick={() => setShowEmailPreview(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Preview Email
                </button>
              )}
              <button className="w-8 h-8 rounded-full hover:bg-[#F0F2F5] flex items-center justify-center transition-colors text-gray-400 hover:text-[#127EE3]">
                <Phone className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 rounded-full hover:bg-[#F0F2F5] flex items-center justify-center transition-colors text-gray-400 hover:text-[#127EE3]">
                <Video className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 rounded-full hover:bg-[#F0F2F5] flex items-center justify-center transition-colors text-gray-400">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-2">
            {selectedConv.messages.map((msg, i) => renderMessage(msg, i))}
            <div ref={messagesEndRef} />
          </div>

          <div className="bg-white border-t border-gray-100 px-5 py-3.5 flex-shrink-0">
            <div className="flex items-end gap-3">
              <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#F0F2F5] transition-colors text-gray-400 hover:text-[#127EE3] flex-shrink-0">
                <Paperclip className="w-[18px] h-[18px]" />
              </button>
              <div className="flex-1 relative">
                <textarea
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="พิมพ์ข้อความ..."
                  rows={1}
                  className="w-full bg-[#F0F2F5] rounded-xl px-4 py-2.5 text-[14px] text-[#1A1A2E] placeholder:text-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0DC2FF]/30 transition-all resize-none leading-relaxed"
                  style={{ maxHeight: "120px" }}
                />
              </div>
              <button
                onClick={sendMessage}
                disabled={!newMessage.trim()}
                className="w-9 h-9 rounded-full bg-[#127EE3] hover:bg-[#0e6bc7] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-all flex-shrink-0 shadow-sm shadow-[#127EE3]/30"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
            <p className="text-[11px] text-gray-400 mt-2 ml-11">Enter เพื่อส่ง · Shift+Enter เพื่อขึ้นบรรทัดใหม่</p>
          </div>
        </div>

        <div className="w-[260px] min-w-[260px] bg-white border-l border-gray-100 overflow-y-auto">
          <div className="p-5">
            <h3 className="text-[12px] font-bold text-gray-400 uppercase tracking-wide mb-4">รายละเอียด Candidate</h3>

            <div className="flex flex-col items-center mb-5">
              <Avatar char={selectedConv.candidateAvatar} size="lg" />
              <h4 className="text-[15px] font-bold text-[#1A1A2E] mt-2 text-center">{selectedConv.candidateName}</h4>
              <p className="text-[12px] text-gray-400 text-center">{selectedConv.candidateRole}</p>
              <div className="mt-3 flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-full">
                <Star className="w-3 h-3 text-emerald-500 fill-emerald-500" />
                <span className="text-[12px] font-bold text-emerald-700">{selectedConv.candidateDetails.matchScore}% match</span>
              </div>
            </div>

            {selectedConv.initMethod === "email" && (() => {
              const replyMsg = [...selectedConv.messages].reverse().find((m: Message) => m.type === "candidate-reply");
              const cfg = replyMsg?.candidateReply ? REPLY_CONFIG[replyMsg.candidateReply] : null;
              return cfg ? (
                <div className={`mb-4 p-3 rounded-xl border flex items-center gap-2.5 ${cfg.color}`}>
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${cfg.dot}`} />
                  <div>
                    <p className="text-[10px] font-medium opacity-70">ตอบกลับอีเมล</p>
                    <p className="text-[12.5px] font-bold">{cfg.label}</p>
                  </div>
                </div>
              ) : null;
            })()}

            <div className="space-y-3 mb-5">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] text-gray-400">ที่อยู่</p>
                  <p className="text-[13px] font-medium text-[#1A1A2E]">{selectedConv.candidateDetails.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Briefcase className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] text-gray-400">ประสบการณ์</p>
                  <p className="text-[13px] font-medium text-[#1A1A2E]">{selectedConv.candidateDetails.experience}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <FileText className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] text-gray-400">การศึกษา</p>
                  <p className="text-[13px] font-medium text-[#1A1A2E]">{selectedConv.candidateDetails.education}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] text-gray-400">ส่งโปรไฟล์</p>
                  <p className="text-[13px] font-medium text-[#1A1A2E]">{selectedConv.candidateDetails.appliedDate}</p>
                </div>
              </div>
            </div>

            <div className="mb-5">
              <p className="text-[11px] text-gray-400 mb-2">Skills</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedConv.candidateDetails.skills.map((s) => (
                  <span key={s} className="text-[11px] font-medium px-2.5 py-1 bg-[#EBF5FF] text-[#127EE3] rounded-full">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-5 p-3 bg-[#F8F9FB] rounded-xl border border-gray-100">
              <p className="text-[11px] text-gray-400 mb-1.5">ตำแหน่งที่สนใจ</p>
              <div className="flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-[#127EE3]" />
                <p className="text-[12.5px] font-semibold text-[#1A1A2E]">{selectedConv.jobPosition}</p>
              </div>
              <div className="mt-1.5 flex items-center gap-1.5">
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${selectedConv.initMethod === "email" ? "bg-amber-50 text-amber-600 border border-amber-100" : "bg-[#EBF5FF] text-[#127EE3] border border-[#127EE3]/15"}`}>
                  {selectedConv.initMethod === "email" ? "Top Pick — ส่งอีเมลจีบ" : "Direct Apply"}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <button className="w-full py-2 bg-[#127EE3] hover:bg-[#0e6bc7] text-white text-[13px] font-bold rounded-xl transition-all flex items-center justify-center gap-2">
                <FileText className="w-3.5 h-3.5" />
                ดู Resume
              </button>
              <button className="w-full py-2 border border-gray-200 text-gray-600 text-[13px] font-semibold rounded-xl hover:border-[#127EE3] hover:text-[#127EE3] transition-all flex items-center justify-center gap-2">
                <Star className="w-3.5 h-3.5" />
                เพิ่มใน Shortlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
