import React, { useState } from 'react';
import { Section } from './Shared';
import { ArrowLeft } from 'lucide-react';
import WaiveRequestForm from './WaiveRequestForm';

type WaiveType = 'medical' | 'death';

interface WaiveContent {
  title: string;
  label: string;
  body: string;
  list: string[];
}

const waiveData: Record<WaiveType, WaiveContent> = {
  medical: {
    title: "إعفاء بسبب عجز طبي أو مرض مزمن",
    label: "من دراسة التقارير الطبية حتى استلام قرار الإعفاء",
    body: "نساعدك في ترتيب ملف طلب الإعفاء نتيجة عجز طبي أو مرض مزمن، من خلال جمع التقارير الطبية المعتمدة، ومستندات إنهاء الخدمة أو ضعف القدرة على العمل، ثم رفع طلب متكامل للجهة التمويلية وفق الضوابط المعمول بها لديها.",
    list: [
      "مراجعة التقارير الطبية والتأكد من صدورها من جهات معتمدة.",
      "جمع مستندات إنهاء الخدمة أو انخفاض الدخل بشكل واضح.",
      "صياغة خطاب طلب الإعفاء بشكل مهني وإنساني.",
      "متابعة الطلب مع الجهة التمويلية حتى استلام النتيجة."
    ]
  },
  death: {
    title: "إعفاء ورثة المتوفى",
    label: "تنظيم المستندات اللازمة لطلب الإعفاء عن المتوفى",
    body: "نرتب لك كامل ملف الإعفاء عن المتوفى، عبر جمع صك حصر الورثة، وصكوك حصر التركة والمخاطبات المرتبطة بالحسابات والتمويلات القائمة، ثم رفع طلب رسمي لجهات التمويل لطلب الإعفاء عن المتوفى متى كان ذلك منصوصاً عليه في الشروط.",
    list: [
      "مراجعة العقود التمويلية القائمة على المتوفى.",
      "جمع صكوك حصر الورثة وأي قرارات ذات صلة.",
      "صياغة طلب إعفاء موجه للجهات التمويلية والجهات ذات العلاقة.",
      "متابعة الردود وإيضاح الخيارات المتاحة للورثة."
    ]
  }
};

const WaiveServices: React.FC = () => {
  const [activeType, setActiveType] = useState<WaiveType>('medical');
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <Section id="rf-waive">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#3B0E49] to-[#22042C] p-[18px] text-white shadow-[0_20px_45px_rgba(0,0,0,0.28)] mb-6">
          {/* Decorative Circle */}
          <div className="absolute -top-[90px] -left-[40px] w-[250px] h-[250px] rounded-full bg-[radial-gradient(circle_at_15%_0%,rgba(199,169,105,0.78),transparent_65%)] opacity-70 pointer-events-none" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-1.5 bg-black/25 rounded-full px-3 py-1.5 text-[11px] mb-2 backdrop-blur-sm border border-white/10">
              <span className="w-[9px] h-[9px] rounded-full bg-gold shadow-[0_0_0_4px_rgba(199,169,105,0.28)] block" />
              <span>حلول إعفاء إنسانية متوافقة مع الأنظمة</span>
            </div>

            <h1 className="text-[22px] font-extrabold mb-1">خدمات الإعفاء</h1>
            <p className="text-[13px] leading-relaxed opacity-90 mb-3 max-w-[780px]">
              نقدّم دعمًا متكاملاً لطلبات الإعفاء من الالتزامات التمويلية في حالات العجز الطبي أو الوفاة، مع تنظيم ملف الطلب والتواصل مع الجهات التمويلية حتى صدور القرار.
            </p>

            <div className="flex flex-wrap gap-2 text-[11px]">
              <span className="px-2.5 py-1 rounded-full bg-black/25 border border-white/35 backdrop-blur-md">إعفاء تمويلي بسبب عجز طبي</span>
              <span className="px-2.5 py-1 rounded-full bg-black/25 border border-white/35 backdrop-blur-md">إعفاء ورثة المتوفى</span>
            </div>
          </div>
        </div>

        {/* Selector Section */}
        <div className="mb-4">
          <h3 className="text-[15px] font-extrabold text-brand-soft text-right mb-1">أنواع خدمات الإعفاء:</h3>
          <p className="text-[12px] text-muted text-right mb-3">اختر الخدمة لقراءة التفاصيل، ثم قدّم طلبك عبر نموذج خدمات الإعفاء الموحد.</p>
          
          <div className="flex gap-3 overflow-x-auto pb-4 pt-2 -mx-1 px-1 scrollbar-default">
            {/* Medical Card */}
            <div 
              onClick={() => setActiveType('medical')}
              className={`min-w-[230px] max-w-[260px] rounded-[18px] p-3.5 cursor-pointer flex flex-col gap-1.5 transition-all duration-300 border
                ${activeType === 'medical' 
                  ? 'bg-white border-gold shadow-[0_18px_40px_rgba(199,169,105,0.32)] -translate-y-1' 
                  : 'bg-gradient-to-br from-[#FFFDF7] to-[#FBF6EB] border-gold/75 shadow-[0_12px_30px_rgba(199,169,105,0.18)] hover:bg-white'
                }`}
            >
              <div className="text-[22px]">🩺</div>
              <div className="text-[14px] font-extrabold text-brand">إعفاء بسبب عجز طبي أو مرض مزمن</div>
              <div className="text-[12px] text-muted leading-tight">تنظيم ملفك الطبي والوظيفي ورفعه للجهات التمويلية.</div>
              <div className="flex flex-wrap gap-1.5 mt-1">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-gold/55 text-brand-soft">تقارير طبية</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-gold/55 text-brand-soft">إنهاء خدمة</span>
              </div>
            </div>

            {/* Death Card */}
            <div 
              onClick={() => setActiveType('death')}
              className={`min-w-[230px] max-w-[260px] rounded-[18px] p-3.5 cursor-pointer flex flex-col gap-1.5 transition-all duration-300 border
                ${activeType === 'death' 
                  ? 'bg-white border-gold shadow-[0_18px_40px_rgba(199,169,105,0.32)] -translate-y-1' 
                  : 'bg-gradient-to-br from-[#FFFDF7] to-[#FBF6EB] border-gold/75 shadow-[0_12px_30px_rgba(199,169,105,0.18)] hover:bg-white'
                }`}
            >
              <div className="text-[22px]">🕊️</div>
              <div className="text-[14px] font-extrabold text-brand">إعفاء ورثة المتوفى</div>
              <div className="text-[12px] text-muted leading-tight">مخاطبة الجهات التمويلية لإنهاء التزامات المتوفى حسب الأنظمة.</div>
              <div className="flex flex-wrap gap-1.5 mt-1">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-gold/55 text-brand-soft">حصر ورثة</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-gold/55 text-brand-soft">صكوك حصر الإرث</span>
              </div>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className="bg-white rounded-[22px] border border-gold/70 shadow-[0_18px_45px_rgba(0,0,0,0.08)] p-4 animate-in fade-in duration-300">
          <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
            <h2 className="text-[18px] font-extrabold text-brand">{waiveData[activeType].title}</h2>
            <span className="text-[11px] px-2.5 py-1 rounded-full bg-[#FFF8EA] border border-gold/65 text-brand-soft">
              {waiveData[activeType].label}
            </span>
          </div>
          
          <p className="text-[13px] leading-7 text-brand mb-3">
            {waiveData[activeType].body}
          </p>

          <ul className="list-disc list-inside space-y-1 text-[12px] text-brand pr-2 mb-4 marker:text-gold">
            {waiveData[activeType].list.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 mt-4">
            <div className="flex-1 min-w-[140px]">
              <button 
                onClick={() => setShowForm(true)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient text-brand font-bold text-[13px] py-2.5 px-4 shadow-md hover:scale-[1.02] active:scale-95 transition-transform"
              >
                <span>تقدّم بطلب إعفاء</span>
                <ArrowLeft size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Target Audience */}
        <div className="mt-5 p-4 rounded-[20px] bg-white/90 border border-gold/55 shadow-sm">
          <h4 className="text-[13px] font-extrabold text-brand-soft mb-1.5">لمن صُممت خدمات الإعفاء؟</h4>
          <p className="text-[12px] text-muted leading-relaxed mb-2">
            لكل عميل متعثر ماليًا بسبب عجز طبي موثق، أو لكل أسرة ترغب في إنهاء التزامات تمويلية عن قريب متوفى وفقاً للأنظمة والسياسات المعمول بها لدى البنوك وشركات التمويل.
          </p>
          <div className="flex flex-wrap gap-1.5">
            <span className="px-2.5 py-1 rounded-full bg-[#F5F0FF] border border-brand/10 text-[11px] text-brand-soft">عملاء منتهي خدمتهم لعجز طبي</span>
            <span className="px-2.5 py-1 rounded-full bg-[#F5F0FF] border border-brand/10 text-[11px] text-brand-soft">ورثة المتوفى</span>
            <span className="px-2.5 py-1 rounded-full bg-[#F5F0FF] border border-brand/10 text-[11px] text-brand-soft">عملاء لديهم تقارير طبية تثبت عدم القدرة على العمل</span>
          </div>
        </div>

        <div className="mt-6 pt-3 border-t border-gold/40 text-[11px] text-muted text-center leading-relaxed">
          * لا تضمن ريفانس نتيجة الإعفاء، لكنها تضمن تنظيم الطلب ومتابعته وفق أفضل الممارسات النظامية والإنسانية، وبحسب ما تقرره الجهات التمويلية المختصة.
        </div>
      </Section>

      {/* Render Form Overlay */}
      {showForm && <WaiveRequestForm onClose={() => setShowForm(false)} />}
    </>
  );
};

export default WaiveServices;