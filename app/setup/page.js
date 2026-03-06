"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../_component/LanguageContext";
import Link from "next/link";

export default function SetupPage() {
  const { language } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);

 
  const steps = [
    { id: 1, title: language === 'ar' ? 'معلومات الشركة' : 'Company Info' },
    { id: 2, title: language === 'ar' ? 'اختيار القطاع' : 'Sector' },
    { id: 3, title: language === 'ar' ? 'البلد/المنطقة' : 'Region' },
    { id: 4, title: language === 'ar' ? 'نطاقات الانبعاثات' : 'Scopes' },
    { id: 5, title: language === 'ar' ? 'هدف صافي الصفر' : 'Net Zero' },
  ];

  const inputStyle = "w-full px-5 py-4 rounded-xl border-2 border-gray-100 text-black bg-white placeholder-gray-400 focus:bg-white focus:ring-4 focus:ring-[#10b981]/10 outline-none transition-all duration-300 shadow-sm font-bold mt-2";
  const focusAnimation = { scale: 1.005, borderColor: "#10b981" };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-6 font-cairo" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      
      {/*(Header) */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-black text-[#10b981] mb-3">
           أهلاً بك في Carbon Emissions
        </h1>
        <p className="text-gray-500 font-medium">
          دعنا نساعدك في إعداد حسابك والبدء في رحلتك نحو الاستدامة.
        </p>
      </div>

      {/*(Stepper) */}
      <div className="w-full max-w-4xl flex justify-between items-start mb-16 relative">
        <div className="absolute top-5 left-0 w-full h-0.5 bg-gray-100 -z-10" />
        {steps.map((step) => (
          <div key={step.id} className="flex flex-col items-center flex-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-500 ${
              currentStep >= step.id ? "bg-[#10b981] text-white shadow-lg shadow-green-200" : "bg-white border-2 border-gray-100 text-gray-400"
            }`}>
              {step.id}
            </div>
            <span className={`mt-3 text-[10px] font-bold text-center ${currentStep >= step.id ? "text-gray-900" : "text-gray-400"}`}>
              {step.title}
            </span>
          </div>
        ))}
      </div>

      {/* 3.Cards*/}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-green-900/5 border border-white"
      >
        <div className="text-center mb-10">
          <h2 className="text-2xl font-black text-gray-800 mb-2">معلومات الشركة</h2>
          <p className="text-gray-400 text-sm">الرجاء تزويدنا ببعض التفاصيل الأساسية عن شركتك.</p>
        </div>

        <form className="space-y-8">
          <div className="space-y-1">
            <label className="text-xs font-black text-gray-600 mr-1">اسم الشركة</label>
            <motion.input whileFocus={focusAnimation} type="text" placeholder="أدخل اسم شركتك" className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-black text-gray-600 mr-1">حجم الشركة</label>
            <select className={inputStyle}>
              <option>اختر حجم شركتك</option>
              <option>1-50 موظف</option>
              <option>51-200 موظف</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-black text-gray-600 mr-1">البريد الإلكتروني للاتصال الرئيسي</label>
            <motion.input whileFocus={focusAnimation} type="email" placeholder="أدخل بريدك الإلكتروني" className={inputStyle} />
          </div>

          <div className="bg-gray-50/50 p-6 rounded-2xl border border-gray-100 flex items-start gap-4">
            <div className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center text-xs text-gray-400 font-bold">i</div>
            <div className="space-y-1">
                <p className="text-sm font-bold text-gray-800">توجيه ذكي</p>
                <p className="text-xs text-gray-400 leading-relaxed">هذه المعلومات ضرورية لحساب البصمة الكربونية الأولية لشركتك.</p>
            </div>
          </div>
        </form>

        {/* Button*/}
        <div className="mt-12 flex justify-between items-center border-t border-gray-50 pt-8">
          <button className="px-8 py-3 rounded-xl font-bold text-gray-400 hover:bg-gray-50 transition-all">السابق</button>
          <div className="flex gap-4">
            <button className="px-8 py-3 rounded-xl font-bold text-gray-400 hover:text-gray-600">تخطي</button>
            <button className="px-10 py-3 bg-[#10b981] text-white rounded-xl font-bold shadow-lg shadow-green-100 hover:bg-[#0da371] transition-all">التالي</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
