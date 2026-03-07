

"use client";
import { useState } from "react"; 
import { motion } from "framer-motion";
import { useLanguage } from "../_component/LanguageContext";
import translations from "../translations";

export default function ESGCompliance() {
  const { language } = useLanguage();
  const t = translations[language].esgSection;
  const isRtl = language === 'ar';
  const [clickedIndex, setClickedIndex] = useState(null);

  const features = [
    { text: t.points[0], icon: "/ESGCompliance/Num 2.jpg" }, 
    { text: t.points[1], icon: "/ESGCompliance/Num 3.jpg" }, 
    { text: t.points[2], icon: "/ESGCompliance/Num 4.jpg" }, 
  ];

  return (
    
    <section className="py-16 md:py-24 bg-[#fcfcfc] font-cairo overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">

          
          <motion.div
            initial={{ opacity: 0, x: isRtl ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`flex-1 ${isRtl ? 'text-right' : 'text-left'} md:-mt-10 order-1 w-full`}
          >
            
            <h2 className="text-2xl md:text-3xl font-black text-slate-800 mb-4 leading-tight">
              {t.title}
            </h2>

            <p className="text-slate-500 text-base md:text-lg font-medium mb-8 md:mb-10 leading-relaxed max-w-xl">
              {t.description}
            </p>

            <div className="space-y-4">
              {features.map((item, index) => (
                <div 
                  key={index} 
                  onClick={() => setClickedIndex(index)}  
                  className="flex items-center gap-3 group cursor-pointer"
                >
                  <div className="w-6 h-6 flex items-center justify-center shrink-0 opacity-90 group-hover:opacity-100 transition-opacity">
                    <img 
                      src={item.icon} 
                      className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all" 
                      alt="esg-icon" 
                    />
                  </div>
          
                  <span className={`font-bold text-sm md:text-base transition-colors duration-300 ${
                    clickedIndex === index ? 'text-[#064e3b]' : 'text-slate-600 group-hover:text-[#10b981]'
                  }`}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

         
          <motion.div
            initial={{ opacity: 0, x: isRtl ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full order-2"
          >
            <div className="relative rounded-2xl md:rounded-[1.5rem] overflow-hidden shadow-xl border border-gray-100">
              <img
                src="/ESGCompliance/Num 1.jpg" 
                alt="ESG Dashboard"
                className="w-full h-auto object-cover"
                onError={(e) => { e.target.src = "https://img.freepik.com/free-vector/dashboard-user-panel-template_52683-23323.jpg" }}
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}