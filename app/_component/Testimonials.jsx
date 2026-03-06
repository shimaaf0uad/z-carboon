
"use client";
import { useLanguage } from "./LanguageContext";
import translations from "../translations";
import { motion } from "framer-motion";

export default function Testimonials() {
    const { language } = useLanguage();
    const t = translations[language].testimonials;
    const isRtl = language === 'ar';

    return (
        <section className="py-24 bg-[#fcfcfc] font-cairo" dir={isRtl ? 'rtl' : 'ltr'}>
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-20">
                    <h2 className="text-4xl font-black text-slate-800 mb-4 tracking-tight">
                        {t.title}
                    </h2>
                    <div className="w-14 h-1 bg-[#10b981] mx-auto rounded-full mb-6"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {t.list.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            
                        
                            whileHover={{ y: -5 }}
                            
                            
                            whileTap={{ 
                                scale: 1.03,
                                boxShadow: "0px 25px 50px rgba(0, 0, 0, 0.15)" 
                            }}
                            
                            className="bg-white p-10 rounded-[2.5rem] relative border border-slate-100 flex flex-col justify-between cursor-pointer transition-all duration-300 shadow-sm"
                        >
                          
                            <div className={`absolute top-6 ${isRtl ? 'right-8' : 'left-8'} text-slate-100 text-8xl font-serif select-none opacity-80`}>
                                “
                            </div>

                           <p className="text-slate-500 text-lg font-medium italic mb-12 relative z-10 pt-4 leading-relaxed">
                                "{item.text}"
                            </p>

                    
                            <div className="flex items-center gap-5 mt-auto">
                                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md shrink-0">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                        onError={(e) => { 
                                            e.target.src = `https://ui-avatars.com/api/?name=${item.name}&background=10b981&color=fff&bold=true` 
                                        }}
                                    />
                                </div>

                                <div className="flex-1">
                                  
                                    <h4 className="font-bold text-slate-700 text-lg leading-tight">
                                        {item.name}
                                    </h4>
                                
                                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">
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