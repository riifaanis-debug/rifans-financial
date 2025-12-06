import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Calculator from './components/Calculator';
import AiAssistant from './components/AiAssistant';
import Performance from './components/Performance';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import WaiveServices from './components/WaiveServices';
import Products from './components/Products';
import Partners from './components/Partners';
import { Section, SectionHeader, Card, Button, StripContainer } from './components/Shared';
import { Check, Scale, MessageCircle, Lock, Monitor, FileText, Bell } from 'lucide-react';

// Sub-components for long text sections to keep App.tsx cleaner

const IntroSection = () => (
  <Section id="intro">
    <Card className="!py-4">
      <p className="text-right m-0 text-muted dark:text-gray-300 leading-7 transition-colors">
        ريفانس المالية منصة إلكترونية رائدة تقدّم خدمات مالية رقمية واستشارية تهدف إلى تمكين الأفراد من تحقيق الاستقرار المالي والرفاهية المستدامة، بخبرة مصرفية وقانونية متخصصة.
      </p>
    </Card>
  </Section>
);

const StorySection = () => (
  <Section id="story">
    <Card className="bg-story-gradient dark:bg-none dark:bg-[#1a0520] border-gold/90 shadow-xl">
      <h2 className="text-[18px] font-extrabold text-brand dark:text-gold mb-2 text-right transition-colors">قصتنا</h2>
      <div className="space-y-3 text-[12px] leading-7 text-muted dark:text-gray-300 text-right transition-colors">
        <p>في ريفانس المالية بدأت حكايتنا من شغف حقيقي لصناعة فرق في حياة الناس؛ درسنا كيف يواجه الكثير من الأفراد تحديات مالية معقدة قد تعيق مسيرتهم، وكيف يمكن لحلول بسيطة ومدروسة أن تعيد لهم الأمل والاستقرار.</p>
        <p>من هنا وُلدت ريفانس، رؤية طموحة لتكون الجسر بين احتياجات الأفراد المالية والحلول العملية التي تراعي الأنظمة وتخدم الإنسان أولاً.</p>
        <p>تم تأسيس ريفانس لتقديم منظومة متكاملة من الخدمات المالية والاستشارية، تعتمد على فهم عميق لضوابط التمويل والتشريعات المعتمدة، وتُنفَّذ من خلال فريق متخصص يجمع بين الخبرة المصرفية والمعرفة القانونية والكفاءة التقنية.</p>
      </div>
    </Card>
  </Section>
);

const WhySection = () => (
  <Section id="why-rv">
    <Card>
      <SectionHeader 
        eyebrow="لماذا ريفانس؟" 
        title="منصة متخصصة تفهم التزاماتك" 
        subtitle="نعمل بمنهجية تجمع بين الخبرة المصرفية والقانونية والتقنية، لنقدّم لك حلولاً عملية وآمنة بعيداً عن الاجتهادات العشوائية."
      />
      <div className="grid grid-cols-1 gap-2.5">
        {[
          { icon: <Check size={14} />, title: "خبرة مصرفية وقانونية معتمدة", text: "فريق عمل يمتلك سنوات من الخبرة في البنوك والجهات التمويلية." },
          { icon: <Scale size={14} />, title: "التزام كامل بالأنظمة والتعليمات", text: "جميع الحلول مبنية على أنظمة البنك المركزي السعودي وهيئة السوق المالية." },
          { icon: <MessageCircle size={14} />, title: "متابعة شخصية لكل حالة", text: "كل عميل له ملف مستقل، وخطة معالجة خاصة تناسب دخله." },
          { icon: <Lock size={14} />, title: "سرية وخصوصية عالية", text: "بياناتك الائتمانية والمالية محفوظة لدينا وفق أعلى معايير السرية." }
        ].map((item, i) => (
          <div key={i} className="flex items-start gap-2.5">
            <div className="w-[26px] h-[26px] rounded-full bg-gradient-to-br from-white to-[#F6F0E4] border border-gold/70 flex items-center justify-center text-gold shrink-0">
              {item.icon}
            </div>
            <div>
              <div className="text-[13px] font-extrabold text-brand dark:text-gray-100 mb-0.5 transition-colors">{item.title}</div>
              <div className="text-[12px] text-muted dark:text-gray-400 transition-colors">{item.text}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  </Section>
);

const HowItWorksSection = () => (
  <Section id="how-it-works">
    <SectionHeader 
      eyebrow="رحلة العميل في ريفانس" 
      title="كيف نعمل على معالجة التزاماتك؟" 
      subtitle="4 خطوات مدروسة تضمن لك أفضل النتائج، صممت لراحتك."
    />
    <StripContainer>
      {[
        { 
          title: "استقبال الطلب وتحليل الالتزامات", 
          text: "نراجع بياناتك الائتمانية، العقود القائمة، الدخل، والالتزامات الشهرية بدقة لتحديد نقطة البداية.",
          image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600",
          step: "01"
        },
        { 
          title: "تحديد فرص الحلول النظامية", 
          text: "ندرس خيارات الإعفاء، الجدولة، إعادة الهيكلة، أو التسويات المتاحة وفق أنظمة البنك المركزي.",
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
          step: "02"
        },
        { 
          title: "التواصل مع الجهات التمويلية", 
          text: "نمثّلك أمام البنوك وشركات التمويل مع إعداد المخاطبات الرسمية والاعتراضات اللازمة.",
          image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600",
          step: "03"
        },
        { 
          title: "اعتماد الحل ومتابعة التنفيذ", 
          text: "نتابع حتى يتم تنفيذ القرار على حساباتك وتحديث سجلك الائتماني في سمة.",
          image: "https://images.unsplash.com/photo-1554224154-260327c00c19?auto=format&fit=crop&q=80&w=600",
          step: "04"
        },
      ].map((step, i) => (
        <div key={i} className="min-w-[280px] h-[360px] snap-center rounded-[24px] overflow-hidden relative group shadow-lg">
          {/* Background Image */}
          <img 
            src={step.image} 
            alt={step.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/70 to-transparent opacity-90 transition-opacity duration-300"></div>
          
          {/* Content */}
          <div className="absolute inset-0 p-5 flex flex-col justify-end text-white">
            <div className="absolute top-4 left-4 w-12 h-12 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-md bg-white/10">
              <span className="text-[18px] font-black text-gold">{step.step}</span>
            </div>

            <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="text-[18px] font-extrabold mb-2 leading-tight text-gold">
                {step.title}
              </h3>
              <p className="text-[13px] text-gray-200 leading-6 opacity-90">
                {step.text}
              </p>
            </div>
            
            {/* Progress indicator */}
            <div className="w-12 h-1 bg-white/20 rounded-full mt-4 overflow-hidden">
               <div className="h-full bg-gold w-0 group-hover:w-full transition-all duration-700 ease-out"></div>
            </div>
          </div>
        </div>
      ))}
    </StripContainer>
  </Section>
);

const AudienceSection = () => (
  <Section id="audience">
    <Card>
      <SectionHeader 
        eyebrow="لمن صُمّمت ريفانس؟" 
        title="نخدم شريحة واسعة من العملاء" 
        subtitle="سواءً كنت موظفاً، متقاعداً، صاحب منشأة صغيرة، أو مستثمراً، تم تصميم خدمات ريفانس لتلائم وضعك المالي والائتماني."
      />
      <StripContainer>
        {[
          { tag: "موظفون على رأس العمل", title: "التزامات متعددة ورواتب محدودة", text: "إذا كنت تحمل أكثر من تمويل، وبطاقة ائتمانية، وفواتير شهرية متراكمة." },
          { tag: "متقاعدون", title: "دخل ثابت ومسؤوليات قائمة", text: "نعيد جدولة التزاماتك بما يتناسب مع راتب التقاعد." },
          { tag: "أصحاب المنشآت", title: "منشآت صغيرة ومتوسطة", text: "نعالج قضايا الغرامات الزكوية والضريبية والالتزامات التمويلية." },
        ].map((item, i) => (
          <div key={i} className="min-w-[210px] bg-white dark:bg-[#12031a] rounded-[18px] border border-gold/70 dark:border-white/10 p-3 shadow-sm snap-center transition-colors">
            <div className="text-[11px] text-gold mb-1">{item.tag}</div>
            <div className="text-[13px] font-extrabold text-brand dark:text-gray-100 mb-1 transition-colors">{item.title}</div>
            <div className="text-[12px] text-muted dark:text-gray-400 transition-colors">{item.text}</div>
          </div>
        ))}
      </StripContainer>
    </Card>
  </Section>
);

const CTASection = () => (
  <Section id="cta-block">
    <Card className="bg-gradient-to-br from-[#FFFDF5] to-[#F6ECD4] dark:from-[#1a0b25] dark:to-[#0f0216] border-gold/90 shadow-xl">
      <div className="flex flex-col gap-2.5">
        <div>
          <div className="text-[14px] font-extrabold text-brand dark:text-gold transition-colors">جاهز تبدأ أول خطوة لحل التزاماتك؟</div>
          <div className="text-[12px] text-muted dark:text-gray-300 mt-1 transition-colors">أرسل طلبك إلكترونياً، أو تواصل معنا عبر الواتساب لنساعدك في اختيار الخدمة الأنسب.</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href="https://wa.me/966125911227" target="_blank" rel="noopener noreferrer">
            <Button>تواصل عبر واتساب الآن</Button>
          </a>
          <a href="https://rifanss.com" target="_blank" rel="noopener noreferrer">
            <Button variant="ghost">تصفّح جميع الخدمات</Button>
          </a>
        </div>
      </div>
    </Card>
  </Section>
);

const PlatformSection = () => (
  <Section id="platform">
    <Card>
      <SectionHeader 
        eyebrow="منصة رقمية" 
        title="كل شيء يتم إلكترونياً وبشكل منظم" 
        subtitle="ريفانس المالية تعتمد على نماذج رقمية وتقارير موحدة، مع أرشفة آمنة لكل المستندات."
      />
      <div className="grid grid-cols-1 gap-2">
        {[
          { icon: <FileText size={16} />, title: "نماذج إلكترونية ذكية", text: "تعبئة بياناتك مرة واحدة فقط، ويتم استخدامها في جميع الطلبات." },
          { icon: <Monitor size={16} />, title: "أرشفة ومتابعة", text: "حفظ المكاتبات والقرارات في ملف رقمي خاص بك." },
          { icon: <Bell size={16} />, title: "تحديثات مستمرة", text: "إشعارك بأي ردود أو مستجدات من الجهات التمويلية." },
        ].map((item, i) => (
          <div key={i} className="rounded-[14px] bg-white dark:bg-[#12031a] border border-gold/50 dark:border-white/10 p-2.5 flex items-start gap-2 transition-colors">
            <div className="text-gold pt-0.5">{item.icon}</div>
            <div>
              <div className="text-[13px] font-extrabold text-brand dark:text-gray-100 mb-0.5 transition-colors">{item.title}</div>
              <div className="text-[12px] text-muted dark:text-gray-400 transition-colors">{item.text}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  </Section>
);

const TimelineSection = () => (
  <Section id="timeline">
    <Card>
      <SectionHeader eyebrow="مراحل الخدمة" title="من أول تواصل حتى إقفال الملف" />
      <div className="relative flex flex-col gap-2 pr-2">
        {/* Vertical Line */}
        <div className="absolute top-1 right-[11px] w-[2px] h-full bg-gold/50" />
        
        {[
          { title: "١- تواصل وتسجيل الطلب", text: "تبدأ رحلتك معنا من نموذج إلكتروني أو رسالة واتساب." },
          { title: "٢- دراسة الملف وإبرام اتفاق الخدمة", text: "يتم تحليل وضعك المالي والائتماني، ثم مشاركة تفاصيل الخدمة." },
          { title: "٣- تنفيذ الإجراءات النظامية", text: "إعداد ورفع الطلبات والمخاطبات والاعتراضات." },
          { title: "٤- إقفال الملف وتوثيق النتيجة", text: "توثيق القرارات الصادرة وإقفال الملف بعد التأكد من التنفيذ." },
        ].map((item, i) => (
          <div key={i} className="relative pr-6">
            <div className="w-[10px] h-[10px] rounded-full bg-gold absolute right-[7px] top-[5px] shadow-[0_0_0_4px_rgba(199,169,105,0.25)] z-10" />
            <div className="text-[13px] font-extrabold text-brand dark:text-gray-100 mb-0.5 transition-colors">{item.title}</div>
            <div className="text-[12px] text-muted dark:text-gray-400 transition-colors">{item.text}</div>
          </div>
        ))}
      </div>
    </Card>
  </Section>
);

const App: React.FC = () => {
  return (
    <main className="w-full max-w-full overflow-x-hidden mx-auto min-h-screen pb-[60px] bg-page dark:bg-[#06010a] transition-colors duration-300">
      <Header />
      <Hero />
      <div className="relative -mt-10 z-10">
        <IntroSection />
        <About />
        <StorySection />
        <WhySection />
        <Performance />
        <HowItWorksSection />
        <Services />
        <Products /> 
        <Calculator />
        <AiAssistant />
        <AudienceSection />
        <WaiveServices />
        <FAQ />
        <CTASection />
        <PlatformSection />
        <TimelineSection />
        <Partners />
        <Footer />
      </div>
    </main>
  );
};

export default App;