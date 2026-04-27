import { useState, useRef } from "react";
import {
  Building2, Globe, Phone, Mail, MapPin, Upload, Camera, Users, Shield,
  Bell, CreditCard, ChevronRight, Check, Plus, Trash2, Eye, EyeOff,
  AlertCircle, Save, Linkedin, Facebook, Twitter, Instagram, Link as LinkIcon,
  X, Download, QrCode, Monitor, Smartphone, Laptop, LogOut, FileText,
  ChevronDown, Clock,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type Tab = "company" | "team" | "notifications" | "security" | "billing";

// ─── Constants ────────────────────────────────────────────────────────────────
const TABS: { key: Tab; label: string; icon: React.ReactNode }[] = [
  { key: "company",       label: "ข้อมูลองค์กร",       icon: <Building2 size={15} /> },
  { key: "team",          label: "ทีมและสิทธิ์",        icon: <Users size={15} /> },
  { key: "notifications", label: "การแจ้งเตือน",        icon: <Bell size={15} /> },
  { key: "security",      label: "ความปลอดภัย",         icon: <Shield size={15} /> },
  { key: "billing",       label: "แพ็กเกจและการชำระ",   icon: <CreditCard size={15} /> },
];

const INDUSTRIES = ["เทคโนโลยี","การเงิน","การแพทย์","การศึกษา","อาหารและเครื่องดื่ม","ค้าปลีก","โลจิสติกส์","อสังหาริมทรัพย์","บันเทิง","อื่นๆ"];
const SIZES      = ["1–10 คน","11–50 คน","51–200 คน","201–500 คน","501–1,000 คน","1,000+ คน"];
const ROLE_META: Record<string,{label:string;color:string;bg:string}> = {
  admin:   { label:"Admin",       color:"#127EE3", bg:"#EFF6FF" },
  hr:      { label:"HR Manager",  color:"#059669", bg:"#ECFDF5" },
  viewer:  { label:"Viewer",      color:"#6B7280", bg:"#F3F4F6" },
};

// ─── Shared UI ────────────────────────────────────────────────────────────────
function SectionCard({ title, subtitle, children }: { title:string; subtitle?:string; children:React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-50">
        <p className="text-[14px] font-bold text-[#1A1A2E]">{title}</p>
        {subtitle && <p className="text-[12px] text-gray-400 mt-0.5">{subtitle}</p>}
      </div>
      <div className="px-6 py-5">{children}</div>
    </div>
  );
}

function Field({ label, hint, children, full }: { label:string; hint?:string; children:React.ReactNode; full?:boolean }) {
  return (
    <div className={`space-y-1.5 ${full ? "col-span-2" : ""}`}>
      <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wide">{label}</label>
      {children}
      {hint && <p className="text-[11px] text-gray-400">{hint}</p>}
    </div>
  );
}

const inputCls = "w-full bg-[#F8F9FA] border border-gray-200 rounded-xl px-3.5 py-2.5 text-[13.5px] text-[#1A1A2E] placeholder-gray-400 focus:outline-none focus:border-[#127EE3] focus:bg-white transition-all";

function Inp({ value, onChange, placeholder, prefix, type="text" }: { value:string; onChange:(v:string)=>void; placeholder?:string; prefix?:React.ReactNode; type?:string }) {
  return (
    <div className={`flex items-center gap-2.5 bg-[#F8F9FA] border border-gray-200 rounded-xl px-3.5 py-2.5 focus-within:border-[#127EE3] focus-within:bg-white transition-all ${type==="textarea" ? "items-start" : ""}`}>
      {prefix && <span className="text-gray-400 flex-shrink-0 mt-px">{prefix}</span>}
      <input value={value} type={type} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
        className="flex-1 bg-transparent text-[13.5px] text-[#1A1A2E] placeholder-gray-400 outline-none min-w-0" />
    </div>
  );
}

function Sel({ value, onChange, options }: { value:string; onChange:(v:string)=>void; options:string[] }) {
  return (
    <div className="relative">
      <select value={value} onChange={e=>onChange(e.target.value)}
        className={`${inputCls} appearance-none pr-8 cursor-pointer`}>
        {options.map(o=><option key={o}>{o}</option>)}
      </select>
      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
    </div>
  );
}

function Toggle({ checked, onChange, label, description }: { checked:boolean; onChange:(v:boolean)=>void; label:string; description?:string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5 border-b border-gray-50 last:border-0">
      <div className="flex-1">
        <p className="text-[13.5px] font-medium text-[#1A1A2E]">{label}</p>
        {description && <p className="text-[12px] text-gray-400 mt-0.5">{description}</p>}
      </div>
      <button onClick={()=>onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${checked?"bg-[#127EE3]":"bg-gray-200"}`}>
        <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${checked?"left-[22px]":"left-0.5"}`} />
      </button>
    </div>
  );
}

function SaveBanner({ dirty, onSave }: { dirty:boolean; onSave:()=>void }) {
  if (!dirty) return (
    <div className="flex items-center gap-2 px-4 py-2.5 bg-emerald-50 border border-emerald-100 rounded-xl">
      <Check size={14} className="text-emerald-500" />
      <span className="text-[13px] font-medium text-emerald-700">บันทึกเรียบร้อยแล้ว</span>
    </div>
  );
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-[#FFF8F0] border border-amber-100 rounded-xl">
      <div className="flex items-center gap-2">
        <AlertCircle size={14} className="text-amber-500" />
        <span className="text-[13px] font-medium text-amber-700">มีการเปลี่ยนแปลงที่ยังไม่ได้บันทึก</span>
      </div>
      <button onClick={onSave} className="flex items-center gap-1.5 px-4 py-1.5 bg-[#127EE3] text-white text-[12.5px] font-bold rounded-xl hover:bg-[#0e6bc7] transition-colors">
        <Save size={13} /> บันทึก
      </button>
    </div>
  );
}

// ─── Tab 1: Company ───────────────────────────────────────────────────────────
function CompanyTab() {
  const [dirty,setDirty] = useState(false);
  const d = (fn: (v:string)=>void) => (v:string) => { fn(v); setDirty(true); };

  const [nameTh,  setNameTh]  = useState("TopGun Technology Co., Ltd.");
  const [nameEn,  setNameEn]  = useState("TopGun Technology Co., Ltd.");
  const [ind,     setInd]     = useState("เทคโนโลยี");
  const [size,    setSize]    = useState("51–200 คน");
  const [year,    setYear]    = useState("2558");
  const [taxId,   setTaxId]   = useState("0105558123456");
  const [tagline, setTagline] = useState("Empowering Thai talent with world-class opportunities");
  const [aboutTh, setAboutTh] = useState("TopGun Technology เป็นบริษัทชั้นนำด้านเทคโนโลยี HR ในประเทศไทย มุ่งมั่นพัฒนาเครื่องมือที่ช่วยให้องค์กรค้นหาและบริหารจัดการบุคลากรที่มีความสามารถได้อย่างมีประสิทธิภาพ");
  const [aboutEn, setAboutEn] = useState("TopGun Technology is Thailand's leading HR tech company, dedicated to building tools that help organizations find and manage talented people efficiently.");
  const [website, setWebsite] = useState("https://topgun.co.th");
  const [tel,     setTel]     = useState("02-123-4567");
  const [emailHr, setEmailHr] = useState("hr@topgun.co.th");
  const [emailGn, setEmailGn] = useState("contact@topgun.co.th");
  const [addr,    setAddr]    = useState("เลขที่ 88 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพฯ 10110");
  const [maps,    setMaps]    = useState("");
  const [li,      setLi]      = useState("topgun-technology");
  const [fb,      setFb]      = useState("TopGunTech");
  const [tw,      setTw]      = useState("@topguntech");
  const [ig,      setIg]      = useState("topguntech");
  const fileRef = useRef<HTMLInputElement>(null);
  const coverRef = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-5">
      <SaveBanner dirty={dirty} onSave={()=>setDirty(false)} />

      {/* Logo & cover */}
      <SectionCard title="โลโก้และภาพแบนเนอร์" subtitle="ภาพที่แสดงในประกาศงานและโปรไฟล์องค์กร">
        {/* Cover */}
        <div className="relative h-28 rounded-xl bg-gradient-to-r from-[#1A1A2E] to-[#127EE3] mb-4 overflow-hidden group cursor-pointer" onClick={()=>coverRef.current?.click()}>
          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <Upload size={16} className="text-white" />
            <span className="text-white text-[13px] font-semibold">อัปโหลดภาพปก</span>
          </div>
          <input ref={coverRef} type="file" accept="image/*" className="hidden" />
        </div>
        {/* Logo */}
        <div className="flex items-start gap-5">
          <div className="relative flex-shrink-0">
            <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#0DC2FF] to-[#127EE3] flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl font-black">T</span>
            </div>
            <button onClick={()=>fileRef.current?.click()} className="absolute -bottom-1.5 -right-1.5 w-7 h-7 bg-white border border-gray-200 rounded-xl flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors">
              <Camera size={13} className="text-gray-500" />
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" />
          </div>
          <div>
            <p className="text-[13.5px] font-semibold text-[#1A1A2E]">โลโก้บริษัท</p>
            <p className="text-[12px] text-gray-400 mt-0.5 mb-3">PNG, JPG หรือ SVG ขนาดไม่เกิน 2MB · แนะนำ 400×400px</p>
            <button onClick={()=>fileRef.current?.click()} className="flex items-center gap-1.5 px-3.5 py-2 bg-[#F0F8FF] border border-[#0DC2FF]/30 text-[#127EE3] text-[12.5px] font-semibold rounded-xl hover:bg-[#E0F0FF] transition-colors">
              <Upload size={13} /> อัปโหลดโลโก้ใหม่
            </button>
          </div>
        </div>
      </SectionCard>

      {/* Basic info */}
      <SectionCard title="ข้อมูลพื้นฐาน">
        <div className="grid grid-cols-2 gap-4">
          <Field label="ชื่อบริษัท (ภาษาไทย)"><Inp value={nameTh} onChange={d(setNameTh)} placeholder="ชื่อบริษัท" /></Field>
          <Field label="ชื่อบริษัท (ภาษาอังกฤษ)"><Inp value={nameEn} onChange={d(setNameEn)} placeholder="Company name" /></Field>
          <Field label="ประเภทธุรกิจ"><Sel value={ind} onChange={d(setInd)} options={INDUSTRIES} /></Field>
          <Field label="ขนาดองค์กร"><Sel value={size} onChange={d(setSize)} options={SIZES} /></Field>
          <Field label="ปีก่อตั้ง (พ.ศ.)"><Inp value={year} onChange={d(setYear)} placeholder="เช่น 2558" /></Field>
          <Field label="เลขทะเบียนนิติบุคคล"><Inp value={taxId} onChange={d(setTaxId)} placeholder="0105558xxxxxx" /></Field>
          <Field label="สโลแกน / คำอธิบายสั้น" hint={`${tagline.length}/120 ตัวอักษร`} full>
            <Inp value={tagline} onChange={d(setTagline)} placeholder="ข้อความสั้นๆ แนะนำองค์กร" />
          </Field>
        </div>
      </SectionCard>

      {/* About */}
      <SectionCard title="เกี่ยวกับองค์กร" subtitle="แสดงในหน้าโปรไฟล์บริษัทของผู้หางาน">
        <div className="space-y-4">
          <Field label="ภาษาไทย" hint={`${aboutTh.length}/500 ตัวอักษร`}>
            <textarea value={aboutTh} onChange={e=>{setAboutTh(e.target.value);setDirty(true);}} rows={4} placeholder="แนะนำองค์กรเป็นภาษาไทย..."
              className={`${inputCls} resize-none leading-relaxed`} />
          </Field>
          <Field label="ภาษาอังกฤษ" hint={`${aboutEn.length}/500 characters`}>
            <textarea value={aboutEn} onChange={e=>{setAboutEn(e.target.value);setDirty(true);}} rows={4} placeholder="Describe your company in English..."
              className={`${inputCls} resize-none leading-relaxed`} />
          </Field>
        </div>
      </SectionCard>

      {/* Contact */}
      <SectionCard title="ข้อมูลติดต่อ">
        <div className="grid grid-cols-2 gap-4">
          <Field label="เว็บไซต์"><Inp value={website} onChange={d(setWebsite)} prefix={<Globe size={14}/>} placeholder="https://..." /></Field>
          <Field label="โทรศัพท์"><Inp value={tel} onChange={d(setTel)} prefix={<Phone size={14}/>} placeholder="02-xxx-xxxx" /></Field>
          <Field label="อีเมล HR"><Inp value={emailHr} onChange={d(setEmailHr)} prefix={<Mail size={14}/>} placeholder="hr@company.com" /></Field>
          <Field label="อีเมลทั่วไป"><Inp value={emailGn} onChange={d(setEmailGn)} prefix={<Mail size={14}/>} placeholder="contact@company.com" /></Field>
          <Field label="ที่อยู่" full><Inp value={addr} onChange={d(setAddr)} prefix={<MapPin size={14}/>} placeholder="ที่อยู่บริษัท" /></Field>
          <Field label="Google Maps Link" hint="ลิงก์ embed หรือ share จาก Google Maps" full>
            <Inp value={maps} onChange={d(setMaps)} prefix={<LinkIcon size={14}/>} placeholder="https://maps.google.com/..." />
          </Field>
        </div>
      </SectionCard>

      {/* Social */}
      <SectionCard title="โซเชียลมีเดีย">
        <div className="space-y-3">
          {[
            { label:"LinkedIn",  icon:<Linkedin size={15} className="text-[#0077B5]"/>, value:li, set:setLi, placeholder:"company-slug" },
            { label:"Facebook",  icon:<Facebook size={15} className="text-[#1877F2]"/>, value:fb, set:setFb, placeholder:"PageName" },
            { label:"Twitter/X", icon:<Twitter  size={15} className="text-[#1DA1F2]"/>, value:tw, set:setTw, placeholder:"@handle" },
            { label:"Instagram", icon:<Instagram size={15} className="text-[#E1306C]"/>, value:ig, set:setIg, placeholder:"username" },
          ].map(({label,icon,value,set,placeholder})=>(
            <div key={label} className="flex items-center gap-3">
              <div className="flex items-center gap-2 w-28 flex-shrink-0">
                {icon}
                <span className="text-[13px] font-medium text-gray-600">{label}</span>
              </div>
              <div className="flex-1"><Inp value={value} onChange={d(set)} placeholder={placeholder} /></div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

// ─── Tab 2: Team ──────────────────────────────────────────────────────────────
const INIT_MEMBERS = [
  { id:"1", name:"นิพล ชัยวิรัตน์",    email:"nipon@topgun.co.th",   role:"admin",  av:"น", color:"#127EE3", last:"วันนี้" },
  { id:"2", name:"สุวรรณา ตรีสุข",    email:"suwanna@topgun.co.th", role:"hr",     av:"ส", color:"#10B981", last:"เมื่อวาน" },
  { id:"3", name:"กิตติพงษ์ วงศ์ทอง", email:"kitti@topgun.co.th",   role:"hr",     av:"ก", color:"#F59E0B", last:"3 วันที่แล้ว" },
  { id:"4", name:"อมรรัตน์ ศรีสุวรรณ", email:"amorn@topgun.co.th",   role:"viewer", av:"อ", color:"#EF4444", last:"1 สัปดาห์ที่แล้ว" },
];

const PERMS = [
  { feat:"ดูรายชื่อผู้สมัคร",       admin:true,  hr:true,  viewer:true  },
  { feat:"จัดการประกาศงาน",          admin:true,  hr:true,  viewer:false },
  { feat:"Shortlist / ปฏิเสธผู้สมัคร", admin:true, hr:true, viewer:false },
  { feat:"ดูรายงาน",                 admin:true,  hr:true,  viewer:false },
  { feat:"จัดการทีม",               admin:true,  hr:false, viewer:false },
  { feat:"ตั้งค่าองค์กร",            admin:true,  hr:false, viewer:false },
  { feat:"จัดการ Billing",           admin:true,  hr:false, viewer:false },
];

function TeamTab() {
  const [members,setMembers] = useState(INIT_MEMBERS);
  const [editRole,setEditRole] = useState<string|null>(null);
  const [showInvite,setShowInvite] = useState(false);
  const [invEmail,setInvEmail] = useState("");
  const [invRole,setInvRole] = useState("hr");

  return (
    <div className="space-y-5">
      <SectionCard title="สมาชิกในทีม" subtitle={`${members.length} คน`}>
        <div className="space-y-2 mb-4">
          {members.map(m=>(
            <div key={m.id} className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-100 hover:border-gray-200 hover:bg-gray-50/40 transition-all group">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-[14px] font-bold flex-shrink-0" style={{background:m.color}}>
                {m.av}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13.5px] font-semibold text-[#1A1A2E] truncate">{m.name}</p>
                <p className="text-[12px] text-gray-400 truncate">{m.email} · ใช้งานล่าสุด {m.last}</p>
              </div>
              {editRole === m.id ? (
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <select value={m.role} onChange={e=>{setMembers(prev=>prev.map(x=>x.id===m.id?{...x,role:e.target.value}:x));setEditRole(null);}}
                    className="px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-[12.5px] focus:outline-none focus:border-[#127EE3] transition-all appearance-none cursor-pointer" autoFocus>
                    <option value="admin">Admin</option>
                    <option value="hr">HR Manager</option>
                    <option value="viewer">Viewer</option>
                  </select>
                  <button onClick={()=>setEditRole(null)} className="w-6 h-6 rounded-lg hover:bg-gray-100 flex items-center justify-center"><X size={12} className="text-gray-400"/></button>
                </div>
              ) : (
                <button onClick={()=>setEditRole(m.id)} className="flex-shrink-0 px-2.5 py-1 rounded-lg text-[11.5px] font-bold hover:opacity-80 transition-opacity" style={{color:ROLE_META[m.role].color,background:ROLE_META[m.role].bg}}>
                  {ROLE_META[m.role].label}
                </button>
              )}
              <button onClick={()=>setMembers(prev=>prev.filter(x=>x.id!==m.id))}
                className="opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center flex-shrink-0">
                <Trash2 size={13} className="text-red-400"/>
              </button>
            </div>
          ))}
        </div>

        <button onClick={()=>setShowInvite(v=>!v)} className="w-full flex items-center justify-center gap-2 py-2.5 border border-dashed border-gray-200 rounded-xl text-[13px] font-semibold text-gray-500 hover:border-[#127EE3] hover:text-[#127EE3] hover:bg-[#F0F8FF] transition-all">
          <Plus size={15}/> เชิญสมาชิกใหม่
        </button>

        {showInvite && (
          <div className="mt-3 p-4 bg-[#F0F8FF] rounded-xl border border-[#0DC2FF]/20 space-y-3">
            <p className="text-[13px] font-bold text-[#1A1A2E]">เชิญเข้าร่วมทีม</p>
            <div className="flex gap-2">
              <div className="flex-1 flex items-center gap-2 px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl focus-within:border-[#127EE3] transition-all">
                <Mail size={14} className="text-gray-400 flex-shrink-0"/>
                <input value={invEmail} onChange={e=>setInvEmail(e.target.value)} placeholder="อีเมลผู้รับเชิญ" className="flex-1 text-[13px] outline-none bg-transparent placeholder-gray-400"/>
              </div>
              <div className="relative">
                <select value={invRole} onChange={e=>setInvRole(e.target.value)}
                  className="px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-[13px] text-[#1A1A2E] focus:outline-none focus:border-[#127EE3] transition-all appearance-none cursor-pointer pr-8">
                  <option value="hr">HR Manager</option>
                  <option value="viewer">Viewer</option>
                  <option value="admin">Admin</option>
                </select>
                <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"/>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={()=>{setShowInvite(false);setInvEmail("");}} className="flex-1 py-2 rounded-xl text-[13px] font-semibold text-gray-500 bg-white border border-gray-200 hover:border-gray-300 transition-colors">ยกเลิก</button>
              <button className="flex-1 py-2 rounded-xl text-[13px] font-semibold text-white bg-[#127EE3] hover:bg-[#0e6bc7] transition-colors">ส่งคำเชิญ</button>
            </div>
          </div>
        )}
      </SectionCard>

      <SectionCard title="ตารางสิทธิ์การใช้งาน" subtitle="สิทธิ์แต่ละ role ในระบบ">
        <div className="overflow-hidden rounded-xl border border-gray-100">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-4 py-3 font-bold text-gray-500 text-[11px] uppercase tracking-wide">ฟีเจอร์</th>
                {["Admin","HR Manager","Viewer"].map(r=>(
                  <th key={r} className="px-4 py-3 text-center font-bold text-[11px] uppercase tracking-wide">
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold" style={{
                      color: r==="Admin"?"#127EE3": r==="HR Manager"?"#059669":"#6B7280",
                      background: r==="Admin"?"#EFF6FF": r==="HR Manager"?"#ECFDF5":"#F3F4F6",
                    }}>{r}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMS.map((p,i)=>(
                <tr key={p.feat} className={i%2===0?"bg-white":"bg-gray-50/50"}>
                  <td className="px-4 py-3 font-medium text-[#1A1A2E]">{p.feat}</td>
                  {[p.admin,p.hr,p.viewer].map((ok,j)=>(
                    <td key={j} className="px-4 py-3 text-center">
                      {ok
                        ? <span className="inline-flex items-center justify-center w-5 h-5 bg-emerald-50 rounded-full"><Check size={11} className="text-emerald-500"/></span>
                        : <span className="inline-flex items-center justify-center w-5 h-5 bg-red-50 rounded-full"><X size={11} className="text-red-400"/></span>
                      }
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}

// ─── Tab 3: Notifications ─────────────────────────────────────────────────────
function NotificationsTab() {
  const [channels,setChannels] = useState<Set<string>>(new Set(["email","inapp"]));
  const [digestTime,setDigestTime] = useState("08:00");
  const [digestFreq,setDigestFreq] = useState("ทุกวัน");
  const [dirty,setDirty] = useState(false);

  const toggleCh = (ch:string) => {
    setChannels(prev=>{ const n=new Set(prev); n.has(ch)?n.delete(ch):n.add(ch); return n; });
    setDirty(true);
  };

  const [ns,setNs] = useState({
    newApp:true, shortlisted:true, rejected:false,
    remind1d:true, remind1h:true, appConfirm:true,
    offerAcc:true, offerDec:false, offerExp:true,
    weekly:true, digest:true, updates:false,
  });
  const tog = (k:keyof typeof ns) => { setNs(v=>({...v,[k]:!v[k]})); setDirty(true); };

  return (
    <div className="space-y-5">
      <SaveBanner dirty={dirty} onSave={()=>setDirty(false)} />

      <SectionCard title="ช่องทางการแจ้งเตือน" subtitle="เลือกได้มากกว่า 1 ช่องทาง">
        <div className="flex gap-2 flex-wrap">
          {[{key:"email",label:"อีเมล",icon:<Mail size={14}/>},{key:"inapp",label:"In-app",icon:<Bell size={14}/>},{key:"line",label:"LINE Notify",icon:<span className="text-[13px] font-black text-[#06C755]">L</span>}].map(ch=>(
            <button key={ch.key} onClick={()=>toggleCh(ch.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-[13px] font-semibold transition-all ${channels.has(ch.key)?"bg-[#127EE3] text-white border-[#127EE3] shadow-sm":"bg-white text-gray-600 border-gray-200 hover:border-[#127EE3] hover:text-[#127EE3]"}`}>
              {ch.icon}{ch.label}
              {channels.has(ch.key) && <Check size={13}/>}
            </button>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="ผู้สมัครใหม่">
        <Toggle checked={ns.newApp}     onChange={()=>tog("newApp")}     label="มีผู้สมัครใหม่"       description="แจ้งเมื่อมีคนสมัครงานในตำแหน่งที่คุณดูแล" />
        <Toggle checked={ns.shortlisted} onChange={()=>tog("shortlisted")} label="ผู้สมัครถูก Shortlist" description="แจ้งเมื่อ AI หรือ HR เพิ่มผู้สมัครใน Shortlist" />
        <Toggle checked={ns.rejected}   onChange={()=>tog("rejected")}   label="ผู้สมัครถูกปฏิเสธ"    description="แจ้งเมื่อมีการปฏิเสธผู้สมัคร" />
      </SectionCard>

      <SectionCard title="การสัมภาษณ์">
        <Toggle checked={ns.remind1d}   onChange={()=>tog("remind1d")}   label="เตือนนัดสัมภาษณ์ล่วงหน้า 1 วัน" />
        <Toggle checked={ns.remind1h}   onChange={()=>tog("remind1h")}   label="เตือนนัดสัมภาษณ์ล่วงหน้า 1 ชั่วโมง" />
        <Toggle checked={ns.appConfirm} onChange={()=>tog("appConfirm")} label="ผู้สมัครยืนยัน / ปฏิเสธนัด" />
      </SectionCard>

      <SectionCard title="Offer">
        <Toggle checked={ns.offerAcc} onChange={()=>tog("offerAcc")} label="ผู้สมัครรับ Offer" />
        <Toggle checked={ns.offerDec} onChange={()=>tog("offerDec")} label="ผู้สมัครปฏิเสธ Offer" />
        <Toggle checked={ns.offerExp} onChange={()=>tog("offerExp")} label="Offer ใกล้หมดอายุ" description="แจ้งเตือน 2 วันก่อน Offer หมดอายุ" />
      </SectionCard>

      <SectionCard title="รายงานและระบบ">
        <Toggle checked={ns.weekly}  onChange={()=>tog("weekly")}  label="รายงานสรุปรายสัปดาห์" description="ส่งทุกวันจันทร์เวลา 8:00 น." />
        <Toggle checked={ns.digest}  onChange={()=>tog("digest")}  label="Email digest รายวัน"  description="สรุปกิจกรรมทั้งหมดในวันเดียว" />
        <Toggle checked={ns.updates} onChange={()=>tog("updates")} label="อัปเดต feature ใหม่" />
      </SectionCard>

      <SectionCard title="ตั้งค่า Email Digest">
        <div className="grid grid-cols-2 gap-4 max-w-sm">
          <Field label="เวลาส่ง">
            <Sel value={digestTime} onChange={v=>{setDigestTime(v);setDirty(true);}}
              options={["06:00","07:00","08:00","09:00","12:00","18:00","20:00"]} />
          </Field>
          <Field label="ความถี่">
            <Sel value={digestFreq} onChange={v=>{setDigestFreq(v);setDirty(true);}}
              options={["ทุกวัน","วันทำการเท่านั้น"]} />
          </Field>
        </div>
      </SectionCard>
    </div>
  );
}

// ─── Tab 4: Security ──────────────────────────────────────────────────────────
function SecurityTab() {
  const [showCur,setShowCur] = useState(false);
  const [cur,    setCur]     = useState("");
  const [nw,     setNw]      = useState("");
  const [conf,   setConf]    = useState("");
  const [twoFA,  setTwoFA]   = useState(false);
  const [otp,    setOtp]     = useState("");
  const [timeout,setTimeout_] = useState("8 ชั่วโมง");

  const strength = [nw.length>=8, /[0-9]/.test(nw), /[^a-zA-Z0-9]/.test(nw)];
  const strengthColor = ["bg-red-400","bg-amber-400","bg-emerald-400"];
  const strengthLabel = ["อ่อน","ปานกลาง","แข็งแกร่ง"];
  const strengthScore = strength.filter(Boolean).length;

  const AUDIT = [
    { time:"23 เม.ย. 2569 09:12", act:"เข้าสู่ระบบ",            ip:"101.51.xx.xx",  ok:true  },
    { time:"22 เม.ย. 2569 18:45", act:"แก้ไขตั้งค่าองค์กร",     ip:"101.51.xx.xx",  ok:true  },
    { time:"21 เม.ย. 2569 14:30", act:"เข้าสู่ระบบ",            ip:"101.51.xx.xx",  ok:true  },
    { time:"20 เม.ย. 2569 08:55", act:"พยายามเข้าสู่ระบบ",      ip:"203.113.xx.xx", ok:false },
    { time:"19 เม.ย. 2569 20:10", act:"ออกจากระบบ",             ip:"101.51.xx.xx",  ok:true  },
  ];

  return (
    <div className="space-y-5">
      {/* Password */}
      <SectionCard title="เปลี่ยนรหัสผ่าน">
        <div className="space-y-3 max-w-sm">
          <Field label="รหัสผ่านปัจจุบัน">
            <div className="flex items-center gap-2 bg-[#F8F9FA] border border-gray-200 rounded-xl px-3.5 py-2.5 focus-within:border-[#127EE3] focus-within:bg-white transition-all">
              <input value={cur} onChange={e=>setCur(e.target.value)} type={showCur?"text":"password"} placeholder="••••••••"
                className="flex-1 bg-transparent text-[13.5px] outline-none placeholder-gray-400"/>
              <button onClick={()=>setShowCur(v=>!v)} className="text-gray-400 hover:text-gray-600">
                {showCur?<EyeOff size={15}/>:<Eye size={15}/>}
              </button>
            </div>
          </Field>
          <Field label="รหัสผ่านใหม่" hint="ต้องมีอย่างน้อย 8 ตัวอักษร ตัวเลข และอักขระพิเศษ">
            <div className="bg-[#F8F9FA] border border-gray-200 rounded-xl px-3.5 py-2.5 focus-within:border-[#127EE3] focus-within:bg-white transition-all">
              <input value={nw} onChange={e=>setNw(e.target.value)} type="password" placeholder="••••••••"
                className="w-full bg-transparent text-[13.5px] outline-none placeholder-gray-400"/>
            </div>
            {nw.length>0 && (
              <div className="mt-2 space-y-1.5">
                <div className="flex gap-1">
                  {strength.map((ok,i)=>(
                    <div key={i} className={`flex-1 h-1.5 rounded-full transition-colors ${ok?strengthColor[strengthScore-1]||"bg-emerald-400":"bg-gray-200"}`}/>
                  ))}
                </div>
                <p className={`text-[11px] font-semibold ${strengthScore===3?"text-emerald-500":strengthScore===2?"text-amber-500":"text-red-500"}`}>
                  ความแข็งแกร่ง: {strengthLabel[strengthScore-1]||"อ่อน"}
                </p>
              </div>
            )}
          </Field>
          <Field label="ยืนยันรหัสผ่านใหม่">
            <div className={`bg-[#F8F9FA] border rounded-xl px-3.5 py-2.5 focus-within:bg-white transition-all ${conf&&conf!==nw?"border-red-300 focus-within:border-red-400":"border-gray-200 focus-within:border-[#127EE3]"}`}>
              <input value={conf} onChange={e=>setConf(e.target.value)} type="password" placeholder="••••••••"
                className="w-full bg-transparent text-[13.5px] outline-none placeholder-gray-400"/>
            </div>
            {conf&&conf!==nw && <p className="text-[11.5px] text-red-500 mt-1">รหัสผ่านไม่ตรงกัน</p>}
          </Field>
          <button className="px-5 py-2.5 bg-[#127EE3] text-white text-[13px] font-bold rounded-xl hover:bg-[#0e6bc7] transition-colors">
            เปลี่ยนรหัสผ่าน
          </button>
        </div>
      </SectionCard>

      {/* 2FA */}
      <SectionCard title="การยืนยันตัวตนสองขั้นตอน (2FA)">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <p className="text-[13.5px] font-semibold text-[#1A1A2E]">Two-Factor Authentication</p>
            <p className="text-[12.5px] text-gray-400 mt-0.5">เพิ่มความปลอดภัยด้วยรหัส OTP ทุกครั้งที่เข้าสู่ระบบ</p>
          </div>
          <button onClick={()=>setTwoFA(v=>!v)} className={`relative w-11 h-6 rounded-full transition-colors ${twoFA?"bg-[#127EE3]":"bg-gray-200"}`}>
            <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${twoFA?"left-[22px]":"left-0.5"}`}/>
          </button>
        </div>
        {twoFA && (
          <div className="flex items-start gap-5 p-4 bg-[#F0F8FF] rounded-xl border border-[#0DC2FF]/20">
            <div className="w-28 h-28 bg-gray-200 rounded-xl flex items-center justify-center flex-shrink-0">
              <QrCode size={48} className="text-gray-400"/>
            </div>
            <div className="flex-1">
              <p className="text-[13px] font-bold text-[#1A1A2E] mb-1">สแกน QR ด้วยแอป Authenticator</p>
              <p className="text-[12px] text-gray-500 mb-3">ใช้ Google Authenticator หรือ Authy สแกน QR code แล้วกรอกรหัส 6 หลัก</p>
              <div className="flex items-center gap-2">
                <input value={otp} onChange={e=>setOtp(e.target.value)} maxLength={6} placeholder="000000"
                  className="w-32 bg-white border border-gray-200 rounded-xl px-3 py-2 text-[16px] font-mono text-center text-[#1A1A2E] focus:outline-none focus:border-[#127EE3] tracking-widest transition-all"/>
                <button className="px-4 py-2 bg-[#127EE3] text-white text-[13px] font-bold rounded-xl hover:bg-[#0e6bc7] transition-colors">ยืนยัน</button>
              </div>
            </div>
          </div>
        )}
      </SectionCard>

      {/* Devices */}
      <SectionCard title="อุปกรณ์ที่เข้าสู่ระบบอยู่">
        <div className="space-y-1 mb-4">
          {[
            { icon:<Monitor size={16}/>,    label:"MacBook Pro · Chrome",  loc:"กรุงเทพฯ, ไทย", time:"ตอนนี้",             cur:true  },
            { icon:<Smartphone size={16}/>, label:"iPhone 15 · Safari",    loc:"กรุงเทพฯ, ไทย", time:"2 ชั่วโมงที่แล้ว",  cur:false },
            { icon:<Laptop size={16}/>,     label:"Windows PC · Edge",     loc:"เชียงใหม่, ไทย", time:"เมื่อวาน",          cur:false },
          ].map((d,i)=>(
            <div key={i} className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-100 hover:border-gray-200 transition-all">
              <span className={`flex-shrink-0 ${d.cur?"text-[#127EE3]":"text-gray-400"}`}>{d.icon}</span>
              <div className="flex-1">
                <p className="text-[13.5px] font-medium text-[#1A1A2E]">{d.label}</p>
                <p className="text-[12px] text-gray-400">{d.loc} · {d.time}</p>
              </div>
              {d.cur
                ? <span className="text-[11.5px] font-bold text-emerald-500 bg-emerald-50 px-2.5 py-1 rounded-lg flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400"/>อุปกรณ์นี้</span>
                : <button className="text-[12.5px] font-semibold text-red-500 hover:text-red-600 flex items-center gap-1"><LogOut size={12}/>ออก</button>
              }
            </div>
          ))}
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-red-200 text-red-500 text-[13px] font-semibold rounded-xl hover:bg-red-50 transition-colors">
          <LogOut size={14}/> ออกจากระบบทุกอุปกรณ์
        </button>
      </SectionCard>

      {/* Audit log */}
      <SectionCard title="บันทึกกิจกรรม" subtitle="ประวัติการเข้าสู่ระบบและการเปลี่ยนแปลง">
        <div className="overflow-hidden rounded-xl border border-gray-100">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="bg-gray-50">
                {["เวลา","กิจกรรม","IP Address","สถานะ"].map(h=>(
                  <th key={h} className="text-left px-4 py-2.5 font-bold text-[11px] text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {AUDIT.map((a,i)=>(
                <tr key={i} className={i%2===0?"bg-white":"bg-gray-50/50"}>
                  <td className="px-4 py-2.5 text-gray-500 whitespace-nowrap">{a.time}</td>
                  <td className="px-4 py-2.5 font-medium text-[#1A1A2E]">{a.act}</td>
                  <td className="px-4 py-2.5 text-gray-500 font-mono text-[12px]">{a.ip}</td>
                  <td className="px-4 py-2.5">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11.5px] font-bold ${a.ok?"text-emerald-600 bg-emerald-50":"text-red-600 bg-red-50"}`}>
                      {a.ok?<Check size={10}/>:<X size={10}/>}
                      {a.ok?"สำเร็จ":"ล้มเหลว"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Session timeout */}
      <SectionCard title="Session Timeout">
        <div className="flex items-center gap-4">
          <div>
            <p className="text-[13.5px] font-medium text-[#1A1A2E] mb-0.5">ออกจากระบบอัตโนมัติเมื่อไม่มีการใช้งาน</p>
            <p className="text-[12px] text-gray-400">ป้องกันการเข้าถึงโดยไม่ได้รับอนุญาต</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Sel value={timeout} onChange={setTimeout_} options={["1 ชั่วโมง","4 ชั่วโมง","8 ชั่วโมง","24 ชั่วโมง","ไม่มีกำหนด"]}/>
            <button className="px-4 py-2.5 bg-[#127EE3] text-white text-[13px] font-bold rounded-xl hover:bg-[#0e6bc7] transition-colors whitespace-nowrap">บันทึก</button>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

// ─── Tab 5: Billing ───────────────────────────────────────────────────────────
const PLANS = [
  {
    key:"starter", name:"Starter", price:"฿1,490", unit:"/เดือน", current:false,
    features:["ประกาศงาน 5 ตำแหน่ง","HR Users 2 คน","AI Credits 100/เดือน","รายงานพื้นฐาน"],
    cta:"Downgrade", ctaStyle:"border border-gray-200 text-gray-600 hover:border-gray-300",
  },
  {
    key:"pro", name:"Professional", price:"฿4,990", unit:"/เดือน", current:true,
    features:["ประกาศงาน 15 ตำแหน่ง","HR Users 5 คน","AI Credits 500/เดือน","รายงานขั้นสูง","Employer Branding","Top Picks AI"],
    cta:"แผนปัจจุบัน", ctaStyle:"bg-[#127EE3]/10 text-[#127EE3] font-bold cursor-default",
  },
  {
    key:"ent", name:"Enterprise", price:"ติดต่อ", unit:"", current:false,
    features:["ไม่จำกัดประกาศงาน","HR Users ไม่จำกัด","AI Credits ไม่จำกัด","Dedicated CSM","Custom Integrations","SLA 99.9%"],
    cta:"ติดต่อทีมขาย", ctaStyle:"bg-[#1A1A2E] text-white hover:bg-[#2a2a4e]",
  },
];

const BILLING_HIST = [
  { date:"23 เม.ย. 2569", desc:"Professional Monthly", amt:"฿4,990" },
  { date:"23 มี.ค. 2569", desc:"Professional Monthly", amt:"฿4,990" },
  { date:"23 ก.พ. 2569", desc:"Professional Monthly", amt:"฿4,990" },
  { date:"23 ม.ค. 2569", desc:"Professional Monthly", amt:"฿4,990" },
  { date:"23 ธ.ค. 2568", desc:"Professional Monthly", amt:"฿4,990" },
];

function BillingTab() {
  const [taxName,  setTaxName]  = useState("TopGun Technology Co., Ltd.");
  const [taxId,    setTaxId]    = useState("0105558123456");
  const [taxAddr,  setTaxAddr]  = useState("เลขที่ 88 ถนนสุขุมวิท แขวงคลองเตย กรุงเทพฯ 10110");
  const [taxZip,   setTaxZip]   = useState("10110");

  const usages = [
    { label:"ประกาศงาน", used:8,   max:15  },
    { label:"HR Users",  used:4,   max:5   },
    { label:"AI Credits",used:342, max:500 },
  ];

  return (
    <div className="space-y-5">
      {/* Current plan banner */}
      <div className="bg-gradient-to-br from-[#127EE3] to-[#0DC2FF] rounded-xl p-6 text-white shadow-lg shadow-[#127EE3]/20">
        <div className="flex items-start justify-between mb-5">
          <div>
            <p className="text-[11px] font-bold opacity-70 uppercase tracking-widest mb-1">แพ็กเกจปัจจุบัน</p>
            <p className="text-[24px] font-black">Professional</p>
            <p className="text-[13px] opacity-70 mt-0.5">รีนิวอัตโนมัติ 23 พ.ค. 2569</p>
          </div>
          <div className="text-right">
            <p className="text-[30px] font-black leading-none">฿4,990</p>
            <p className="text-[12px] opacity-60 mt-1">/ เดือน</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/20">
          {usages.map(u=>(
            <div key={u.label}>
              <div className="flex items-center justify-between mb-1">
                <p className="text-[11px] opacity-70">{u.label}</p>
                <p className="text-[12px] font-bold">{u.used}<span className="opacity-50 font-normal">/{u.max}</span></p>
              </div>
              <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{width:`${(u.used/u.max)*100}%`}}/>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Plan comparison */}
      <SectionCard title="เปรียบเทียบแผน">
        <div className="grid grid-cols-3 gap-3">
          {PLANS.map(p=>(
            <div key={p.key} className={`rounded-xl border p-4 flex flex-col transition-all ${p.current?"border-[#127EE3] shadow-md shadow-[#127EE3]/10 relative overflow-hidden":"border-gray-100 hover:border-gray-200"}`}>
              {p.current && <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#127EE3] to-[#0DC2FF]"/>}
              <p className="text-[13px] font-bold text-[#1A1A2E] mb-0.5">{p.name}</p>
              <div className="mb-3">
                <span className="text-[22px] font-black text-[#1A1A2E]">{p.price}</span>
                {p.unit && <span className="text-[12px] text-gray-400 ml-1">{p.unit}</span>}
              </div>
              <ul className="space-y-1.5 flex-1 mb-4">
                {p.features.map(f=>(
                  <li key={f} className="flex items-start gap-1.5 text-[12.5px] text-gray-600">
                    <Check size={12} className="text-emerald-500 flex-shrink-0 mt-0.5"/>
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-2 rounded-xl text-[12.5px] font-semibold transition-all ${p.ctaStyle}`}>{p.cta}</button>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Payment method */}
      <SectionCard title="วิธีชำระเงิน">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-100 bg-gray-50/50 mb-3 group">
          <div className="w-11 h-7 bg-[#1A1A2E] rounded-md flex items-center justify-center flex-shrink-0">
            <span className="text-white text-[9px] font-black tracking-widest">VISA</span>
          </div>
          <div className="flex-1">
            <p className="text-[13.5px] font-semibold text-[#1A1A2E]">•••• •••• •••• 4242</p>
            <p className="text-[12px] text-gray-400">หมดอายุ 12/2027</p>
          </div>
          <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">ค่าเริ่มต้น</span>
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="text-[12px] text-[#127EE3] font-medium hover:underline">เปลี่ยน</button>
            <span className="text-gray-300">·</span>
            <button className="text-[12px] text-red-500 font-medium hover:underline">ลบ</button>
          </div>
        </div>
        <button className="flex items-center gap-1.5 text-[13px] font-semibold text-[#127EE3] hover:text-[#0e6bc7] transition-colors">
          <Plus size={15}/> เพิ่มวิธีชำระเงิน
        </button>
      </SectionCard>

      {/* Billing history */}
      <SectionCard title="ประวัติการชำระเงิน">
        <div className="overflow-hidden rounded-xl border border-gray-100">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="bg-gray-50">
                {["วันที่","รายการ","จำนวนเงิน","สถานะ",""].map((h,i)=>(
                  <th key={i} className={`px-4 py-2.5 font-bold text-[11px] text-gray-500 uppercase tracking-wide ${i===4?"":"text-left"}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {BILLING_HIST.map((r,i)=>(
                <tr key={i} className={i%2===0?"bg-white":"bg-gray-50/50"}>
                  <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{r.date}</td>
                  <td className="px-4 py-3 font-medium text-[#1A1A2E]">{r.desc}</td>
                  <td className="px-4 py-3 font-bold text-[#1A1A2E]">{r.amt}</td>
                  <td className="px-4 py-3"><span className="text-[11.5px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg flex items-center gap-1 w-fit"><Check size={10}/>สำเร็จ</span></td>
                  <td className="px-4 py-3 text-right">
                    <button className="flex items-center gap-1 text-[12px] text-gray-400 hover:text-[#127EE3] transition-colors ml-auto">
                      <Download size={13}/> ใบเสร็จ
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Tax invoice */}
      <SectionCard title="ที่อยู่สำหรับออกใบกำกับภาษี">
        <div className="grid grid-cols-2 gap-4">
          <Field label="ชื่อบริษัท / ผู้ประกอบการ"><Inp value={taxName} onChange={setTaxName} placeholder="ชื่อบริษัท" /></Field>
          <Field label="เลขประจำตัวผู้เสียภาษี"><Inp value={taxId} onChange={setTaxId} placeholder="13 หลัก" /></Field>
          <Field label="ที่อยู่" full><Inp value={taxAddr} onChange={setTaxAddr} prefix={<MapPin size={14}/>} placeholder="ที่อยู่สำหรับออกใบกำกับภาษี" /></Field>
          <Field label="รหัสไปรษณีย์"><Inp value={taxZip} onChange={setTaxZip} placeholder="10xxx" /></Field>
        </div>
        <button className="mt-4 flex items-center gap-1.5 px-5 py-2.5 bg-[#127EE3] text-white text-[13px] font-bold rounded-xl hover:bg-[#0e6bc7] transition-colors">
          <Save size={14}/> บันทึกที่อยู่
        </button>
      </SectionCard>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function OrganizationSettingsPage({ onBack }: { onBack?: () => void }) {
  const [tab, setTab] = useState<Tab>("company");

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="mb-7">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">ระบบ</p>
        <h1 className="text-[24px] font-black text-[#1A1A2E] tracking-tight">ตั้งค่าองค์กร</h1>
        <p className="text-[14px] text-gray-400 mt-1">จัดการข้อมูล ทีม การแจ้งเตือน และความปลอดภัยขององค์กร</p>
      </div>

      <div className="flex gap-6 items-start">
        {/* Left nav */}
        <nav className="w-[200px] flex-shrink-0 bg-white rounded-xl border border-gray-100 p-2 sticky top-6">
          {TABS.map(t=>(
            <button key={t.key} onClick={()=>setTab(t.key)}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all text-left mb-0.5 last:mb-0 ${tab===t.key?"bg-[#0DC2FF]/10 text-[#127EE3] font-semibold":"text-gray-500 hover:bg-gray-50 hover:text-[#1A1A2E]"}`}>
              <span className={tab===t.key?"text-[#127EE3]":"text-gray-400"}>{t.icon}</span>
              {t.label}
              {tab===t.key && <ChevronRight size={13} className="ml-auto text-[#127EE3]"/>}
            </button>
          ))}
        </nav>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {tab === "company"       && <CompanyTab />}
          {tab === "team"          && <TeamTab />}
          {tab === "notifications" && <NotificationsTab />}
          {tab === "security"      && <SecurityTab />}
          {tab === "billing"       && <BillingTab />}
        </div>
      </div>
    </div>
  );
}
