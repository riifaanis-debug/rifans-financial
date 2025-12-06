import React from 'react';
import { Section, SectionHeader, StripContainer } from './Shared';

const partners = [
  { name: "رؤية 2030", logo: "https://upload.wikimedia.org/wikipedia/ar/thumb/b/bb/Saudi_Vision_2030_logo.svg/320px-Saudi_Vision_2030_logo.svg.png", scale: 1.1 },
  { name: "البنك المركزي السعودي", logo: "https://upload.wikimedia.org/wikipedia/commons/1/16/Logo_Saudi_Arabian_Monetary_Authority.svg", scale: 0.9 },
  { name: "مصرف الراجحي", logo: "https://upload.wikimedia.org/wikipedia/commons/6/62/Al_Rajhi_Bank_Logo.svg", scale: 1.0 },
  { name: "البنك الأهلي السعودي", logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Saudi_National_Bank_Logo.svg", scale: 1.0 },
  { name: "وزارة التجارة", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Ministry_of_Commerce_and_Investment_%28Saudi_Arabia%29_Logo.svg/320px-Ministry_of_Commerce_and_Investment_%28Saudi_Arabia%29_Logo.svg.png", scale: 0.8 },
  { name: "مدى", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mada_Logo.svg/320px-Mada_Logo.svg.png", scale: 1.2 },
  { name: "بنك الرياض", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Riyad_Bank_Logo.svg/320px-Riyad_Bank_Logo.svg.png", scale: 1.0 },
];

const Partners: React.FC = () => {
  return (
    <Section id="partners" className="mt-8 mb-4">
      <SectionHeader 
        eyebrow="منظومة متكاملة"
        title="شركاء النجاح" 
        subtitle={
          <>
            نفخر بالتعاون والتكامل مع كبرى الجهات المالية والحكومية
            <br />
            لتقديم خدمات موثوقة وآمنة.
          </>
        }
        align="center"
      />
      
      <div className="relative">
          <StripContainer className="gap-8 py-6 items-center">
          {partners.map((partner, idx) => (
              <div 
              key={idx} 
              className="min-w-[100px] h-[60px] flex items-center justify-center snap-center transition-all duration-300 group"
              >
                  <img 
                      src={partner.logo} 
                      alt={partner.name} 
                      className="w-full h-full object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 hover:scale-110"
                      style={{ transform: `scale(${partner.scale})` }}
                      loading="lazy"
                  />
              </div>
          ))}
          </StripContainer>
          
          {/* Gradient Fade Effects matching the page background for seamless scrolling */}
          <div className="absolute top-0 right-0 bottom-0 w-16 bg-gradient-to-l from-[#F5F4FA] dark:from-[#06010a] to-transparent pointer-events-none"></div>
          <div className="absolute top-0 left-0 bottom-0 w-16 bg-gradient-to-r from-[#F5F4FA] dark:from-[#06010a] to-transparent pointer-events-none"></div>
      </div>
    </Section>
  );
};

export default Partners;