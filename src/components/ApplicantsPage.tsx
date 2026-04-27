import { useState } from "react";
import {
  ArrowLeft, Sparkles, Search, ChevronDown, Clock, MapPin, Briefcase,
  Star, CheckCircle2, AlertCircle, MessageCircle, Send, Zap, Award,
  Circle, Eye, GraduationCap, Banknote, Heart, Brain, Camera, Music,
  Gamepad2, Globe, Palette, FileText, X, TrendingUp, BookmarkPlus,
  Calendar, Wrench,
} from "lucide-react";
import type { ApplicantRow, TopPickApplicant, PipelineStage } from "../data/applicants";
import { mockApplicants, topPickApplicants, PIPELINE_STAGES } from "../data/applicants";
import ApplicantDetailPanel from "./ApplicantDetailPanel";

// ─── Augmented applicant type with full card fields ───────────────────────────

interface AugmentedApplicant extends ApplicantRow {
  hobbies?: string[];
  hobbyDescription?: string;
  strengthDescription?: string;
  competencies?: string[];
  deepAnalysis?: { label: string; detail: string }[];
  whyYoullLike?: string[];
}

// ─── Augmented data ────────────────────────────────────────────────────────────

const augmentedApplicants: AugmentedApplicant[] = mockApplicants.map((a) => {
  switch (a.id) {
    case "a1":
      return {
        ...a,
        hobbies: ["Photography", "Travel"],
        hobbyDescription: "มองโลกผ่าน visual storytelling และหาแรงบันดาลใจจากทุกที่",
        strengthDescription: "นำทีมออกแบบและสร้าง design system ที่ทีมอื่นพึ่งพาได้จริง",
        competencies: ["มีความคิดสร้างสรรค์", "สื่อสารและถ่ายทอดได้ดี", "ยึดมั่นในมาตรฐาน"],
        deepAnalysis: [
          { label: "การคิดและการสร้าง", detail: "มีแนวโน้มคิดไอเดียใหม่ จาก Photography และประสบการณ์ออกแบบ product scale ใหญ่มา 5 ปี" },
          { label: "การนำทีม", detail: "เคยนำทีม design 8 คน แสดงถึงความสามารถด้าน leadership ที่พิสูจน์แล้ว" },
          { label: "การทำผลลัพธ์", detail: "มีประสบการณ์ design system ที่ใช้งานจริงใน production กว่า 3 ปี" },
        ],
        whyYoullLike: [
          "ประสบการณ์ตรง 5 ปีกับ product ที่มีผู้ใช้จริง — มีความเข้าใจ scale และ production constraint ที่หาได้ยากในตลาด",
          "นำทีม design ได้จริงและสร้าง design system ที่ sustain ได้ในระยะยาว — ลด overhead ของทีม dev อย่างมีนัยสำคัญ",
          "Portfolio แข็งแกร่งและมีเหตุผลชัดเจนอยู่เบื้องหลัง design decision ทุกชิ้น — ไม่ใช่แค่หน้าสวย",
        ],
      };
    case "a2":
      return {
        ...a,
        hobbies: ["Travel", "Podcast"],
        hobbyDescription: "มองโลกกว้าง ชอบเรียนรู้จากประสบการณ์และมุมมองใหม่ๆ",
        strengthDescription: "สืบค้นจนเข้าใจ user อย่างลึกซึ้งและตัดสินใจด้วย data เสมอ",
        competencies: ["คิดวิเคราะห์เป็นระบบ", "มุ่งมั่นในผลลัพธ์", "ใส่ใจทุกรายละเอียด"],
        deepAnalysis: [
          { label: "การคิดวิเคราะห์", detail: "มีความสามารถด้าน data-driven design และ A/B testing จาก Agoda ที่เน้นการวัดผล" },
          { label: "การทำผลลัพธ์", detail: "มี UX Research ที่แข็งแกร่ง สามารถ close research loop ด้วยตัวเองโดยไม่ต้องรอทีม" },
          { label: "การทำงานกับคน", detail: "ทักษะ data-driven ทำให้อธิบาย design decision กับ stakeholder ได้ชัดเจน" },
        ],
        whyYoullLike: [
          "UX Research และ A/B Testing เชี่ยวชาญในคนเดียว — ครบ feedback loop โดยไม่ต้องพึ่งทีม data",
          "Data-driven design mindset ทำให้ตัดสินใจได้ดีกว่าในสถานการณ์ที่ intuition กับ data ขัดกัน",
          "เงินเดือนอยู่ใน budget และมีพื้นที่เติบโตอีกมาก — คุ้มค่ากว่า senior ที่มีประสบการณ์ใกล้กัน",
        ],
      };
    case "a3":
      return {
        ...a,
        hobbies: ["Gaming", "DIY"],
        hobbyDescription: "ชอบสร้างสิ่งใหม่และแก้ปัญหาด้วย logic ที่ชัดเจน",
        strengthDescription: "ออกแบบโดยเข้าใจ technical constraint จริงและทำงานกับ dev ได้โดยไม่มี friction",
        competencies: ["เข้าใจ technical constraint", "กล้าลองผิดลองถูก", "ใส่ใจทุกรายละเอียด"],
        deepAnalysis: [
          { label: "การคิดและการสร้าง", detail: "Engineering background ทำให้มองเห็น constraint ที่ designer ส่วนใหญ่มองข้าม" },
          { label: "การทำผลลัพธ์", detail: "ประสบการณ์ fintech/crypto ทำให้เข้าใจ high-stakes design ที่ user trust เป็นเรื่อง critical" },
          { label: "การทำงานกับคน", detail: "Figma proficiency สูงและพูดภาษา dev ได้ ทำให้ handoff ราบรื่นโดยไม่ต้องมีคนกลาง" },
        ],
        whyYoullLike: [
          "Engineering background ทำให้ออกแบบ state และ interaction ที่ implement ได้จริงทุกครั้ง — ลด round trip กับ developer อย่างมีนัยสำคัญ",
          "4 ปีใน Bitkub คือการออกแบบใน environment ที่ user ไม่ยอมรับ confusion — standard สูงกว่า product ทั่วไปมาก",
          "Figma proficiency สูงและมี design token experience — เข้า design system workflow ได้ทันที",
        ],
      };
    case "a4":
      return {
        ...a,
        hobbies: ["Illustration", "Dance"],
        hobbyDescription: "แสดงออกผ่านงาน visual และมี aesthetic sense ที่ชัดเจน",
        strengthDescription: "สร้าง visual ที่ user ไว้วางใจได้ทันทีและ communicate ได้โดยไม่ต้องอธิบาย",
        competencies: ["มีทักษะเรื่องสี", "มีความคิดสร้างสรรค์", "กล้าแสดงออก"],
        deepAnalysis: [
          { label: "การคิดและการสร้าง", detail: "Fine Arts background ให้ visual foundation ที่แข็งแกร่ง ทำให้ผลงานมี quality สูงแม้ในระยะเวลาสั้น" },
          { label: "การทำผลลัพธ์", detail: "มี potential สูงและ visual design แข็งแกร่ง เหมาะกับองค์กรที่ต้องการคน grow ในระยะยาว" },
          { label: "การทำงานกับคน", detail: "เงินเดือนต่ำแสดงว่าสนใจงานที่ได้เรียนรู้ — สัญญาณ retention ที่ดีกว่าการจ่ายสูง" },
        ],
        whyYoullLike: [
          "Fine Arts background ให้ visual quality ที่สูงกว่าปกติ — ผลงานดูน่าเชื่อถือตั้งแต่ first impression",
          "เงินเดือนต่ำกว่า market — สัญญาณว่าสนใจงานที่ได้เรียนรู้และเติบโต ไม่ใช่แค่เงิน",
          "Potential สูงในคนที่ประสบการณ์น้อย — ถ้า mentor ถูกทาง จะโตเร็วกว่า timeline บอก",
        ],
      };
    case "a5":
      return {
        ...a,
        hobbies: ["Reading", "Travel"],
        hobbyDescription: "ดูดซับ perspective หลายแบบและมองภาพระยะยาวได้ชัดเจน",
        strengthDescription: "นำทีมขนาดใหญ่และสร้าง design culture ที่ scale ได้ในองค์กร enterprise",
        competencies: ["คิดเชิงกลยุทธ์", "มีวิสัยทัศน์", "สื่อสารและถ่ายทอดได้ดี"],
        deepAnalysis: [
          { label: "การนำทีม", detail: "ประสบการณ์ lead team ขนาดใหญ่ใน enterprise แสดงให้เห็น leadership ที่ผ่านการพิสูจน์แล้ว" },
          { label: "การคิดเชิงกลยุทธ์", detail: "HCI master's จาก CMU ทำให้วิเคราะห์ user need และ business goal ได้อย่างเชื่อมโยง" },
          { label: "การสื่อสารและถ่ายทอด", detail: "International background ทำให้ present และ align stakeholder หลายระดับได้ดีมาก" },
        ],
        whyYoullLike: [
          "HCI master's จาก CMU บวกกับ 7 ปีประสบการณ์ enterprise — หาได้ยากมากในตลาดไทย",
          "เคย lead team ขนาดใหญ่และสร้าง design process ที่ scale ได้ — ไม่ต้องเทรน lead ใหม่ตั้งแต่ต้น",
          "International background ทำให้ communicate กับ global stakeholder ได้โดยไม่ต้อง translate",
        ],
      };
    case "a6":
      return {
        ...a,
        hobbies: ["Travel", "Photography"],
        hobbyDescription: "มองโลกกว้างและหาแรงบันดาลใจจากประสบการณ์หลากหลาย",
        strengthDescription: "เข้าใจ complex user journey และทำงานในทีมใหญ่ได้โดยไม่ต้องปรับตัวมาก",
        competencies: ["ทำงานร่วมกันได้ดี", "เข้าใจ user journey", "ปรับตัวได้เร็ว"],
        deepAnalysis: [
          { label: "การคิดและการสร้าง", detail: "E-commerce experience ทำให้เข้าใจ user journey ที่ซับซ้อนและออกแบบ flow ที่ลด drop-off ได้" },
          { label: "การทำงานกับคน", detail: "ประสบการณ์ทีมใหญ่ใน Shopee ทำให้ cross-functional collaboration เป็นเรื่องปกติ ไม่ใช่ challenge" },
          { label: "การทำผลลัพธ์", detail: "Portfolio ที่ดีแสดงให้เห็นความสามารถในการ deliver งานคุณภาพสูงอย่างสม่ำเสมอ" },
        ],
        whyYoullLike: [
          "E-commerce experience ทำให้เข้าใจ user journey ที่ซับซ้อนในแบบที่คนนอก domain ต้องใช้เวลาสะสม",
          "ประสบการณ์ทีมใหญ่ใน Shopee ทำให้ปรับตัวกับ structure ขนาดกลางได้ดีและ onboard เร็ว",
          "เงินเดือนอยู่ใน budget และ portfolio แข็งแกร่ง — คุ้มค่าในระยะสั้นและระยะยาว",
        ],
      };
    case "a7":
      return {
        ...a,
        hobbies: ["Gaming", "Reading"],
        hobbyDescription: "หาความสนุกในระบบและกฎกติกาที่ซ่อนอยู่เบื้องหลัง",
        strengthDescription: "คิดเป็นระบบและทำงานร่วมกับ developer ได้โดยไม่ต้องแปลทุกอย่าง",
        competencies: ["เข้าใจทั้ง design และ tech", "ทำงานร่วมกับ dev ได้ดี", "คิดวิเคราะห์เป็นระบบ"],
        deepAnalysis: [
          { label: "การคิดวิเคราะห์", detail: "CS background ทำให้วิเคราะห์ technical constraint ได้และออกแบบ state ที่ implement ได้จริง" },
          { label: "การทำงานกับคน", detail: "Developer communication เป็น strength หลัก ลด handoff friction ระหว่าง design กับ engineering ได้จริง" },
          { label: "การคิดและการสร้าง", detail: "Consumer product experience ใน Wongnai ทำให้เข้าใจ user behaviour ที่เป็น mass market" },
        ],
        whyYoullLike: [
          "CS background ทำให้พูดภาษา dev และภาษา user ได้ในคนเดียว — ลด misalignment และ handoff round ได้มาก",
          "Consumer product experience ใน Wongnai ทำให้เข้าใจ user ที่หลากหลายในแบบที่ B2B designer ไม่มี",
          "4 ปีและเงินเดือนสมเหตุสมผล — คุณภาพสูงกว่า price point",
        ],
      };
    case "a8":
      return {
        ...a,
        hobbies: ["Illustration", "Photography"],
        hobbyDescription: "สร้างงาน visual ที่มีเอกลักษณ์และมองเห็น beauty ในทุกรายละเอียด",
        strengthDescription: "Visual craft ระดับสูงที่สร้างความน่าเชื่อถือให้ brand ได้ทันที",
        competencies: ["มีทักษะเรื่องสี", "ใส่ใจทุกรายละเอียด", "Brand design"],
        deepAnalysis: [
          { label: "การคิดและการสร้าง", detail: "Agency background ให้ visual craft ที่สูงมาก แต่ product design methodology อาจต้องพัฒนาเพิ่ม" },
          { label: "การทำผลลัพธ์", detail: "6 ปีใน BBDO แสดงถึงความสามารถในการส่งงานคุณภาพสูงภายใต้ deadline แน่น" },
          { label: "การทำงานกับคน", detail: "Brand design experience ทำให้ทำงานกับ marketing และ stakeholder ได้ดี" },
        ],
        whyYoullLike: [
          "Visual craft ระดับสูงสุดในกลุ่ม — ถ้าต้องการยก visual bar ของ product คนนี้ทำได้ทันที",
          "6 ปีใน agency ที่ deadline แน่น หมายถึงทำงานภายใต้ pressure ได้และส่งงานตรงเวลาเสมอ",
          "Brand design expertise ช่วยให้ product มี visual coherence ที่ user รู้สึกได้แม้ไม่รู้ว่าทำไม",
        ],
      };
    case "a9":
      return {
        ...a,
        hobbies: ["Travel", "Cycling"],
        hobbyDescription: "ชอบสำรวจโลกและค้นหา insight จากประสบการณ์ตรง",
        strengthDescription: "ออกแบบ mobile-first experience ที่ user ทุกกลุ่มเข้าถึงได้อย่างเท่าเทียม",
        competencies: ["Mobile-first expert", "Accessibility knowledge", "Scale design"],
        deepAnalysis: [
          { label: "การคิดเชิงระบบ", detail: "Grab experience ทำให้เข้าใจ complex user journey และ edge case ที่ system ระดับ regional ต้องรับมือ" },
          { label: "การคิดและการสร้าง", detail: "Accessibility knowledge ที่หายากมากในตลาดไทย ทำให้ product ครอบคลุม user ทุกกลุ่ม" },
          { label: "การทำผลลัพธ์", detail: "6 ปีของ mobile-first design ใน ride-hailing ที่ user ต้องตัดสินใจเร็ว — standard สูงมาก" },
        ],
        whyYoullLike: [
          "6 ปีใน Grab Thailand หมายถึงเข้าใจ scale และ complex user journey ในแบบที่ไม่มี shortcut",
          "Accessibility knowledge ที่หายากมากในตลาด — ถ้าต้องการ product ที่ครอบคลุม user ทุกกลุ่ม คนนี้คือ answer",
          "Mobile-first design expertise ที่พิสูจน์แล้วใน app ที่ user ต้องตัดสินใจทุกวัน — quality สูงมาก",
        ],
      };
    case "a10":
      return {
        ...a,
        hobbies: ["Reading", "Gaming"],
        hobbyDescription: "ชอบหาความสัมพันธ์ระหว่าง system ต่างๆ และเรียนรู้ผ่านการลงมือทำ",
        strengthDescription: "ออกแบบ fintech UX ที่ precision สูงและ user trust เป็นเรื่อง critical",
        competencies: ["Fintech expert", "B2B product", "ใส่ใจทุกรายละเอียด"],
        deepAnalysis: [
          { label: "การคิดเชิงระบบ", detail: "B2B product experience ทำให้เข้าใจ workflow ที่ซับซ้อนและออกแบบ interface ที่ precision สูง" },
          { label: "การทำผลลัพธ์", detail: "Fintech และ security UX experience แสดงถึงความสามารถในการ deliver งานที่มี compliance สูง" },
          { label: "การคิดวิเคราะห์", detail: "SQL และ data analysis skills ทำให้ตัดสินใจด้วย data และวัดผล design ได้เอง" },
        ],
        whyYoullLike: [
          "Fintech background ที่แข็งแกร่ง เข้าใจ compliance และ security UX ซึ่งสำคัญมากและหาได้ยาก",
          "B2B product experience ทำให้เข้าใจ user ที่ต้องการ precision สูง ไม่ใช่แค่ UI สวย",
          "SQL skills ทำให้ทำงานกับ data team ได้โดยตรง ลด dependency และ iteration cycle ได้มาก",
        ],
      };
    case "a11":
      return {
        ...a,
        hobbies: ["Writing", "Reading"],
        hobbyDescription: "ชอบสื่อสารความคิดอย่างชัดเจนและค้นหาความหมายจากทุกสิ่ง",
        strengthDescription: "ถ่ายทอด design rationale ให้ stakeholder เข้าใจและเห็นพ้องได้ทุกครั้ง",
        competencies: ["สื่อสารและถ่ายทอดได้ดี", "UX Writing", "Storytelling"],
        deepAnalysis: [
          { label: "การสื่อสารและถ่ายทอด", detail: "Communication background ทำให้ storytelling และ UX writing เป็น strength ที่โดดเด่นและหายาก" },
          { label: "การคิดและการสร้าง", detail: "Retail tech experience เข้าใจ consumer journey และสามารถ translate เป็น UX content ได้ดี" },
          { label: "การทำงานกับคน", detail: "Presentation skills ทำให้ align stakeholder และทีมได้โดยไม่ต้องมีคนกลาง" },
        ],
        whyYoullLike: [
          "UX Writing ที่แข็งแกร่งคือสิ่งที่ทีม product ส่วนใหญ่ขาด — copy ที่ดีลด support ticket และเพิ่ม conversion ได้จริง",
          "Communication background ทำให้อธิบาย design rationale ให้ stakeholder เข้าใจได้ดีกว่า designer ที่จบตรงมา",
          "Retail tech experience เข้าใจ consumer behaviour ในแบบที่เชื่อมโยงกับ business outcome ได้ชัดเจน",
        ],
      };
    case "a12":
      return {
        ...a,
        hobbies: ["Photography", "Cycling"],
        hobbyDescription: "มองโลกด้วย systems thinking และหา pattern ในทุกสิ่งที่เห็น",
        strengthDescription: "สร้าง design team จากศูนย์และวาง culture ที่ scale ได้ในระยะยาว",
        competencies: ["คิดเชิงลึก", "มีวิสัยทัศน์", "กล้าตัดสินใจ"],
        deepAnalysis: [
          { label: "การนำทีม", detail: "Sea/Shopee pedigree และประสบการณ์ build design team แสดงถึง leadership ระดับสูงมาก" },
          { label: "การคิดเชิงระบบ", detail: "8 ปีใน regional tech company ทำให้เข้าใจ scale, reusability และ long-term design investment" },
          { label: "การพัฒนาคน", detail: "Mentorship track record ที่พิสูจน์แล้ว ทำให้ทีมโตไปพร้อมกับ product" },
        ],
        whyYoullLike: [
          "Sea/Shopee experience ระดับ regional คือ bar สูงสุดในกลุ่มนี้ — เข้าใจ scale ที่ designer อื่นไม่มีโอกาสเห็น",
          "เคย build design team จากศูนย์ — ถ้าต้องการคน setup process และ culture ใหม่ คนนี้ทำได้ทันที",
          "Mentorship track record ที่พิสูจน์แล้ว ทำให้ทีมรอบข้างโตไปพร้อมกัน ไม่ใช่แค่ตัวเองดี",
        ],
      };
    case "a13":
      return {
        ...a,
        hobbies: ["Sketching", "Reading"],
        hobbyDescription: "คิดด้วย spatial reasoning และมองโครงสร้างของสิ่งต่างๆ อย่างลึกซึ้ง",
        strengthDescription: "สร้าง information architecture ที่ user navigate ได้โดยไม่ต้องอ่าน label",
        competencies: ["ละเอียดรอบคอบ", "คิดเป็นระบบ", "มีทักษะ IA"],
        deepAnalysis: [
          { label: "การคิดเชิงระบบ", detail: "Architecture background ให้ spatial reasoning และ IA skills ที่ UX designer ทั่วไปไม่มีโดยธรรมชาติ" },
          { label: "การคิดและการสร้าง", detail: "Fintech experience เพิ่ม technical knowledge ทำให้ออกแบบ flow ที่ secure และ compliant ได้" },
          { label: "การทำผลลัพธ์", detail: "Detail-oriented โดยธรรมชาติ จาก Architecture training ที่ mistake มีผลกระทบจริง" },
        ],
        whyYoullLike: [
          "Architecture background ให้ IA skills ที่ UX bootcamp ไม่สอน — user จะ navigate product ได้โดยสัญชาตญาณ",
          "Fintech experience ใน Rabbit LINE Pay เพิ่ม domain knowledge ที่สำคัญสำหรับ financial product",
          "เงินเดือนอยู่ใน budget และยังมีพื้นที่เติบโต — ลงทุนในคนที่มี unique background ที่หาได้ยาก",
        ],
      };
    case "a14":
      return {
        ...a,
        hobbies: ["Gaming", "Cycling"],
        hobbyDescription: "ชอบ challenge ตัวเองและหาวิธีที่มีประสิทธิภาพที่สุดในทุกสิ่ง",
        strengthDescription: "ทำ data-driven design loop ได้ครบในคนเดียวและ onboard ทีมใหม่ได้เร็ว",
        competencies: ["E-commerce large scale", "Agile experience", "ตัดสินใจด้วย data"],
        deepAnalysis: [
          { label: "การคิดวิเคราะห์", detail: "A/B Testing และ Analytics ที่แข็งแกร่งจาก Lazada ทำให้วัดผล design decision ได้จริง" },
          { label: "การทำผลลัพธ์", detail: "Agile experience หลายปีทำให้ทำงานใน sprint ได้อย่างราบรื่น iterate เร็วและ deliver ตรงเวลา" },
          { label: "การทำงานกับคน", detail: "PM collaboration ที่แข็งแกร่ง ทำให้ bridge ระหว่าง business requirement กับ design solution ได้ดี" },
        ],
        whyYoullLike: [
          "E-commerce scale ใหญ่ใน Lazada ทำให้เข้าใจ data-driven design loop และ iteration ในระดับที่คนนอก domain ไม่เคยเห็น",
          "Agile experience หลายปี — onboard ทีมได้เร็ว ไม่ต้องปรับกระบวนการใหม่ตั้งแต่ต้น",
          "A/B Testing ที่แข็งแกร่งคู่กับ Product Thinking — ไม่ใช่แค่ออกแบบสวย แต่วัดผลและ improve ได้เอง",
        ],
      };
    case "a15":
      return {
        ...a,
        hobbies: ["Music Production", "Gaming"],
        hobbyDescription: "ชอบสร้างสิ่งที่มี rhythm และ flow ที่รู้สึกได้แม้ไม่รู้ว่าทำไม",
        strengthDescription: "สร้าง interaction design และ animation ที่ทำให้ product รู้สึก premium โดยไม่ต้องอธิบาย",
        competencies: ["Interaction & Animation", "High bar environment", "ใส่ใจทุกรายละเอียด"],
        deepAnalysis: [
          { label: "การคิดและการสร้าง", detail: "KBTG pedigree แสดงว่าผ่าน bar ที่สูงมาแล้ว มีทักษะ interaction design และ animation ที่หายากในตลาดไทย" },
          { label: "การทำผลลัพธ์", detail: "ProtoPie และ Principle proficiency ทำให้ prototype ที่ realistic มากพอให้ test กับ user จริงได้ทันที" },
          { label: "การทำงานกับคน", detail: "High bar environment training ทำให้มี standard ที่สูงและสามารถ raise bar ให้ทีมรอบข้างได้" },
        ],
        whyYoullLike: [
          "Interaction design และ animation ที่แข็งแกร่งหายากมากในตลาดไทย — ถ้าต้องการ product ที่ feel premium คนนี้คือ key",
          "KBTG pedigree หมายความว่าผ่าน quality bar สูงมาแล้ว — ไม่ต้องปลูกฝัง standard ใหม่ตั้งแต่ต้น",
          "ProtoPie และ Principle ในคนเดียว — prototype ที่ realistic พอให้ test กับ user จริงโดยไม่ต้องพึ่ง developer",
        ],
      };
    case "a16":
      return {
        ...a,
        hobbies: ["Reading", "Cooking"],
        hobbyDescription: "ชอบทำงานอย่างพิถีพิถันและหาทางเดินที่ดีที่สุดในทุกสิ่ง",
        strengthDescription: "ออกแบบ form และ process UX ที่ user error น้อยที่สุดในสภาพแวดล้อม compliance สูง",
        competencies: ["Form & process UX", "Insurance domain", "ละเอียดรอบคอบ"],
        deepAnalysis: [
          { label: "การคิดเชิงระบบ", detail: "Insurance sector experience ให้ความเข้าใจ compliance design ที่ทำให้ออกแบบ form ที่ user ไม่ error" },
          { label: "การทำผลลัพธ์", detail: "Process design ที่แข็งแกร่ง ทำให้ workflow ซับซ้อนดูเรียบง่ายสำหรับ user ปลายทาง" },
          { label: "การทำงานกับคน", detail: "Insurance domain knowledge ทำให้คุยกับ business stakeholder ได้โดยไม่ต้องมีคนแปล requirement" },
        ],
        whyYoullLike: [
          "Form และ process UX ที่แข็งแกร่ง — ถ้ามี workflow ซับซ้อนในระบบ คนนี้ทำให้ดูเรียบง่ายได้จริง",
          "Insurance domain knowledge ทำให้ onboard เร็วใน compliance-heavy environment",
          "เงินเดือนต่ำกว่า budget — โอกาสที่ดีถ้าต้องการคนที่ทำงาน detail-oriented ได้อย่างเชื่อถือได้",
        ],
      };
    case "a17":
      return {
        ...a,
        hobbies: ["Travel", "Reading"],
        hobbyDescription: "มองหา insight จากหลายมุมมองและเชื่อมโยง business กับ design ได้ชัดเจน",
        strengthDescription: "วัดผล design decision ด้วย metrics และ present ต่อ business stakeholder ได้โดยไม่ต้องแปล",
        competencies: ["Business acumen", "Metric-driven", "SaaS product"],
        deepAnalysis: [
          { label: "การคิดเชิงกลยุทธ์", detail: "Business administration background ทำให้เชื่อม design decision กับ business outcome ได้โดยธรรมชาติ" },
          { label: "การทำผลลัพธ์", detail: "SaaS product experience ที่หายากในไทย ทำให้เข้าใจ B2B user และ enterprise workflow ได้ดี" },
          { label: "การทำงานกับคน", detail: "Workshop facilitation skills ทำให้ lead design thinking session และ align stakeholder ได้ในคนเดียว" },
        ],
        whyYoullLike: [
          "Business background ทำให้พูดภาษา ROI กับ stakeholder ได้โดยตรง — ไม่ต้องมี PM มา translate design เป็น business case",
          "SaaS product experience ที่หายากในไทย — เข้าใจ enterprise user ที่ต้องการ efficiency ไม่ใช่ delight",
          "Metric-driven approach ทำให้วัดผลและ justify design investment ได้ด้วยตัวเองทุกครั้ง",
        ],
      };
    case "a18":
      return {
        ...a,
        hobbies: ["Gaming", "Sketching"],
        hobbyDescription: "ชอบ challenge ตัวเองและคิดหา solution ใหม่อย่างต่อเนื่อง",
        strengthDescription: "Execute เร็ว iterate ไว และสร้าง startup-grade design ที่ ship ได้ใน timeline สั้น",
        competencies: ["YC Startup experience", "High potential", "Rapid Prototyping"],
        deepAnalysis: [
          { label: "การคิดและการสร้าง", detail: "YC และ Thiel Fellow background แสดงถึงความสามารถในการ innovate และ solve hard problem" },
          { label: "การทำผลลัพธ์", detail: "Rapid prototyping และ startup design experience ทำให้ ship ได้เร็วโดยไม่ sacrificing quality" },
          { label: "การตัดสินใจเชิงรุก", detail: "React proficiency ทำให้ prototype และทำ design-to-code handoff ได้โดยตรง ลด cycle time มาก" },
        ],
        whyYoullLike: [
          "YC background และ Thiel Fellow แสดง potential สูงมาก — growth curve ชันผิดปกติสำหรับ 2.5 ปี",
          "React proficiency ทำให้ทำ design-to-code ได้โดยตรง ลด handoff round และ misalignment ได้อย่างมีนัยสำคัญ",
          "Startup experience ทำให้ทำงานได้ใน ambiguity สูงโดยไม่ต้องการ spec ละเอียดก่อนลงมือ",
        ],
      };
    case "a19":
      return {
        ...a,
        hobbies: ["Reading", "Writing"],
        hobbyDescription: "คิดเยอะ อ่านเยอะ และมองเห็น pattern ในพฤติกรรมมนุษย์ที่คนอื่นมองข้าม",
        strengthDescription: "ค้นหาความจริงของ user อย่างเป็นระบบและ translate เป็น insight ที่ทีม act ได้ทันที",
        competencies: ["Google pedigree", "Research rigor", "Psychology background"],
        deepAnalysis: [
          { label: "การคิดวิเคราะห์", detail: "Psychology master's จาก Mahidol ทำให้เข้าใจ human behaviour เชิงระบบในแบบที่ UX bootcamp ไม่สอน" },
          { label: "การคิดเชิงลึก", detail: "Google research methodology ที่แข็งแกร่ง ทำให้ research output มี rigor ที่ทีม trust ได้" },
          { label: "การทำงานกับคน", detail: "Workshop facilitation skills ทำให้ run usability session และ synthesize insight ร่วมกับทีมได้" },
        ],
        whyYoullLike: [
          "Google pedigree และ Psychology master's คือ research rigor ที่สูงที่สุดในกลุ่มนี้ — insight ที่ได้มีคุณภาพสูงกว่าที่คิด",
          "Qual และ Quant research ในคนเดียว — ครบ feedback loop โดยไม่ต้องแบ่งงานระหว่าง researcher สองคน",
          "ถ้าต้องการยก research capability ของทีมขึ้นอีกระดับ — คนนี้เป็น answer ที่หาได้ยากมากในตลาดไทย",
        ],
      };
    case "a20":
      return {
        ...a,
        hobbies: ["Sketching", "Travel"],
        hobbyDescription: "มองโลกผ่าน visual lens และหาความงามในทุก medium ที่สัมผัสได้",
        strengthDescription: "ออกแบบได้หลาย medium และ adapt style ให้เข้ากับ context ได้อย่างรวดเร็ว",
        competencies: ["Versatile", "Long experience", "Visual storytelling"],
        deepAnalysis: [
          { label: "การคิดและการสร้าง", detail: "Architecture visual sense บวกกับ 9 ปีประสบการณ์ทำให้มี instinct ที่ดีในการ judge design quality" },
          { label: "การทำผลลัพธ์", detail: "Versatility สูง — ปรับตัวกับ project type ต่างๆ ได้เร็วและไม่ต้องรอ brief ซ้ำ" },
          { label: "การสื่อสารและถ่ายทอด", detail: "Editorial design background ทำให้ storytelling และ information hierarchy ชัดเจนในทุก format" },
        ],
        whyYoullLike: [
          "9 ปีประสบการณ์ที่หลากหลาย ทำให้ปรับตัวและ contribute ได้ทันทีใน project ประเภทใดก็ได้",
          "Architecture visual sense ให้ spatial reasoning ที่ designer ทั่วไปไม่มี — IA และ layout มี logic ที่ user รู้สึกได้",
          "Versatility สูง — ถ้าทีมมีงานหลากหลาย type คนนี้เป็น asset ที่ไม่ต้องแบ่งตาม role ชัดเจน",
        ],
      };
    case "a21":
      return {
        ...a,
        hobbies: ["Gaming", "Cooking"],
        hobbyDescription: "ชอบแก้ปัญหาอย่างสร้างสรรค์และหาวิธีใหม่ในสิ่งที่ทำซ้ำๆ",
        strengthDescription: "ออกแบบ workflow ที่ซับซ้อนให้เรียบง่ายสำหรับ user ที่ต้องใช้งานภายใต้ pressure สูง",
        competencies: ["Logistics UX", "Workflow design", "Competitive salary"],
        deepAnalysis: [
          { label: "การคิดเชิงระบบ", detail: "Logistics tech experience ทำให้เข้าใจ complex workflow design ที่ user ต้องตัดสินใจเร็วในสนาม" },
          { label: "การคิดและการสร้าง", detail: "Driver app UX ที่แข็งแกร่งทำให้ออกแบบ interface สำหรับ multi-tasking user ได้ดีกว่า UX ทั่วไป" },
          { label: "การทำผลลัพธ์", detail: "Competitive salary และ potential สูง — ลงทุนตอนนี้และ grow ได้อีกมากในระยะยาว" },
        ],
        whyYoullLike: [
          "Logistics UX experience ทำให้เข้าใจ complex workflow ในแบบที่ consumer product designer ไม่มีโอกาสเจอ",
          "Driver app UX ที่ต้องออกแบบสำหรับ user ที่ใช้งานขณะขับรถ — standard การ simplify ที่สูงมาก",
          "เงินเดือนดีและมี potential — ถ้า mentor ถูกทิศทาง จะโตเร็วกว่า timeline บอก",
        ],
      };
    case "a22":
      return {
        ...a,
        hobbies: ["Photography", "Travel"],
        hobbyDescription: "มองโลกผ่าน visual storytelling และดูดซับ perspective จากประสบการณ์หลายแบบ",
        strengthDescription: "สร้าง platform design ที่ consistent ข้าม iOS, Android, Web โดยไม่ต้องออกแบบซ้ำสามรอบ",
        competencies: ["LINE pedigree", "Platform design expert", "Design System"],
        deepAnalysis: [
          { label: "การคิดเชิงระบบ", detail: "LINE pedigree ให้ความเข้าใจ platform design ที่ scale ข้าม device และ OS ได้อย่างเชื่อมโยง" },
          { label: "การทำผลลัพธ์", detail: "7 ปีกับ feature ที่มี MAU หลายสิบล้านคน แสดงถึงความสามารถ deliver งานใน high-stakes environment" },
          { label: "การคิดและการสร้าง", detail: "Design System expertise ทำให้ทีม design เดินหน้าได้เร็วขึ้นอย่างมีนัยสำคัญในระยะยาว" },
        ],
        whyYoullLike: [
          "LINE pedigree และ 7 ปีกับ feature MAU หลายสิบล้านคน — scale ที่หาได้ยากมากในตลาดไทย",
          "Platform design expertise ข้าม iOS, Android, Web ในคนเดียว — ลด inconsistency และ redesign cycle ได้มาก",
          "Design System experience ที่แข็งแกร่ง ทำให้ทีมทั้งหมดทำงานได้เร็วขึ้นหลัง onboard ไม่นาน",
        ],
      };
    case "a23":
      return {
        ...a,
        hobbies: ["Reading", "Cycling"],
        hobbyDescription: "ชอบหาความสัมพันธ์ระหว่าง system ต่างๆ และ document สิ่งที่เรียนรู้อย่างละเอียด",
        strengthDescription: "ออกแบบ enterprise UX ที่ stakeholder หลายระดับยอมรับและ compliance team sign off ได้",
        competencies: ["Enterprise UX", "Stakeholder management", "Documentation"],
        deepAnalysis: [
          { label: "การคิดเชิงระบบ", detail: "PTT Digital enterprise experience ทำให้เข้าใจ complex organizational process และ compliance requirement" },
          { label: "การทำผลลัพธ์", detail: "Documentation ที่แข็งแกร่งทำให้ design decision ถูก record ไว้และ team ถัดไปสามารถ pick up ได้ทันที" },
          { label: "การทำงานกับคน", detail: "Stakeholder management ใน government/enterprise context ทำให้ align คนหลายฝ่ายได้โดยไม่เกิด conflict" },
        ],
        whyYoullLike: [
          "Enterprise UX ที่แข็งแกร่ง — ถ้ามี complex internal tool หรือ B2B product คนนี้เข้าใจ user ที่ใช้งานจริงดีที่สุด",
          "Stakeholder management ที่ผ่านการ align คนหลายฝ่ายใน enterprise มาแล้ว — ไม่มี politics ที่รับมือไม่ได้",
          "Documentation excellence ทำให้ knowledge ไม่หายไปเมื่อ designer เปลี่ยน — ทีมทุกคนได้ประโยชน์",
        ],
      };
    case "a24":
      return {
        ...a,
        hobbies: ["Gaming", "Cycling"],
        hobbyDescription: "ชอบ challenge ที่มีกติกาชัดเจนและหาวิธี optimize ในทุก iteration",
        strengthDescription: "ทำ design-to-engineer handoff ที่ราบรื่นและ iterate เร็วใน fast-paced consumer product",
        competencies: ["Consumer product", "Developer handoff", "Growth Design"],
        deepAnalysis: [
          { label: "การคิดและการสร้าง", detail: "foodpanda experience ทำให้เข้าใจ fast-paced consumer product และ iterate ได้รวดเร็วใน delivery context" },
          { label: "การทำผลลัพธ์", detail: "CS background และ Design Tokens experience ทำให้ handoff กับ engineer ราบรื่นและลด revision ได้มาก" },
          { label: "การทำงานกับคน", detail: "Cross-functional CS-designer background ทำให้เป็นสะพานระหว่าง engineering และ product ได้ดี" },
        ],
        whyYoullLike: [
          "CS background ทำให้ทำ design-to-code handoff ได้โดยตรง ลด round trip กับ developer อย่างมีนัยสำคัญ",
          "foodpanda experience ใน fast-paced consumer product ทำให้ iterate ได้รวดเร็วและรับ feedback ได้ไว",
          "Growth Design skills ที่หายาก — ช่วยวัดผล design experiment และ optimize conversion ได้ด้วยตัวเอง",
        ],
      };
    default:
      return a;
  }
});

// ─── Shared helpers (mirrors TopPicksPage pattern) ────────────────────────────

const hobbyIconMap: Record<string, React.ReactNode> = {
  "Photography": <Camera className="w-3 h-3" />,
  "Music Production": <Music className="w-3 h-3" />,
  "Gaming": <Gamepad2 className="w-3 h-3" />,
  "Travel": <Globe className="w-3 h-3" />,
  "Illustration": <Palette className="w-3 h-3" />,
};

const hobbyAdjectiveMap: Record<string, string> = {
  "Photography": "Creative",
  "Film": "Narrative",
  "Sketching": "Expressive",
  "Music Production": "Rhythmic",
  "Gaming": "Systematic",
  "Cooking": "Methodical",
  "Travel": "Curious",
  "Rock Climbing": "Determined",
  "Yoga": "Balanced",
  "Writing": "Articulate",
  "DIY": "Inventive",
  "Illustration": "Visual",
  "Podcast": "Communicative",
  "Board Games": "Tactical",
  "Dance": "Dynamic",
  "Reading": "Thoughtful",
  "Cycling": "Persistent",
};

const strengthNounMap: Record<string, string> = {
  "Negotiation": "Negotiator",
  "Strategic Thinking": "Strategist",
  "Storytelling": "Storyteller",
  "Leadership": "Leader",
  "Empathy": "Empath",
  "Execution": "Executor",
  "Facilitation": "Facilitator",
  "Analytical Thinking": "Analyst",
  "Innovation": "Innovator",
  "Communication": "Communicator",
  "Problem Solving": "Problem-Solver",
  "Mentoring": "Mentor",
  "Vision": "Visionary",
  "Research": "Researcher",
  "Collaboration": "Collaborator",
};

function deriveCharacter(hobbies: string[], strengths: string[]) {
  const adj1 = hobbyAdjectiveMap[hobbies[0]] ?? hobbies[0] ?? "Creative";
  const noun1 = strengthNounMap[strengths[0]] ?? strengths[0] ?? "Thinker";
  const noun2 = strengthNounMap[strengths[1]] ?? strengths[1] ?? noun1;
  return {
    fromHobbies: `${adj1} ${noun2}`,
    fromStrengths: `${adj1} ${noun1}`,
  };
}

// ─── Badge components ─────────────────────────────────────────────────────────

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 90
      ? "bg-emerald-50 text-emerald-600 border-emerald-200"
      : score >= 80
      ? "bg-blue-50 text-blue-600 border-blue-200"
      : score >= 70
      ? "bg-amber-50 text-amber-600 border-amber-200"
      : "bg-gray-100 text-gray-500 border-gray-200";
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

// ─── Anonymous avatar (matches TopPicksPage) ──────────────────────────────────

function AnonymousAvatar({ initials, color }: { initials: string; color: string }) {
  return (
    <div
      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-[13px] font-bold flex-shrink-0"
      style={{ backgroundColor: color }}
    >
      {initials}
    </div>
  );
}

// ─── Full applicant card matching Top Picks card structure ────────────────────

function ApplicantCard({
  applicant,
  onSelect,
}: {
  applicant: AugmentedApplicant;
  onSelect: (a: ApplicantRow) => void;
}) {
  const [shortlisted, setShortlisted] = useState(applicant.stage === "screening");
  const [messageSent, setMessageSent] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const matchColor =
    applicant.matchScore >= 85
      ? "text-emerald-600 bg-emerald-50 border-emerald-100"
      : applicant.matchScore >= 70
      ? "text-[#127EE3] bg-[#EBF5FF] border-[#127EE3]/20"
      : "text-gray-500 bg-gray-50 border-gray-200";

  const hasCharacter = applicant.hobbies && applicant.hobbies.length > 0 && applicant.strengths && applicant.strengths.length > 0;
  const character = hasCharacter ? deriveCharacter(applicant.hobbies!, applicant.strengths!) : null;
  const hobbyIcon = hasCharacter ? hobbyIconMap[applicant.hobbies![0]] : null;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="p-6 flex gap-6">

        {/* LEFT — Profile */}
        <div className="w-[256px] flex-shrink-0 border-r border-gray-100 pr-6">
          {/* Header */}
          <div className="flex items-start gap-3 mb-5">
            <AnonymousAvatar initials={applicant.initials} color={applicant.avatarColor} />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] text-[#111827] font-semibold leading-snug mb-1">{applicant.name}</p>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-md border ${matchColor}`}>
                  {applicant.matchScore}% match
                </span>
                <StageBadge stage={applicant.stage} />
              </div>
            </div>
          </div>

          {/* Key info rows */}
          <div className="space-y-2 text-[12.5px] mb-4">
            <div className="flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
              <span className="font-medium text-[#111827] leading-snug">{applicant.currentTitle} · {applicant.currentCompany}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <Clock className="w-3.5 h-3.5 text-gray-300 flex-shrink-0" />
              <span>{applicant.experience} ประสบการณ์</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <MapPin className="w-3.5 h-3.5 text-gray-300 flex-shrink-0" />
              <span>{applicant.location}</span>
            </div>
            <div className="flex items-start gap-2 text-gray-500">
              <GraduationCap className="w-3.5 h-3.5 text-gray-300 flex-shrink-0 mt-0.5" />
              <span className="leading-relaxed">{applicant.education}</span>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
              <Banknote className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
              <span className="font-semibold text-[#111827] text-[13px]">{applicant.salaryExpect}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-[11.5px]">
              <Clock className="w-3 h-3 flex-shrink-0" />
              <span>สมัครเมื่อ {applicant.appliedAt}</span>
            </div>
          </div>

          {/* Matched Skills */}
          {applicant.skills && applicant.skills.length > 0 && (
            <div className="pt-3 border-t border-gray-100">
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Matched Skills</p>
              <div className="flex flex-wrap gap-1">
                {applicant.skills.map((s) => (
                  <span key={s} className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-gray-100 text-gray-600">{s}</span>
                ))}
              </div>
            </div>
          )}

          {/* Core Competencies */}
          {applicant.competencies && applicant.competencies.length > 0 && (
            <div className="pt-3 mt-3 border-t border-gray-100">
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Core Competencies</p>
              <div className="flex flex-wrap gap-1">
                {applicant.competencies.map((c) => (
                  <span key={c} className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-teal-50 text-teal-700">{c}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT — Why + Character + Signals + CTAs */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Status info strip */}
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            {!applicant.isRead && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-[11px] font-semibold text-blue-600">
                <Eye className="w-3 h-3" />
                ยังไม่ได้อ่าน
              </div>
            )}
            {applicant.interviewDate && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-100 text-[11px] font-semibold text-amber-600">
                <Calendar className="w-3 h-3" />
                สัมภาษณ์ {applicant.interviewDate}
              </div>
            )}
            {applicant.offerAmount && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-[11px] font-semibold text-emerald-600">
                <CheckCircle2 className="w-3 h-3" />
                Offer: {applicant.offerAmount}
              </div>
            )}
          </div>

          {/* Why label */}
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Why This Candidate Stands Out</p>

          {/* Why insights */}
          {applicant.whyYoullLike && applicant.whyYoullLike.length > 0 ? (
            <ul className="space-y-2.5 mb-5">
              {applicant.whyYoullLike.slice(0, 3).map((item, i) => (
                <li key={i} className="flex gap-3 text-[13px] text-gray-700 leading-[1.65]">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gray-100 text-gray-400 text-[10px] font-bold flex items-center justify-center mt-[1px]">{i + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mb-5 px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-100">
              <p className="text-[12.5px] text-gray-500 leading-relaxed italic">{applicant.aiSummary}</p>
            </div>
          )}

          {/* Character (Hobbies / Strengths) */}
          {hasCharacter && character && (
            <div className="mb-4 pt-3 border-t border-gray-100">
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2.5">ตัวตน (Character)</p>
              <div className="flex items-stretch gap-2">
                <div className="flex-1 rounded-lg bg-blue-50 border border-blue-100 px-3 py-2.5">
                  <p className="text-[9px] font-medium text-gray-400 mb-1.5">Hobbies</p>
                  <div className="flex items-center gap-1.5 mb-1">
                    {hobbyIcon && <span className="text-gray-500">{hobbyIcon}</span>}
                    <span className="text-[12px] font-semibold text-gray-700 leading-tight">{character.fromHobbies}</span>
                  </div>
                  {applicant.hobbyDescription && (
                    <p className="text-[12px] text-gray-500 leading-relaxed">{applicant.hobbyDescription}</p>
                  )}
                </div>
                <div className="flex-1 rounded-lg bg-pink-50 border border-pink-100 px-3 py-2.5">
                  <p className="text-[9px] font-medium text-gray-400 mb-1.5">Strengths</p>
                  <span className="text-[12px] font-semibold text-gray-700 leading-tight block mb-1">{character.fromStrengths}</span>
                  {applicant.strengthDescription && (
                    <p className="text-[12px] text-gray-500 leading-relaxed">{applicant.strengthDescription}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Behavioral Signals */}
          {applicant.deepAnalysis && applicant.deepAnalysis.length > 0 && (
            <div className="mb-4 pt-3 border-t border-gray-100">
              <div className="flex items-center gap-1.5 mb-2">
                <Brain className="w-3 h-3 text-gray-400" />
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Behavioral Signals</span>
                <span className="text-[10px] text-gray-300 ml-1">· AI</span>
              </div>
              <ul className="space-y-1.5">
                {applicant.deepAnalysis.map((item, i) => (
                  <li key={i} className="flex gap-2.5 text-[12px] leading-relaxed text-gray-500">
                    <span className="flex-shrink-0 w-1 h-1 rounded-full bg-gray-300 mt-[7px]" />
                    <span><span className="font-medium text-gray-700">{item.label}</span> — {item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* CTAs */}
          <div className="flex items-center gap-2 mt-auto pt-3 border-t border-gray-100 flex-wrap">
            <button
              onClick={() => onSelect(applicant)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-semibold bg-gradient-to-r from-[#01BFF9] to-[#019EFC] text-white hover:opacity-90 transition-opacity"
            >
              <FileText className="w-3.5 h-3.5" />
              ดูโปรไฟล์
            </button>
            <button
              onClick={() => setMessageSent((v) => !v)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-medium transition-all ${
                messageSent
                  ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                  : "border border-gray-300 text-gray-600 hover:border-[#019EFC] hover:text-[#019EFC]"
              }`}
            >
              {messageSent ? <><CheckCircle2 className="w-3.5 h-3.5" />ส่งแล้ว</> : <><MessageCircle className="w-3.5 h-3.5" />ส่งข้อความสนใจ</>}
            </button>
            <button
              onClick={() => setShortlisted((v) => !v)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13px] font-medium border transition-all ${
                shortlisted
                  ? "bg-amber-50 text-amber-600 border-amber-200"
                  : "border-gray-200 text-gray-500 hover:border-amber-200 hover:text-amber-600"
              }`}
            >
              <BookmarkPlus className="w-3.5 h-3.5" />
              {shortlisted ? "ชอร์ตลิสต์แล้ว" : "ชอร์ตลิสต์"}
            </button>
            {applicant.stage === "interview_1" || applicant.stage === "interview_2" ? (
              <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13px] font-medium border border-gray-200 text-gray-500 hover:border-[#019EFC] hover:text-[#019EFC] transition-all">
                <Calendar className="w-3.5 h-3.5" />
                นัด Interview
              </button>
            ) : null}
            {applicant.stage === "offer" && applicant.offerAmount ? (
              <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13px] font-medium border border-emerald-200 text-emerald-600 bg-emerald-50">
                <CheckCircle2 className="w-3.5 h-3.5" />
                ส่ง Offer แล้ว
              </button>
            ) : null}
            <button
              onClick={() => setDismissed(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[12.5px] text-gray-400 hover:text-red-400 transition-all ml-auto"
            >
              <X className="w-3.5 h-3.5" />
              ไม่เหมาะ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Top Pick card (existing, unchanged) ─────────────────────────────────────

function TopPickCard({ candidate }: { candidate: TopPickApplicant }) {
  const [messageSent, setMessageSent] = useState(false);
  const character = deriveCharacter(candidate.hobbies, candidate.strengths);
  const hobbyIcon = hobbyIconMap[candidate.hobbies[0]];

  return (
    <div className="rounded-2xl border border-[#0DC2FF]/35 bg-white overflow-hidden shadow-[0_4px_24px_rgba(13,194,255,0.10)] hover:shadow-[0_8px_32px_rgba(13,194,255,0.16)] transition-all duration-300">
      <div className="h-1.5 bg-gradient-to-r from-[#0DC2FF] via-[#127EE3] to-[#0DC2FF]" />
      <div className="p-6 flex gap-6">

        <div className="w-[290px] flex-shrink-0 border-r border-gray-100 pr-6">
          <div className="flex items-start gap-3 mb-5">
            <div className="w-12 h-12 rounded-2xl bg-[#F0F2F5] border border-gray-200 flex items-center justify-center flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7 text-gray-300" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-[14px] text-[#1A1A2E] font-bold leading-snug">{candidate.currentTitle}</p>
              <div className="inline-flex items-center gap-1 mt-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-gradient-to-r from-[#0DC2FF] to-[#127EE3] text-white shadow-sm tracking-wide uppercase">
                <Zap className="w-2.5 h-2.5" />
                AI Top Pick
              </div>
            </div>
          </div>

          <div className="space-y-2 text-[13px] border border-gray-100 rounded-xl px-3.5 py-3 bg-gray-50/50">
            <div className="flex items-start gap-2">
              <Briefcase className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
              <span className="font-semibold text-[#1A1A2E] leading-snug">{candidate.currentCompany}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <Clock className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
              <span>{candidate.experience} ประสบการณ์</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
              <span>{candidate.location}</span>
            </div>
            <div className="flex items-start gap-2 text-gray-500">
              <GraduationCap className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
              <span className="leading-snug">{candidate.education}</span>
            </div>
            <div className="flex items-center gap-2 pt-1 border-t border-gray-100 mt-1">
              <Banknote className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
              <span className="font-bold text-[#1A1A2E]">{candidate.salaryExpect}</span>
            </div>
          </div>

          {candidate.matchedSkills.length > 0 && (
            <div className="mt-4 pt-3.5 border-t border-gray-100">
              <div className="flex items-center gap-1.5 mb-2">
                <Wrench className="w-3 h-3 text-gray-400" />
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Matched Skills</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {candidate.matchedSkills.map((s) => (
                  <span key={s} className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#F0F8FF] border border-[#0DC2FF]/20 text-[#0277a8]">{s}</span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-4 pt-3.5 border-t border-gray-100">
            <div className="flex items-center gap-1.5 mb-2">
              <Star className="w-3 h-3 text-amber-400 fill-amber-300" />
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Match Score</span>
            </div>
            <div className="flex items-center gap-2">
              <ScoreBadge score={candidate.matchScore} />
              <span className="text-[11px] text-gray-400">ตรงกับ JD</span>
            </div>
          </div>
        </div>

        <div className="flex-1 min-w-0 flex flex-col">
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-400" />
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Why This Candidate Stands Out</span>
            </div>
          </div>
          <ul className="space-y-2.5 mb-5">
            {candidate.whyYoullLike.map((item, i) => (
              <li key={i} className="flex gap-2.5 text-[13.5px] text-gray-700 leading-relaxed">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#0DC2FF] mt-[7px]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mb-4 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-1.5 mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-[#0DC2FF]" />
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">ตัวตน (Character)</span>
            </div>
            <div className="flex items-stretch gap-2">
              <div className="flex-1 rounded-lg bg-blue-50 border border-blue-100 px-3 py-2.5">
                <p className="text-[9px] font-medium text-gray-400 mb-1.5">Hobbies</p>
                <div className="flex items-center gap-1.5 mb-1">
                  {hobbyIcon && <span className="text-gray-500">{hobbyIcon}</span>}
                  <span className="text-[12px] font-semibold text-gray-700 leading-tight">{character.fromHobbies}</span>
                </div>
                {candidate.hobbyDescription && (
                  <p className="text-[12px] text-gray-500 leading-relaxed">{candidate.hobbyDescription}</p>
                )}
              </div>
              <div className="flex-1 rounded-lg bg-pink-50 border border-pink-100 px-3 py-2.5">
                <p className="text-[9px] font-medium text-gray-400 mb-1.5">Strengths</p>
                <span className="text-[12px] font-semibold text-gray-700 leading-tight block mb-1">{character.fromStrengths}</span>
                {candidate.strengthDescription && (
                  <p className="text-[12px] text-gray-500 leading-relaxed">{candidate.strengthDescription}</p>
                )}
              </div>
            </div>
          </div>

          {candidate.deepAnalysis && candidate.deepAnalysis.length > 0 && (
            <div className="mb-4 pt-3 border-t border-gray-100">
              <div className="flex items-center gap-1.5 mb-2">
                <Brain className="w-3 h-3 text-gray-400" />
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Behavioral Signals</span>
                <span className="text-[10px] text-gray-300 ml-1">· AI</span>
              </div>
              <ul className="space-y-1.5">
                {candidate.deepAnalysis.map((item, i) => (
                  <li key={i} className="flex gap-2.5 text-[12px] leading-relaxed text-gray-500">
                    <span className="flex-shrink-0 w-1 h-1 rounded-full bg-gray-300 mt-[7px]" />
                    <span><span className="font-medium text-gray-700">{item.label}</span> — {item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex items-center gap-2 mt-auto pt-3 border-t border-gray-100">
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-semibold bg-gradient-to-r from-[#01BFF9] to-[#019EFC] text-white hover:opacity-90 transition-opacity">
              <FileText className="w-3.5 h-3.5" />
              ดูเรซูเม่
            </button>
            <button
              onClick={() => setMessageSent(true)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-semibold transition-all ${
                messageSent
                  ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                  : "border border-[#127EE3] text-[#127EE3] hover:bg-[#127EE3] hover:text-white"
              }`}
            >
              {messageSent ? <><CheckCircle2 className="w-4 h-4" />ส่งแล้ว</> : <><MessageCircle className="w-4 h-4" />ส่งข้อความสนใจ</>}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

// ─── Stage filter options ─────────────────────────────────────────────────────

const STAGE_FILTER_OPTIONS: { key: PipelineStage | "all"; label: string }[] = [
  { key: "all", label: "ทั้งหมด" },
  { key: "new", label: "ใหม่" },
  { key: "screening", label: "ชอร์ตลิสต์" },
  { key: "interview_1", label: "สัมภาษณ์" },
  { key: "offer", label: "Offer" },
  { key: "hired", label: "รับเข้าทำงาน" },
  { key: "rejected", label: "ไม่ผ่าน" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

interface ApplicantsPageProps {
  jobTitle?: string;
  onBack: () => void;
}

export default function ApplicantsPage({ jobTitle = "Product Designer (UI/UX)", onBack }: ApplicantsPageProps) {
  const [stageFilter, setStageFilter] = useState<PipelineStage | "all">("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"matchScore" | "appliedAt">("matchScore");
  const [selected, setSelected] = useState<ApplicantRow | null>(null);

  const filtered = augmentedApplicants
    .filter((a) => {
      if (stageFilter !== "all" && a.stage !== stageFilter) return false;
      if (search && !a.name.toLowerCase().includes(search.toLowerCase()) && !a.currentTitle.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "matchScore") return b.matchScore - a.matchScore;
      return 0;
    });

  const stageStats = PIPELINE_STAGES.reduce(
    (acc, s) => {
      acc[s.key] = mockApplicants.filter((a) => a.stage === s.key).length;
      return acc;
    },
    {} as Record<PipelineStage, number>
  );

  const unreadCount = mockApplicants.filter((a) => !a.isRead).length;

  const buildMixedList = () => {
    const result: (AugmentedApplicant | TopPickApplicant)[] = [];
    let topPickIndex = 0;
    for (let i = 0; i < filtered.length; i++) {
      result.push(filtered[i]);
      if ((i + 1) % 8 === 0 && topPickIndex < topPickApplicants.length) {
        result.push(topPickApplicants[topPickIndex]);
        topPickIndex++;
      }
    }
    return result;
  };

  const mixedList = buildMixedList();

  const handleStageChange = (applicantId: string, newStage: PipelineStage) => {
    if (selected && selected.id === applicantId) {
      setSelected({ ...selected, stage: newStage });
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5]">
      <div className="max-w-screen-lg mx-auto w-full px-6 py-6">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-xl bg-white border border-gray-100 flex items-center justify-center hover:border-[#127EE3] hover:text-[#127EE3] transition-all"
          >
            <ArrowLeft className="w-4.5 h-4.5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <p className="text-[12px] font-bold text-[#0DC2FF] uppercase tracking-widest">ผู้สมัคร</p>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#127EE3] text-white text-[11px] font-bold">
                  {unreadCount} ใหม่
                </span>
              )}
            </div>
            <h1 className="text-[22px] font-bold text-[#1A1A2E]">{jobTitle}</h1>
            <p className="text-[13px] text-gray-400">
              {mockApplicants.length} คนทั้งหมด · {stageStats.new ?? 0} ใหม่ · {stageStats.interview_1 + stageStats.interview_2} สัมภาษณ์
            </p>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-3 mb-5">
          {[
            { label: "ใหม่", key: "new" as PipelineStage, icon: <Circle className="w-3.5 h-3.5" />, iconColor: "text-gray-400", numColor: "text-gray-700", activeBar: "bg-gray-400" },
            { label: "ชอร์ตลิสต์", key: "screening" as PipelineStage, icon: <Eye className="w-3.5 h-3.5" />, iconColor: "text-[#127EE3]", numColor: "text-[#127EE3]", activeBar: "bg-[#127EE3]" },
            { label: "สัมภาษณ์", key: "interview_1" as PipelineStage, icon: <MessageCircle className="w-3.5 h-3.5" />, iconColor: "text-amber-500", numColor: "text-amber-600", activeBar: "bg-amber-400" },
            { label: "ส่ง Offer", key: "offer" as PipelineStage, icon: <Send className="w-3.5 h-3.5" />, iconColor: "text-sky-500", numColor: "text-sky-600", activeBar: "bg-sky-400" },
            { label: "รับเข้าทำงาน", key: "hired" as PipelineStage, icon: <Award className="w-3.5 h-3.5" />, iconColor: "text-emerald-500", numColor: "text-emerald-600", activeBar: "bg-emerald-500" },
          ].map((s) => {
            const count = s.key === "interview_1" ? (stageStats.interview_1 ?? 0) + (stageStats.interview_2 ?? 0) : stageStats[s.key] ?? 0;
            const isActive = stageFilter === s.key;
            return (
              <button
                key={s.key}
                onClick={() => setStageFilter(stageFilter === s.key ? "all" : s.key)}
                className={`bg-white rounded-xl border text-left transition-all hover:shadow-sm overflow-hidden ${
                  isActive ? "border-[#127EE3]/40 shadow-sm" : "border-gray-100"
                }`}
              >
                {isActive && <div className={`h-0.5 w-full ${s.activeBar}`} />}
                <div className="p-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className={s.iconColor}>{s.icon}</span>
                    <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">{s.label}</span>
                  </div>
                  <p className={`text-[26px] font-black leading-none ${isActive ? s.numColor : "text-gray-700"}`}>
                    {count}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {selected && (
          <ApplicantDetailPanel
            applicant={selected}
            onClose={() => setSelected(null)}
            onStageChange={handleStageChange}
          />
        )}

        <div className="flex gap-5">
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-xl border border-gray-100 px-4 py-3 mb-4 flex items-center gap-3 flex-wrap">
              <div className="relative flex-1 min-w-[180px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="ค้นหาชื่อหรือตำแหน่ง..."
                  className="w-full pl-9 pr-3 py-2 text-[13px] bg-[#F0F2F5] rounded-xl border border-transparent focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all"
                />
              </div>

              <div className="flex items-center gap-1.5 p-1 bg-[#F0F2F5] rounded-xl flex-wrap">
                {STAGE_FILTER_OPTIONS.map((opt) => {
                  const cnt = opt.key === "all"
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
                          ? "bg-white text-[#127EE3] shadow-sm font-semibold"
                          : "text-gray-500 hover:text-[#1A1A2E]"
                      }`}
                    >
                      {opt.label}
                      <span className={`ml-1 text-[10.5px] font-bold ${stageFilter === opt.key ? "text-[#127EE3]" : "text-gray-400"}`}>
                        {cnt}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="appearance-none bg-[#F0F2F5] rounded-xl pl-3 pr-8 py-2 text-[12.5px] font-medium text-gray-600 focus:outline-none border border-transparent focus:border-[#0DC2FF] focus:bg-white transition-all cursor-pointer"
                >
                  <option value="matchScore">Match Score</option>
                  <option value="appliedAt">วันที่สมัคร</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {mixedList.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-gray-100">
                <AlertCircle className="w-10 h-10 text-gray-200 mb-3" />
                <p className="text-[14px] font-semibold text-gray-400">ไม่พบผู้สมัคร</p>
              </div>
            ) : (
              <div className="space-y-3">
                {mixedList.map((item) =>
                  "isTopPick" in item ? (
                    <div key={`tp-${item.id}`}>
                      <TopPickCard candidate={item as TopPickApplicant} />
                    </div>
                  ) : (
                    <ApplicantCard
                      key={item.id}
                      applicant={item as AugmentedApplicant}
                      onSelect={setSelected}
                    />
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
