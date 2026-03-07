// "use client";
// import React from "react";
// import Link from "next/link";
// import { useLanguage } from "./LanguageContext";
// import translations from "../translations";

// export default function Footer() {
//   const { language } = useLanguage();
//   const t = translations[language].footer;
//   const isRtl = language === "ar";

//   return (
//     <footer id="contact" className="bg-white font-cairo" dir={isRtl ? "rtl" : "ltr"}>
      
//       {/* 🚀 السكشن الأخضر (الـ CTA من الصورة) */}
//       <div className="bg-[#10b981] py-16 md:py-20 px-6 text-center text-white">
//         <div className="max-w-4xl mx-auto space-y-6">
//           <h2 className="text-2xl md:text-4xl font-black leading-tight">
//             {isRtl ? "انتقل باستدامتك إلى المستوى التالي" : "Take your sustainability to the next level"}
//           </h2>
//           <p className="text-white/90 text-sm md:text-base font-medium max-w-2xl mx-auto">
//             {isRtl ? "ابدأ اليوم رحلتك نحو Net Zero مع Carbon Emission" : "Start your journey to Net Zero today with Carbon Emission"}
//           </p>
//           <div className="pt-4">
//             <button className="bg-white text-[#10b981] px-8 py-3 rounded-full font-black shadow-lg hover:bg-gray-50 transition-all active:scale-95">
//               {isRtl ? "ابدأ التقييم المجاني" : "Start Free Assessment"}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* 📦 الفوتر الرئيسي (من الصور) */}
//       <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-start">
          
//           {/* العمود 1: اللوجو */}
//           <div className="col-span-2 md:col-span-1 space-y-4">
//             <div className="flex items-center gap-2">
//               <div className="w-8 h-8 bg-[#10b981] rounded-lg flex items-center justify-center text-white shrink-0">
//                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a2.5 2.5 0 002.5-2.5V11a2 2 0 012-2h1.065" />
//                 </svg>
//               </div>
//               <span className="text-xl font-black text-[#10b981]">Carbon Emission</span>
//             </div>
//             <p className="text-gray-400 text-xs leading-relaxed max-w-[200px] font-medium">
//               {isRtl ? "إدارة الاستدامة وانبعاثات الكربون المدعومة بالذكاء الاصطناعي." : "AI-powered sustainability and carbon emissions management."}
//             </p>
//           </div>

//           {/* العمود 2: Product */}
//           <div className="space-y-4">
//             <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Product</h4>
//             <ul className="flex flex-col gap-3 text-gray-500 text-xs md:text-sm font-bold">
//               <li className="hover:text-[#10b981] cursor-pointer transition-colors">Features</li>
//               <li className="hover:text-[#10b981] cursor-pointer transition-colors">Pricing</li>
//               <li className="hover:text-[#10b981] cursor-pointer transition-colors">AI Insights</li>
//               <li className="hover:text-[#10b981] cursor-pointer transition-colors">ESG Reporting</li>
//             </ul>
//           </div>

//           {/* العمود 3: Company */}
//           <div className="space-y-4">
//             <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Company</h4>
//             <ul className="flex flex-col gap-3 text-gray-500 text-xs md:text-sm font-bold">
//               <li className="hover:text-[#10b981] cursor-pointer transition-colors">About Us</li>
//               <li className="hover:text-[#10b981] cursor-pointer transition-colors">Careers</li>
//               <li className="hover:text-[#10b981] cursor-pointer transition-colors">Blog</li>
//               <li className="hover:text-[#10b981] cursor-pointer transition-colors">Contact</li>
//             </ul>
//           </div>

//           {/* العمود 4: Legal */}
//           <div className="space-y-4">
//             <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Legal</h4>
//             <ul className="flex flex-col gap-3 text-gray-500 text-xs md:text-sm font-bold">
//               <li><Link href="/privacy" className="hover:text-[#10b981]">Privacy Policy</Link></li>
//               <li><Link href="/terms" className="hover:text-[#10b981]">Terms of Service</Link></li>
//               <li><Link href="/cookies" className="hover:text-[#10b981]">Cookie Policy</Link></li>
//             </ul>
//           </div>
//         </div>

//         {/* 💡 الجزء السفلي: Made with Visily (من الصور) */}
//         <div className="mt-20 flex flex-col items-start gap-4 grayscale opacity-40">
//            <span className="text-4xl font-black text-gray-900 tracking-tighter flex items-center gap-2">
//              Made with <span className="bg-[#5a42f5] text-white p-2 rounded-xl scale-75">V</span> Visily
//            </span>
//         </div>
//       </div>
//     </footer>
//   );
// }

"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import translations from "../translations";

export default function Footer() {
  const { language } = useLanguage();

  const t = translations[language].footer;
  const nav = translations[language].nav;
  const isRtl = language === "ar";

 const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    const offset = 80; 
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    
    window.scrollTo({
      top: elementPosition - offset,
      behavior: "smooth", 
    });
  } else {
    console.log("السكشن ده مش موجود يا هندسة: ", id);
  }
};

  return (
    <footer id="contact" className="bg-white font-cairo" dir={isRtl ? "rtl" : "ltr"}>
      
      
      <div className="bg-[#10b981] py-16 md:py-20 px-6 text-center text-white">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl md:text-4xl font-black leading-tight">
            {t.ctaTitle || (isRtl ? "انتقل باستدامتك إلى المستوى التالي" : "Take your sustainability to the next level")}
          </h2>
          <p className="text-white/90 text-sm md:text-base font-medium max-w-2xl mx-auto">
            {t.ctaSubtitle || (isRtl ? "ابدأ اليوم رحلتك نحو Net Zero مع Carbon Emission" : "Start your journey to Net Zero today")}
          </p>
          <div className="pt-4">
            <Link href="/register">
              <button className="bg-white text-[#10b981] px-8 py-3 rounded-full font-black shadow-lg hover:bg-gray-50 transition-all active:scale-95">
                {t.ctaButton || (isRtl ? "ابدأ الآن" : "Get Started")}
              </button>
            </Link>
          </div>
        </div>
      </div>

    
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-start">
          
        <div className="col-span-2 md:col-span-1 space-y-4 text-center md:text-start">
  <div className="flex items-center justify-center md:justify-start gap-2">
    
    <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-gray-100 shadow-sm shrink-0">
      <Image 
        src="/Logo.jpg"
        alt="Logo" 
        fill 
        className="object-cover"
      />
    </div>
    <span className="text-xl font-black text-[#10b981]">
      {translations[language].siteName}
    </span>
  </div>
  <p className="text-gray-400 text-xs leading-relaxed max-w-[200px] font-medium mx-auto md:mx-0">
    {t.description}
  </p>
</div>

          {/* العمود 2: المنتج (Product) */}
         <div className="space-y-4 text-center md:text-start">
  <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">
    {t.productTitle}
  </h4>
  <ul className="flex flex-col gap-3 text-gray-500 text-xs md:text-sm font-bold">

    <li>
      <Link 
        href="/#Features" 
        className="hover:text-[#10b981] cursor-pointer transition-colors block"
      >
        {nav.features}
      </Link>
    </li>

    <li 
      onClick={() => scrollToSection('pricing')} 
      className="hover:text-[#10b981] cursor-pointer transition-colors"
    >
      {nav.pricing}
    </li>

  </ul>
</div>
          {/* (Company) */}
         <div className="space-y-4 text-center md:text-start">
  <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">
    {t.companyTitle}
  </h4>
  <ul className="flex flex-col gap-3 text-gray-500 text-xs md:text-sm font-bold">
    

    <li 
      onClick={() => scrollToSection('howItWorks')} 
      className="hover:text-[#10b981] cursor-pointer transition-colors"
    >
      {nav.howItWorks}
    </li>

  
    <li>
      <a 
        href="mailto:support@carbon-vision.com" 
        className="hover:text-[#10b981] cursor-pointer transition-colors block"
      >
        {nav.contact}
      </a>
    </li>

  </ul>
         </div>

          {/*Legal) */}
          <div className="space-y-4 text-center md:text-start">
            <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">{t.legalTitle}</h4>
            <ul className="flex flex-col gap-3 text-gray-500 text-xs md:text-sm font-bold">
              <li><Link href="/privacy" className="hover:text-[#10b981]">{t.privacy}</Link></li>
              <li><Link href="/terms" className="hover:text-[#10b981]">{t.terms}</Link></li>
            </ul>
          </div>
        </div>

      
      </div>
    </footer>
  );
}