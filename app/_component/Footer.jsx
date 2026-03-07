"use client";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";
import translations from "../translations";
import Image from "next/image";  

export default function Footer() {
  const { language } = useLanguage();
  const t = translations[language].footer;
  const common = translations[language].nav;
  const isRtl = language === "ar";

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer id="Contact" className="w-full font-cairo border-t border-gray-100 bg-white" dir={isRtl ? "rtl" : "ltr"}>
      
      
      <div className="bg-[#10b981] py-16 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" /> 
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white text-3xl md:text-5xl font-black mb-6 leading-tight"
          >
            {t.ctaTitle}
          </motion.h2>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('contact')}
            className="bg-white text-[#10b981] px-10 py-4 rounded-2xl font-black text-xl shadow-2xl hover:bg-gray-50 transition-colors"
          >
            {t.ctaButton}
          </motion.button>
        </div>
      </div>

      {/* 2. Links Section */}
      <div className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16">
          
          {/* Logo & Description */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-gray-100 shadow-sm">
                <Image 
                  src="/Logo.jpg" 
                  alt="Logo" 
                  fill 
                  className="object-cover"
                />
              </div>
              <span className="text-2xl font-black text-[#10b981] tracking-tight">{t.siteName}</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs font-medium">
              {t.description}
            </p>
          </div>

         
    
          <div className="flex flex-col gap-6">
            <h4 className="font-bold text-gray-900 text-lg uppercase tracking-wider">
              {t.productTitle}
            </h4>
            <ul className="text-gray-500 space-y-4 text-base font-medium">
              
              {/* Features */}
              <li 
                onClick={() => scrollToSection('Features')} 
                className="hover:text-[#10b981] cursor-pointer transition-all duration-300 flex items-center gap-2 group"
              >
                <span className="w-1.5 h-1.5 bg-[#10b981] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
               
                {common.features} 
              </li>

              {/* Pricing */}
              <li 
                onClick={() => scrollToSection('pricing')} 
                className="hover:text-[#10b981] cursor-pointer transition-all duration-300 flex items-center gap-2 group"
              >
                <span className="w-1.5 h-1.5 bg-[#10b981] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
                {common.pricing}
              </li>
              
            </ul>
          </div>

        
          <div className="flex flex-col gap-6">
            <h4 className="font-bold text-gray-900 text-lg uppercase tracking-wider">{t.companyTitle}</h4>
            <ul className="text-gray-500 space-y-4 text-base font-medium">
              <li 
                onClick={() => scrollToSection('howItWorks')} 
                className="hover:text-[#10b981] cursor-pointer transition-colors flex items-center gap-2 group"
              >
                <span className="w-1.5 h-1.5 bg-[#10b981] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                {isRtl ? "كيف نعمل" : "howItWorks"}
              </li>
              <li>
                <a href="mailto:support@carbon-vision.com" className="flex items-center gap-3 text-[#10b981] font-bold group">
                  <div className="p-2 bg-[#10b981]/10 rounded-lg group-hover:bg-[#10b981] group-hover:text-white transition-all">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="group-hover:underline">{t.contact}</span>
                </a>
              </li>
            </ul>
          </div>

          
          <div className="flex flex-col gap-6">
            <h4 className="font-bold text-gray-900 text-lg uppercase tracking-wider">{t.legalTitle}</h4>
            <ul className="text-gray-500 space-y-4 text-base font-medium">
              <li className="hover:text-[#10b981] cursor-pointer transition-colors">{t.privacy}</li>
              <li className="hover:text-[#10b981] cursor-pointer transition-colors">{t.terms}</li>
            </ul>
          </div>

        </div>

      
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gray-100 text-center">
          <p className="text-gray-400 text-sm font-medium">
            © 2026 <span className="text-[#10b981] font-black">{t.siteName}</span>. {isRtl ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.
          </p>
        </div>
      </div>
    </footer>
  );
}
// "use client";
// import { motion } from "framer-motion";
// import { useLanguage } from "./LanguageContext";
// import translations from "../translations";
// import Image from "next/image";  

// export default function Footer() {
//   const { language } = useLanguage();
//   const t = translations[language].footer;
//   const common = translations[language].nav;
//   const isRtl = language === "ar";


//   const scrollToSection = (id) => {
//     const element = document.getElementById(id);
//     if (element) {
//       element.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   return (
//     <footer id="Contact"className="w-full font-cairo border-t border-gray-100" dir={isRtl ? "rtl" : "ltr"}>
      
//       <div className="bg-[#10b981] py-16 px-6 relative overflow-hidden">
// <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" /> 
//         <div className="max-w-4xl mx-auto text-center relative z-10">
//           <motion.h2 
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             className="text-white text-3xl md:text-5xl font-black mb-6 leading-tight"
//           >
//             {t.ctaTitle}
//           </motion.h2>
          
//           <motion.button 
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             onClick={() => scrollToSection('contact')}
//             className="bg-white text-[#10b981] px-10 py-4 rounded-2xl font-black text-xl shadow-2xl hover:bg-gray-50 transition-colors"
//           >
//             {t.ctaButton}
//           </motion.button>
//         </div>
//       </div>

//       {/* 2. Links Section*/}
//       <div className="bg-white py-20 px-6">
//         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16">
          
//           {/*logo ,dir */}
//           <div className={`flex flex-col gap-6 ${isRtl ? 'text-right' : 'text-left'}`}>
//             <div className="flex items-center gap-3">
//               <div className="relative w-12 h-12">
//                 {/*logo */}
//                 <Image 
//                   src="/Logo.jpg" 
//                   alt="Logo" 
//                   fill 
//                   className="object-contain"
//                 />
//               </div>
//               <span className="text-2xl font-black text-[#10b981] tracking-tight">{t.siteName}</span>
//             </div>
//             <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
//               {t.description}
//             </p>
//           </div>

//           {/* Column 2*/}
//           <div className={`flex flex-col gap-6 ${isRtl ? 'text-right' : 'text-left'}`}>
//             <h4 className="font-bold text-gray-900 text-lg uppercase tracking-wider">{t.productTitle}</h4>
//             <ul className="text-gray-500 space-y-4 text-base">
//               <li onClick={() => scrollToSection('Features')} className="hover:text-[#10b981] cursor-pointer transition-colors flex items-center gap-2">
//                 <span className="w-1.5 h-1.5 bg-[#10b981] rounded-full opacity-0 hover:opacity-100 transition-opacity"></span>
//                 {common.features}
//               </li>
//               <li onClick={() => scrollToSection('pricing')} className="hover:text-[#10b981] cursor-pointer transition-colors flex items-center gap-2">
//                 <span className="w-1.5 h-1.5 bg-[#10b981] rounded-full opacity-0 hover:opacity-100 transition-opacity"></span>
//                 {common.pricing}
//               </li>
//             </ul>
//           </div>

      
// {/*Column 3:  */}
// <div className={`flex flex-col gap-6 ${isRtl ? 'text-right' : 'text-left'}`}>
//   <h4 className="font-bold text-gray-900 text-lg uppercase tracking-wider">
//     {t.companyTitle}
//   </h4>
  
//   <ul className="text-gray-500 space-y-4 text-base">
//     <li 
//       onClick={() => scrollToSection('howItWorks')} 
//       className="hover:text-[#10b981] cursor-pointer transition-colors flex items-center gap-2 group"
//     >
//       <span className="w-1.5 h-1.5 bg-[#10b981] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
//       {isRtl ? "كيف نعمل" : "How it Works"}
//     </li>
    
    
//     <li>
//       <a href="mailto:support@carbon-vision.com" className="flex items-center gap-3 text-[#10b981] font-bold group">
//         <div className="p-2 bg-[#10b981]/10 rounded-lg group-hover:bg-[#10b981] group-hover:text-white transition-all">
//           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//           </svg>
//         </div>
//         <span className="group-hover:underline">{t.contact}</span>
//       </a>
//     </li>
//   </ul>
// </div>
//           {/* Column 4: */}
//           <div className={`flex flex-col gap-6 ${isRtl ? 'text-right' : 'text-left'}`}>
//             <h4 className="font-bold text-gray-900 text-lg uppercase tracking-wider">{t.legalTitle}</h4>
//             <ul className="text-gray-500 space-y-4 text-base">
//               <li className="hover:text-[#10b981] cursor-pointer transition-colors">{t.privacy}</li>
//               <li className="hover:text-[#10b981] cursor-pointer transition-colors">{t.terms}</li>
//             </ul>
//           </div>

//         </div>

//         {/**/}
//         <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gray-100 text-center">
//           <p className="text-gray-400 text-sm">
//             © 2026 <span className="text-[#10b981] font-bold">{t.siteName}</span>. {isRtl ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }