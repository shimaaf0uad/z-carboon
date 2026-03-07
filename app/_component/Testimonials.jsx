
"use client";
import { useLanguage } from "./LanguageContext";
import translations from "../translations";
import { motion } from "framer-motion";
export default function Testimonials() {
    const { language } = useLanguage();
    const t = translations[language].testimonials;
    const isRtl = language === 'ar';

    return (

        <section className="py-16 md:py-24 bg-[#fcfcfc] font-cairo overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6">

                <div className="text-center mb-12 md:mb-20">
                    <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4 tracking-tight">
                        {t.title}
                    </h2>
                    <div className="w-14 h-1 bg-[#10b981] mx-auto rounded-full"></div>
                </div>

               
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                    {t.list.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            whileTap={{ 
                                scale: 0.98, 
                                boxShadow: "0px 15px 30px rgba(0, 0, 0, 0.1)" 
                            }}
                       
                            className="bg-white p-6 md:p-10 rounded-3xl relative border border-slate-100 flex flex-col justify-between cursor-pointer transition-all duration-300 shadow-sm"
                        >
                          
                        
                            <div className={`absolute top-4 ${isRtl ? 'right-6' : 'left-6'} text-slate-100 text-6xl md:text-8xl font-serif select-none opacity-80 pointer-events-none`}>
                                “
                            </div>

                            <p className="text-slate-500 text-base md:text-lg font-medium italic mb-8 md:mb-12 relative z-10 pt-4 leading-relaxed break-words">
                                "{item.text}"
                            </p>

                            <div className="flex items-center gap-4 md:gap-5 mt-auto">
                                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border-2 border-white shadow-md shrink-0">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                        onError={(e) => { 
                                            e.target.src = `https://ui-avatars.com/api/?name=${item.name}&background=10b981&color=fff&bold=true` 
                                        }}
                                    />
                                </div>

                                <div className="flex-1 min-w-0">
                        
                     <h4 className="font-bold text-slate-700 text-base md:text-lg leading-tight truncate group-active:text-[#064e3b] hover:text-[#10b981] transition-colors">
                      {item.name}
                             </h4>
                                    <p className="text-slate-400 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.1em] md:tracking-[0.2em] mt-1 truncate">
                                        {item.role}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}