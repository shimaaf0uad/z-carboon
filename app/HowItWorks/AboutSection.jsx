
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../_component/LanguageContext";
import translations from "../translations";

export default function HowItWorks() {
  const { language } = useLanguage();
  const [activeCard, setActiveCard] = useState(null);

  const t = translations[language].howItWorks;
  const isRtl = language === 'ar';

  return (
    <section id="howItWorks" className="py-24 bg-[#fcfcfc] font-cairo" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-6">

        {/* h2*/}
        <div className="text-center mb-20">
          <h2 className="text-3xl font-bold text-slate-800 mb-4 tracking-tight">
            {t.title}
          </h2>
          <div className="w-12 h-1 bg-[#10b981] mx-auto rounded-full mb-6 opacity-80"></div>
          <p className="text-slate-400 text-base font-medium max-w-xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/*card*/}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {t.list.map((f, i) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              onMouseEnter={() => setActiveCard(f.id)}
              onMouseLeave={() => setActiveCard(null)}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[2.5rem] border border-gray-100 text-center shadow-sm hover:shadow-md transition-all duration-500 relative overflow-hidden group"
            >
              {/*img icon*/}
              <div className="w-16 h-16 mx-auto mb-8 rounded-2xl overflow-hidden shadow-inner bg-gray-50">
                <img
                  src={`/icon/num${f.id}.jpg`}
                  alt={f.title}
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                  onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${f.id}&background=10b981&color=fff&bold=true` }}
                />
              </div>

              <h3 className="text-xl font-bold text-slate-700 mb-4 group-hover:text-[#10b981] transition-colors">
                {f.title}
              </h3>

              <p className="text-slate-400 text-sm leading-relaxed font-medium">
                {f.desc}
              </p>

              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-[#10b981]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: activeCard === f.id ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
   


  );
}
