import React from 'react';
import { Lock } from 'lucide-react';

const paymentMethods = [
  { name: "مدفوع", logo: "https://cdn.salla.sa/app-icons/madfu.png" },
  { name: "إمكان", logo: "https://cdn.salla.sa/app-icons/emkan.png" },
  { name: "MisPay", logo: "https://cdn.salla.sa/app-icons/mispay.png" },
  { name: "تمارا", logo: "https://cdn.salla.sa/app-icons/tamara.png" },
  { name: "تابي", logo: "https://cdn.salla.sa/app-icons/tabby.png" },
  { name: "Apple Pay", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg" },
  { name: "STC Pay", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Stc_pay_logo.svg" },
  { name: "Visa", logo: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" },
  { name: "Mastercard", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" },
  { name: "Mada", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mada_Logo.svg/320px-Mada_Logo.svg.png" },
];

const Footer: React.FC = () => {
  return (
    <footer className="w-full mt-auto pt-12 pb-8 bg-[#F9F8FC] dark:bg-[#0f0216] border-t border-gold/20">
      <div className="max-w-[520px] mx-auto px-6">
        
        {/* 1. Logo */}
        <div className="flex justify-center mb-5">
          <img src="https://j.top4top.io/p_36106srws0.png" alt="Rifans Logo" className="h-[60px] object-contain drop-shadow-sm" />
        </div>

        {/* 2. Detailed Description */}
        <div className="text-center mb-8">
            <h2 className="text-[14px] font-extrabold text-brand dark:text-gold mb-3">
                ريفانس المالية | شركة حلول وإستشارات مالية
            </h2>
            <p className="text-[12px] leading-7 text-muted dark:text-gray-400 text-justify dir-rtl border-b border-gold/10 pb-6">
              مرخصة من البنك المركزي السعودي وخاضعة لإشراف ورقابة هيئة السوق المالية ، لضمان جودة الخدمة واستدامة الموثوقية. 
              تهتم بدراسة ومعالجة طلبات الأفراد في القطاع المصرفي ، وتقدم الحلول التمويلية ، والإستشارات المالية. 
              تلتزم بأعلى معايير الشفافية والسرعة ، وتسعى لتخفيف الأعباء المالية عن العملاء عبر منظومة رقمية متكاملة تُقدِّم الخدمة بخطوات واضحة وسهلة.
            </p>
        </div>

        {/* 3. Social Media */}
        <div className="flex justify-center items-center gap-4 mb-10">
            <SocialLink href="https://wa.me/966125911227" icon="https://d.top4top.io/p_3610plh810.png" label="WhatsApp" />
            <SocialLink href="https://x.com/rifaniis" icon="https://l.top4top.io/p_3606y8uyv7.png" label="X" />
            <SocialLink href="https://www.snapchat.com/add/rifaniis" icon="https://f.top4top.io/p_3606vb8in1.png" label="Snapchat" />
            <SocialLink href="https://www.instagram.com/rifaniis" icon="https://j.top4top.io/p_3606dy9q00.png" label="Instagram" />
            <SocialLink href="mailto:rifanis@hotmail.com" icon="https://i.top4top.io/p_36065rqnc4.png" label="Email" />
        </div>

        {/* 4. Two Columns: Important Links (Right) & About (Left) */}
        <div className="grid grid-cols-2 gap-6 mb-10">
            
            {/* Right Column: Important Links */}
            <div className="text-right">
                <h3 className="text-[14px] font-extrabold text-brand dark:text-white mb-4 border-r-2 border-gold pr-2">روابط مهمة</h3>
                <ul className="space-y-3 pr-2">
                    <li><FooterLink href="#rf-products">خدماتنا</FooterLink></li>
                    <li><FooterLink href="https://rifanss.com/الشروط-والاحكام">الشروط والأحكام</FooterLink></li>
                    <li><FooterLink href="https://rifanss.com/سياسة-الخصوصية">سياسة الخصوصية</FooterLink></li>
                    <li><FooterLink href="mailto:complaints@rifanss.com">الشكاوي والاقتراحات</FooterLink></li>
                    <li><FooterLink href="https://wa.me/966125911227">اتصل بنا</FooterLink></li>
                </ul>
            </div>

            {/* Left Column: About Rifans (Left Aligned) */}
            <div className="text-left" dir="ltr">
                <h3 className="text-[14px] font-extrabold text-brand dark:text-white mb-4 border-l-2 border-gold pl-2">عن ريفانس</h3>
                <ul className="space-y-3 pl-2">
                    <li><FooterLink href="#about">من نحن</FooterLink></li>
                    <li><FooterLink href="#about">هدفنا</FooterLink></li>
                    <li><FooterLink href="#about">رؤيتنا</FooterLink></li>
                    <li><FooterLink href="#about">رسالتنا</FooterLink></li>
                    <li><FooterLink href="#about">مهمتنا</FooterLink></li>
                </ul>
            </div>
        </div>

        {/* 5. Licensing Info & SAMA Logo - FORCE WHITE BACKGROUND IN DARK MODE */}
        <div className="text-center mb-8 bg-white rounded-[20px] p-6 border border-gold/30 shadow-sm">
             <h3 className="text-[16px] font-extrabold text-brand mb-2">ريفانس المالية</h3>
             <p className="text-[12px] text-muted mb-1">مرخصة من قبل البنك المركزي السعودي</p>
             <p className="text-[12px] text-muted mb-4">خاضعة لإشراف ورقابة هيئة السوق المالية</p>
             
             <div className="flex justify-center pt-2">
                <img src="https://upload.wikimedia.org/wikipedia/commons/1/16/Logo_Saudi_Arabian_Monetary_Authority.svg" alt="SAMA" className="h-[55px] opacity-90 hover:opacity-100 transition-opacity" />
             </div>
        </div>

        {/* 6. Payment Methods & Security Badge */}
        <div className="flex flex-col items-center gap-3 mb-8">
            <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full border border-emerald-100 dark:border-emerald-800 mb-2">
                <Lock size={10} />
                <span className="text-[10px] font-bold">عمليات دفع آمنة ومشفرة SSL</span>
            </div>
            
            <h4 className="text-[12px] font-bold text-muted mb-2">وسائل الدفع المتاحة</h4>
            
            {/* Fixed, small, wrapped logos */}
            <div className="flex justify-center items-center gap-2 flex-wrap w-full px-2">
                {paymentMethods.map((pm, idx) => (
                    <div key={idx} className="group bg-white dark:bg-white/90 p-1 rounded-[6px] border border-gray-200 dark:border-gray-600 shadow-sm w-[42px] h-[28px] flex items-center justify-center hover:shadow-md hover:scale-105 transition-all duration-300 cursor-default">
                        <img src={pm.logo} alt={pm.name} className="max-w-full max-h-full object-contain filter grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300" loading="lazy" />
                    </div>
                ))}
            </div>
        </div>

        {/* 7. Copyright */}
        <div className="text-center pt-5 border-t border-gold/10">
            <p className="text-[11px] text-brand/60 dark:text-gray-500 font-medium">جميع الحقوق محفوظة | لدى ريفانس المالية 2025 ©</p>
        </div>

      </div>
    </footer>
  );
};

const SocialLink: React.FC<{ href: string; icon: string; label: string }> = ({ href, icon, label }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    aria-label={label}
    className="w-[38px] h-[38px] rounded-full bg-white dark:bg-white/10 border border-gold/30 flex items-center justify-center shadow-sm hover:scale-110 hover:shadow-md hover:border-gold transition-all duration-300 group"
  >
    <img src={icon} alt={label} className="w-[20px] h-[20px] object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
  </a>
);

const FooterLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
    <a 
        href={href} 
        className="text-[12px] font-medium text-muted dark:text-gray-400 hover:text-gold dark:hover:text-gold transition-colors block hover:translate-x-1 duration-200"
    >
        {children}
    </a>
);

export default Footer;