"use client";
import { motion } from "framer-motion";
import { useLanguage } from "../_component/LanguageContext";
import translations from "../translations";
import Image from "next/image"; 

export default function FeaturesGrid() {
  const { language } = useLanguage();
  const t = translations[language].featuresGrid;
  const isRtl = language === 'ar';

  return (
    <section id="Features" className="py-16 md:py-24 bg-white font-cairo overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 mb-4">
            {t.title}
          </h2>
          <div className="w-12 h-1 bg-[#10b981] mx-auto rounded-full mb-6"></div>
          <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed px-4">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {t.list.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileTap={{ scale: 0.98 }} 
              className="p-8 rounded-2xl bg-slate-50/50 border border-slate-100 flex flex-col items-center text-center transition-all duration-300 hover:bg-white hover:shadow-xl hover:border-transparent group cursor-pointer"
            >
             
              <div className="w-20 h-20 mb-6 relative grayscale group-hover:grayscale-0 transition-all duration-500">
                <Image
             
                  src={`/icon/num${f.id}.jpg`} 
                  alt={f.title}
                  fill
                  className="object-contain"
                
                  onError={(e) => { e.target.src = "https://cdn-icons-png.flaticon.com/512/10b981/default.png" }}
                />
              </div>

              <h3 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-[#10b981] transition-colors">
                {f.title}
              </h3>

              <p className="text-slate-500 text-sm leading-relaxed px-2">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
