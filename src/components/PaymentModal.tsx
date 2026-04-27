import { useState } from "react";
import {
  X, CreditCard, FileText, ChevronRight, Check, Lock,
  Building2, AlertCircle, Sparkles, Download, ArrowRight,
  CheckCircle2, Clock, Mail, Phone,
} from "lucide-react";

interface OrderItem {
  name: string;
  detail: string;
  price: number;
}

interface PaymentModalProps {
  items: OrderItem[];
  total: number;
  savings?: number;
  onClose: () => void;
}

type PayMethod = "card" | "invoice";
type Step = "method" | "card-detail" | "invoice-detail" | "processing" | "success";

// ─── helpers ─────────────────────────────────────────────────────────────────

function formatCardNumber(raw: string) {
  return raw.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}
function formatExpiry(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
  return digits;
}

// ─── sub-components ───────────────────────────────────────────────────────────

function OrderSummary({ items, total, savings }: { items: OrderItem[]; total: number; savings?: number }) {
  return (
    <div className="bg-[#F8FAFC] rounded-xl p-4 space-y-2">
      <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3">สรุปรายการ</p>
      {items.map((item) => (
        <div key={item.name} className="flex items-center justify-between">
          <div>
            <p className="text-[13px] font-semibold text-[#1A1A2E]">{item.name}</p>
            <p className="text-[11.5px] text-gray-400">{item.detail}</p>
          </div>
          <span className="text-[13px] font-bold text-[#1A1A2E]">฿{item.price.toLocaleString()}</span>
        </div>
      ))}
      <div className="border-t border-gray-200 pt-2 mt-2 flex items-center justify-between">
        <span className="text-[13px] font-bold text-[#1A1A2E]">รวมทั้งหมด</span>
        <div className="text-right">
          <p className="text-[18px] font-bold text-[#1A1A2E]">฿{total.toLocaleString()}</p>
          {savings && <p className="text-[11px] text-emerald-600 font-semibold">ประหยัด ฿{savings.toLocaleString()}</p>}
        </div>
      </div>
    </div>
  );
}

function MethodStep({
  items, total, savings, onSelect,
}: {
  items: OrderItem[];
  total: number;
  savings?: number;
  onSelect: (m: PayMethod) => void;
}) {
  return (
    <div className="space-y-5">
      <OrderSummary items={items} total={total} savings={savings} />

      <div>
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3">เลือกวิธีชำระเงิน</p>
        <div className="space-y-3">
          <button
            onClick={() => onSelect("card")}
            className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-100 hover:border-[#127EE3] hover:bg-[#F0F7FF] transition-all group"
          >
            <div className="w-11 h-11 bg-[#EBF5FF] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#127EE3]/20">
              <CreditCard className="w-5 h-5 text-[#127EE3]" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-[14px] font-bold text-[#1A1A2E]">บัตรเครดิต / บัตรเดบิต</p>
              <p className="text-[12px] text-gray-400">Visa, Mastercard, JCB — ชำระทันที</p>
            </div>
            <div className="flex items-center gap-1">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-5 opacity-60" />
              <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#127EE3]" />
            </div>
          </button>

          <button
            onClick={() => onSelect("invoice")}
            className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-100 hover:border-[#127EE3] hover:bg-[#F0F7FF] transition-all group"
          >
            <div className="w-11 h-11 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#127EE3]/10">
              <FileText className="w-5 h-5 text-gray-500 group-hover:text-[#127EE3]" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-[14px] font-bold text-[#1A1A2E]">วางบิล / ใบแจ้งหนี้</p>
              <p className="text-[12px] text-gray-400">เพื่อการเงินองค์กร — ชำระภายใน 30 วัน</p>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#127EE3]" />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 text-[11.5px] text-gray-400">
        <Lock className="w-3.5 h-3.5" />
        ข้อมูลการชำระเงินเข้ารหัสด้วย SSL 256-bit
      </div>
    </div>
  );
}

function CardDetailStep({
  total,
  onBack,
  onPay,
}: {
  total: number;
  onBack: () => void;
  onPay: () => void;
}) {
  const [cardNo, setCardNo] = useState("");
  const [name, setName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [saveCard, setSaveCard] = useState(false);

  const isValid = cardNo.replace(/\s/g, "").length === 16 && name.length > 2 && expiry.length === 5 && cvv.length >= 3;

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#EBF5FF] rounded-xl flex items-center justify-center flex-shrink-0">
          <CreditCard className="w-5 h-5 text-[#127EE3]" />
        </div>
        <div>
          <p className="text-[14px] font-bold text-[#1A1A2E]">ชำระด้วยบัตรเครดิต</p>
          <p className="text-[12px] text-gray-400">ยอดชำระ ฿{total.toLocaleString()}</p>
        </div>
      </div>

      {/* Card preview */}
      <div className="rounded-2xl bg-gradient-to-br from-[#127EE3] to-[#0DC2FF] p-5 text-white shadow-lg shadow-[#127EE3]/30">
        <div className="flex justify-between items-start mb-6">
          <div className="w-8 h-6 bg-white/30 rounded-sm" />
          <p className="text-[11px] font-semibold opacity-70">CREDIT CARD</p>
        </div>
        <p className="text-[17px] font-mono font-bold tracking-widest mb-4 opacity-90">
          {cardNo || "•••• •••• •••• ••••"}
        </p>
        <div className="flex justify-between items-end">
          <div>
            <p className="text-[10px] opacity-60 mb-0.5">CARDHOLDER</p>
            <p className="text-[13px] font-semibold uppercase">{name || "YOUR NAME"}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] opacity-60 mb-0.5">EXPIRES</p>
            <p className="text-[13px] font-semibold">{expiry || "MM/YY"}</p>
          </div>
        </div>
      </div>

      {/* Inputs */}
      <div className="space-y-3">
        <div>
          <label className="text-[12px] font-semibold text-gray-600 mb-1.5 block">หมายเลขบัตร</label>
          <input
            type="text"
            inputMode="numeric"
            placeholder="0000 0000 0000 0000"
            value={cardNo}
            onChange={(e) => setCardNo(formatCardNumber(e.target.value))}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] font-mono focus:outline-none focus:border-[#127EE3] focus:ring-2 focus:ring-[#127EE3]/20 transition-all"
          />
        </div>
        <div>
          <label className="text-[12px] font-semibold text-gray-600 mb-1.5 block">ชื่อบนบัตร</label>
          <input
            type="text"
            placeholder="FIRSTNAME LASTNAME"
            value={name}
            onChange={(e) => setName(e.target.value.toUpperCase())}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] uppercase focus:outline-none focus:border-[#127EE3] focus:ring-2 focus:ring-[#127EE3]/20 transition-all"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[12px] font-semibold text-gray-600 mb-1.5 block">วันหมดอายุ</label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="MM/YY"
              value={expiry}
              onChange={(e) => setExpiry(formatExpiry(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] font-mono focus:outline-none focus:border-[#127EE3] focus:ring-2 focus:ring-[#127EE3]/20 transition-all"
            />
          </div>
          <div>
            <label className="text-[12px] font-semibold text-gray-600 mb-1.5 block">CVV</label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="•••"
              maxLength={4}
              value={cvv}
              onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] font-mono focus:outline-none focus:border-[#127EE3] focus:ring-2 focus:ring-[#127EE3]/20 transition-all"
            />
          </div>
        </div>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <div
            onClick={() => setSaveCard((v) => !v)}
            className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${saveCard ? "bg-[#127EE3] border-[#127EE3]" : "border-gray-300"}`}
          >
            {saveCard && <Check className="w-3 h-3 text-white" />}
          </div>
          <span className="text-[13px] text-gray-600">บันทึกบัตรสำหรับครั้งถัดไป</span>
        </label>
      </div>

      <div className="flex gap-3">
        <button onClick={onBack} className="px-5 py-3 border border-gray-200 text-gray-600 text-[13px] font-semibold rounded-xl hover:border-gray-300 transition-colors">
          ย้อนกลับ
        </button>
        <button
          onClick={onPay}
          disabled={!isValid}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[14px] font-bold transition-all ${
            isValid
              ? "bg-gradient-to-r from-[#127EE3] to-[#0DC2FF] text-white shadow-md shadow-[#127EE3]/30 hover:shadow-lg"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          <Lock className="w-4 h-4" />
          ชำระ ฿{total.toLocaleString()}
        </button>
      </div>

      <div className="flex items-center justify-center gap-2 text-[11px] text-gray-400">
        <Lock className="w-3 h-3" />
        SSL Encrypted · PCI-DSS Compliant
      </div>
    </div>
  );
}

function InvoiceDetailStep({
  total,
  onBack,
  onSubmit,
}: {
  total: number;
  onBack: () => void;
  onSubmit: () => void;
}) {
  const [company, setCompany] = useState("");
  const [taxId, setTaxId] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [branch, setBranch] = useState("สำนักงานใหญ่");

  const isValid = company.length >= 2 && taxId.replace(/\D/g, "").length === 13 && address.length >= 2 && email.includes("@");

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
          <FileText className="w-5 h-5 text-gray-600" />
        </div>
        <div>
          <p className="text-[14px] font-bold text-[#1A1A2E]">วางบิล / ใบแจ้งหนี้</p>
          <p className="text-[12px] text-gray-400">ยอด ฿{total.toLocaleString()} · ชำระภายใน 30 วัน</p>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 flex items-start gap-2.5">
        <Clock className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
        <p className="text-[12.5px] text-amber-700">แพ็กเกจจะเปิดใช้งานได้หลังจากได้รับการชำระเงินภายใน 30 วัน ทีมจะส่งใบแจ้งหนี้ไปยัง Email ที่ระบุ</p>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-[12px] font-semibold text-gray-600 mb-1.5 block">ชื่อบริษัท / นิติบุคคล</label>
          <input
            type="text"
            placeholder="บริษัท ตัวอย่าง จำกัด"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] focus:outline-none focus:border-[#127EE3] focus:ring-2 focus:ring-[#127EE3]/20 transition-all"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[12px] font-semibold text-gray-600 mb-1.5 block">เลขประจำตัวผู้เสียภาษี</label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="0000000000000"
              maxLength={13}
              value={taxId}
              onChange={(e) => setTaxId(e.target.value.replace(/\D/g, "").slice(0, 13))}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] font-mono focus:outline-none focus:border-[#127EE3] focus:ring-2 focus:ring-[#127EE3]/20 transition-all"
            />
          </div>
          <div>
            <label className="text-[12px] font-semibold text-gray-600 mb-1.5 block">สาขา</label>
            <input
              type="text"
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] focus:outline-none focus:border-[#127EE3] focus:ring-2 focus:ring-[#127EE3]/20 transition-all"
            />
          </div>
        </div>
        <div>
          <label className="text-[12px] font-semibold text-gray-600 mb-1.5 block">ที่อยู่สำหรับออกใบกำกับภาษี</label>
          <textarea
            placeholder="เลขที่ ถนน แขวง/ตำบล เขต/อำเภอ จังหวัด รหัสไปรษณีย์"
            rows={2}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] focus:outline-none focus:border-[#127EE3] focus:ring-2 focus:ring-[#127EE3]/20 transition-all resize-none"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[12px] font-semibold text-gray-600 mb-1.5 block">Email สำหรับส่งใบแจ้งหนี้</label>
            <input
              type="email"
              placeholder="finance@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] focus:outline-none focus:border-[#127EE3] focus:ring-2 focus:ring-[#127EE3]/20 transition-all"
            />
          </div>
          <div>
            <label className="text-[12px] font-semibold text-gray-600 mb-1.5 block">เบอร์ติดต่อ (ไม่บังคับ)</label>
            <input
              type="tel"
              placeholder="02-xxx-xxxx"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] focus:outline-none focus:border-[#127EE3] focus:ring-2 focus:ring-[#127EE3]/20 transition-all"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={onBack} className="px-5 py-3 border border-gray-200 text-gray-600 text-[13px] font-semibold rounded-xl hover:border-gray-300 transition-colors">
          ย้อนกลับ
        </button>
        <button
          onClick={onSubmit}
          disabled={!isValid}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[14px] font-bold transition-all ${
            isValid
              ? "bg-gradient-to-r from-[#1A1A2E] to-[#243058] text-white shadow-md hover:shadow-lg"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          <FileText className="w-4 h-4" />
          ส่งคำขอวางบิล
        </button>
      </div>
    </div>
  );
}

function ProcessingStep() {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-5">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-[#127EE3]/20" />
        <div className="absolute inset-0 rounded-full border-4 border-t-[#127EE3] animate-spin" />
      </div>
      <div className="text-center">
        <p className="text-[16px] font-bold text-[#1A1A2E]">กำลังดำเนินการ...</p>
        <p className="text-[13px] text-gray-400 mt-1">กรุณารอสักครู่ อย่าปิดหน้าต่างนี้</p>
      </div>
    </div>
  );
}

function SuccessStep({
  method,
  items,
  total,
  onClose,
}: {
  method: PayMethod;
  items: OrderItem[];
  total: number;
  onClose: () => void;
}) {
  const isCard = method === "card";
  return (
    <div className="space-y-5">
      {/* Hero */}
      <div className="flex flex-col items-center py-6 gap-3">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
          <CheckCircle2 className="w-9 h-9 text-emerald-500" />
        </div>
        <div className="text-center">
          <p className="text-[18px] font-bold text-[#1A1A2E]">
            {isCard ? "ชำระเงินสำเร็จ!" : "ส่งคำขอวางบิลสำเร็จ!"}
          </p>
          <p className="text-[13px] text-gray-500 mt-1">
            {isCard
              ? "แพ็กเกจของคุณเปิดใช้งานแล้ว ขอบคุณที่ไว้วางใจ Super Recruit"
              : "ทีมการเงินจะส่งใบแจ้งหนี้ภายใน 1 วันทำการ แพ็กเกจจะเปิดเมื่อชำระแล้ว"}
          </p>
        </div>
      </div>

      {/* Receipt */}
      <div className="bg-[#F8FAFC] rounded-xl p-4 space-y-2.5 border border-gray-100">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
          {isCard ? "ใบเสร็จรับเงิน" : "คำขอวางบิล"}
        </p>
        <div className="flex justify-between text-[12.5px] text-gray-400">
          <span>หมายเลขอ้างอิง</span>
          <span className="font-mono font-bold text-[#1A1A2E]">SR-{Math.floor(Math.random() * 900000 + 100000)}</span>
        </div>
        <div className="flex justify-between text-[12.5px] text-gray-400">
          <span>วันที่</span>
          <span className="text-[#1A1A2E] font-semibold">24 เม.ย. 2569</span>
        </div>
        {items.map((item) => (
          <div key={item.name} className="flex justify-between text-[12.5px]">
            <span className="text-gray-600">{item.name} <span className="text-gray-400">({item.detail})</span></span>
            <span className="text-[#1A1A2E] font-semibold">฿{item.price.toLocaleString()}</span>
          </div>
        ))}
        <div className="border-t border-gray-200 pt-2 flex justify-between">
          <span className="text-[13px] font-bold text-[#1A1A2E]">รวม</span>
          <span className="text-[15px] font-bold text-[#127EE3]">฿{total.toLocaleString()}</span>
        </div>
      </div>

      {/* What's next */}
      <div className="space-y-2.5">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">ขั้นตอนถัดไป</p>
        {isCard ? (
          <>
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#1A1A2E]">แพ็กเกจเปิดใช้งานแล้ว</p>
                <p className="text-[12px] text-gray-400">กลับสู่ Dashboard และเริ่มใช้งานได้ทันที</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 bg-[#EBF5FF] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Mail className="w-3.5 h-3.5 text-[#127EE3]" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#1A1A2E]">ใบเสร็จส่งทาง Email แล้ว</p>
                <p className="text-[12px] text-gray-400">ตรวจสอบ inbox หรือโฟลเดอร์ spam</p>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#1A1A2E]">รอรับใบแจ้งหนี้ภายใน 1 วันทำการ</p>
                <p className="text-[12px] text-gray-400">ส่งไปยัง Email ที่ระบุไว้</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 bg-[#EBF5FF] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Phone className="w-3.5 h-3.5 text-[#127EE3]" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#1A1A2E]">ทีม Account จะติดต่อกลับ</p>
                <p className="text-[12px] text-gray-400">หากมีข้อสงสัยติดต่อ 02-xxx-xxxx</p>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="flex gap-3 pt-1">
        <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-600 text-[13px] font-semibold rounded-xl hover:border-gray-300 transition-colors">
          <Download className="w-4 h-4" />
          บันทึกใบเสร็จ
        </button>
        <button
          onClick={onClose}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-[#127EE3] to-[#0DC2FF] text-white font-bold text-[14px] rounded-xl shadow-md shadow-[#127EE3]/25 hover:shadow-lg transition-all"
        >
          กลับสู่ Dashboard
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ─── Main modal ───────────────────────────────────────────────────────────────

const STEP_TITLES: Record<Step, string> = {
  method: "เลือกวิธีชำระเงิน",
  "card-detail": "ข้อมูลบัตรเครดิต",
  "invoice-detail": "ข้อมูลสำหรับวางบิล",
  processing: "กำลังดำเนินการ",
  success: "เสร็จสิ้น",
};

export default function PaymentModal({ items, total, savings, onClose }: PaymentModalProps) {
  const [step, setStep] = useState<Step>("method");
  const [method, setMethod] = useState<PayMethod>("card");

  const handleMethodSelect = (m: PayMethod) => {
    setMethod(m);
    setStep(m === "card" ? "card-detail" : "invoice-detail");
  };

  const handlePay = () => {
    setStep("processing");
    setTimeout(() => setStep("success"), 2200);
  };

  const canClose = step !== "processing";
  const showBack = step === "method" || step === "card-detail" || step === "invoice-detail";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#1A1A2E]/50 backdrop-blur-sm"
        onClick={canClose ? onClose : undefined}
      />

      {/* Panel */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-2">
            {step === "success" && <Sparkles className="w-4 h-4 text-emerald-500" />}
            <h2 className="text-[15px] font-bold text-[#1A1A2E]">{STEP_TITLES[step]}</h2>
          </div>
          {canClose && (
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          )}
        </div>

        {/* Progress dots */}
        {step !== "processing" && step !== "success" && (
          <div className="flex items-center gap-1.5 px-6 py-2 border-b border-gray-50 flex-shrink-0">
            {(["method", "card-detail", "success"] as const).map((s, i) => {
              const steps: Step[] = ["method", "card-detail", "invoice-detail", "success"];
              const current = steps.indexOf(step);
              const done = i < current;
              const active = i === current || (i === 1 && (step === "card-detail" || step === "invoice-detail"));
              return (
                <div key={s} className={`h-1 rounded-full flex-1 transition-all ${done || active ? "bg-[#127EE3]" : "bg-gray-100"}`} />
              );
            })}
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === "method" && (
            <MethodStep items={items} total={total} savings={savings} onSelect={handleMethodSelect} />
          )}
          {step === "card-detail" && (
            <CardDetailStep total={total} onBack={() => setStep("method")} onPay={handlePay} />
          )}
          {step === "invoice-detail" && (
            <InvoiceDetailStep total={total} onBack={() => setStep("method")} onSubmit={handlePay} />
          )}
          {step === "processing" && <ProcessingStep />}
          {step === "success" && (
            <SuccessStep method={method} items={items} total={total} onClose={onClose} />
          )}
        </div>
      </div>
    </div>
  );
}
