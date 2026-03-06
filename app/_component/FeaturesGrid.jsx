

"use client";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";
import translations from "../translations"; 

export default function FeaturesGrid() {
  const { language } = useLanguage();
  const t = translations[language].featuresGrid;
  const isRtl = language === 'ar';

  return (
    <section id="Features" className="py-24 bg-white font-cairo" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        {/* h2,p*/}
        <div className="text-center mb-24">
          <h2 className="text-3xl font-bold text-slate-800 mb-4 tracking-tight">
            {t.title}
          </h2>
          <div className="w-12 h-1 bg-[#10b981] mx-auto rounded-full mb-6 opacity-60"></div>
          <p className="text-slate-400 text-base font-medium max-w-xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/*card*/}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-16">
          {t.list.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="p-10 rounded-[2.5rem] bg-[#fcfdfd] border border-gray-50 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all duration-500 group"
            >
              <div className="w-14 h-14 mb-8 flex items-center justify-center overflow-hidden">
                <img 
                  src={`/icon/num${f.id}.jpg`} // بيجيب الصورة بناءً على الرقم اللي في الترجمة
                  alt={f.title} 
                  className="w-full h-full object-contain"
                  onError={(e) => { e.target.src = "https://cdn-icons-png.flaticon.com/512/10b981/default.png" }}
                />
              </div>
              
              <h3 className="text-lg font-bold text-slate-700 mb-4 group-hover:text-[#10b981] transition-colors duration-300">
                {f.title}
              </h3>
              
              <p className="text-slate-500 text-sm leading-relaxed font-medium opacity-90 px-2">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}