
// "use client";
// import { useLanguage } from "../_component/LanguageContext";
// import translations from "../translations";
// import { motion } from "framer-motion";

// export default function Pricing() {
//     const { language } = useLanguage();
//     const t = translations[language].pricing;

//     return (
//         <section id="pricing" className="py-20 bg-[#fcfdfd] overflow-hidden font-cairo">
//             <div className="max-w-5xl mx-auto px-6">

//                 {/* heading */}
//                 <motion.div
//                     initial={{ opacity: 0, y: -50 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.8, ease: "easeOut" }}
//                     className="text-center mb-12"
//                 >
//                     <h2 className="text-3xl font-black text-gray-900 mb-4 font-cairo">
//                         {t.title}
//                     </h2>
//                     <p className="text-gray-500 text-base max-w-xl mx-auto">
//                         {t.subtitle}
//                     </p>
//                 </motion.div>

//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
//                     {t.plans.map((plan, index) => (
//                         <motion.div
//                             key={index}
//                             initial={{ opacity: 0, y: -80 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             transition={{ duration: 0.8, delay: index * 0.2, ease: "backOut" }}
//                             whileHover={{ y: -8 }}
//                             className={`relative p-[2px] rounded-[2.2rem] overflow-hidden transition-all duration-500 ${plan.featured ? 'scale-110 z-10 shadow-2xl' : 'scale-100 shadow-sm border border-gray-100'}`}
//                         >


//                             {plan.featured && (
//                                 <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#10b981_0%,#d1fae5_50%,#10b981_100%)]" />
//                             )}

//                             <div className="relative p-7 rounded-[2.1rem] bg-white h-full flex flex-col justify-between z-10">

//                                 <div>
//                                     <div className="text-center mt-4">
//                                         <h3 className="text-xl font-bold text-gray-900 mb-3 font-cairo">{plan.name}</h3>
//                                         <div className="mb-5">
//                                             <span className="text-4xl font-black text-gray-900 tracking-tighter">{plan.price}</span>
//                                             {plan.period && <span className="text-gray-400 text-sm font-medium"> /{plan.period}</span>}
//                                         </div>
//                                     </div>

//                                     <ul className="space-y-4 mb-8 text-right">
//                                         {plan.features.map((feature, i) => (
//                                             <li key={i} className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
//                                                 <span className="text-gray-600 text-sm font-medium flex-1 leading-tight">{feature}</span>
//                                                 <div className="bg-[#ecfdf5] text-[#10b981] rounded-full p-1 shrink-0">
//                                                     <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
//                                                     </svg>
//                                                 </div>
//                                             </li>
//                                         ))}
//                                     </ul>
//                                 </div>

//                                 <motion.button
//                                     whileHover={{
//                                         backgroundColor: "#ffffff",
//                                         color: "#10b981",
//                                         border: "2px solid #10b981"
//                                     }}
//                                     whileTap={{ scale: 0.98 }}
//                                     className="w-full py-2.5 rounded-full font-bold text-white text-sm transition-all duration-200 shadow-sm bg-[#10b981] border-2 border-transparent"
//                                 >
//                                     {t.buttonText}
//                                 </motion.button>

//                             </div>
//                         </motion.div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }

"use client";
import { useLanguage } from "../_component/LanguageContext";
import translations from "../translations";
import { motion } from "framer-motion";

export default function Pricing() {
    const { language } = useLanguage();
    const t = translations[language].pricing;

    return (
        
        <section id="pricing" className="py-16 md:py-20 bg-[#fcfdfd] overflow-hidden font-cairo">
            <div className="max-w-5xl mx-auto px-4 md:px-6">

                {/* heading */}
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center mb-10 md:mb-12"
                >
                    <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-4 font-cairo">
                        {t.title}
                    </h2>
                    <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto px-2">
                        {t.subtitle}
                    </p>
                </motion.div>

             
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 lg:gap-8 items-center">
                    {t.plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }} 
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            whileHover={{ y: -8 }}
                         
                            className={`relative p-[2px] rounded-[2.2rem] overflow-hidden transition-all duration-500 
                                ${plan.featured 
                                    ? 'md:scale-110 z-10 shadow-2xl border-[#10b981]/20' 
                                    : 'scale-100 shadow-sm border border-gray-100'
                                }`}
                        >

                           
                            {plan.featured && (
                                <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#10b981_0%,#d1fae5_50%,#10b981_100%)]" />
                            )}

                         
                            <div className="relative p-6 md:p-7 rounded-[2.1rem] bg-white h-full flex flex-col justify-between z-10">

                                <div>
                                    <div className="text-center mt-2 md:mt-4">
                                        <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 font-cairo">{plan.name}</h3>
                                        <div className="mb-5">
                                            <span className="text-3xl md:text-4xl font-black text-gray-900 tracking-tighter">{plan.price}</span>
                                            {plan.period && <span className="text-gray-400 text-xs md:text-sm font-medium"> /{plan.period}</span>}
                                        </div>
                                    </div>

                                    {/* Icon */}
                                    <ul className="space-y-3 md:space-y-4 mb-8 text-right">
                                        {plan.features.map((feature, i) => (
                                            <li key={i} className={`flex items-start gap-3 ${language === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
                                                <span className="text-gray-600 text-[13px] md:text-sm font-medium flex-1 leading-tight pt-0.5">
                                                    {feature}
                                                </span>
                                                <div className="bg-[#ecfdf5] text-[#10b981] rounded-full p-1 shrink-0">
                                                    <svg className="w-3 md:w-3.5 h-3 md:h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                                    </svg>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <motion.button
                                    whileHover={{
                                        backgroundColor: "#ffffff",
                                        color: "#10b981",
                                        borderColor: "#10b981"
                                      }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-full py-3 rounded-full font-bold text-white text-sm transition-all duration-200 shadow-sm bg-[#10b981] border-2 border-transparent"
                                >
                                    {t.buttonText}
                                </motion.button>

                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}