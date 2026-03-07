

"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";
import translations from "../translations";

export default function AIInsights() {
  const { language } = useLanguage();
  const t = translations[language].aiInsightsSection;
  const isRtl = language === 'ar';
  const [activeIndex, setActiveIndex] = useState(null);

  const points = [
    { text: t.points[0], icon: "/All -img/Num 2.jpg" },
    { text: t.points[1], icon: "/All -img/Num 3.jpg" },
    { text: t.points[2], icon: "/All -img/Num 4.jpg" },
  ];

  return (
    
    <section className="py-16 md:py-24 bg-white font-cairo overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">

     
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">

     
          <motion.div
            initial={{ opacity: 0, x: isRtl ? 50 : -50 }} 
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full order-2 md:order-1"
          >
            <div className="relative rounded-2xl md:rounded-[2rem] overflow-hidden shadow-xl border border-gray-100">
              <img
                src="/All -img/Num 1.jpg"
                alt="AI Insights Dashboard"
                className="w-full h-auto object-cover"
                onError={(e) => { e.target.src = "https://img.freepik.com/free-vector/dashboard-user-panel-template_52683-23323.jpg" }}
              />
            </div>
          </motion.div>

        
          <motion.div
            initial={{ opacity: 0, x: isRtl ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`flex-1 ${isRtl ? 'text-right' : 'text-left'} order-1 md:order-2 w-full`}
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-slate-800 mb-6 leading-tight">
              {t.title}
            </h2>

            <p className="text-slate-500 text-base md:text-lg font-medium mb-8 md:mb-10 leading-relaxed max-w-2xl">
              {t.description}
            </p>

            <div className="space-y-4 md:space-y-6">
              {points.map((point, index) => (
                <div 
                  key={index} 
                  onClick={() => setActiveIndex(index)}
                  className="flex items-start gap-4 group cursor-pointer"
                >
               
                  <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center shrink-0 mt-1">
                    <img
                      src={point.icon}
                      className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all"
                      alt="icon"
                      onError={(e) => { e.target.src = "https://cdn-icons-png.flaticon.com/512/10b981/default.png" }}
                    />
                  </div>

                  
                  <span className={`text-base md:text-lg font-bold leading-relaxed transition-colors duration-300 ${
                    activeIndex === index ? 'text-[#064e3b]' : 'text-slate-600 group-hover:text-[#10b981]'
                  }`}>
                    {point.text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}