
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
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-6 font-cairo relative overflow-x-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      
<div className="fixed bottom-8 left-8 z-[99999]">
  <Link 
    href="/" 
    className="flex items-center gap-3 bg-white border border-gray-100 px-4 py-2 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 group hover:-translate-y-1"
  >
    {/* الدائرة الخضراء الصغيرة اللي فيها السهم */}
    <div className="w-8 h-8 bg-[#10b981] text-white rounded-full flex items-center justify-center group-hover:bg-[#0da371] transition-colors">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className={`w-4 h-4 ${language === 'ar' ? 'rotate-180' : ''}`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
      </svg>
    </div>
    
    {/* الكلمة بخط صغير وشيك */}
    <span className="text-sm font-bold text-gray-600 group-hover:text-[#10b981]">
      {language === 'ar' ? 'الصفحة الرئيسية' : 'Home Page'}
    </span>
  </Link>
</div>

     
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-3xl font-black text-[#10b981] mb-3">
           {language === 'ar' ? 'أهلاً بك في Carbon Emissions' : 'Welcome to Carbon Emissions'}
        </h1>
        <p className="text-gray-500 font-medium">
          {language === 'ar' ? 'دعنا نساعدك في إعداد حسابك والبدء في رحلتك نحو الاستدامة.' : 'Let us help you set up your account and start your journey.'}
        </p>
      </motion.div>

      {/* 2. الـ Stepper (الخطوات) */}
      <div className="w-full max-w-4xl flex justify-between items-start mb-16 relative">
        <div className="absolute top-5 left-0 w-full h-0.5 bg-gray-200 -z-10" />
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

  
      <motion.div 
        initial={{ opacity: 0, y: -150 }} 
        animate={{ opacity: 1, y: 0 }}    
        transition={{ 
          duration: 0.8, 
          ease: [0.22, 1, 0.36, 1], 
          type: "spring",
          stiffness: 70 
        }}
        className="w-full max-w-3xl bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-green-900/5 border border-white"
      >
        <div className="text-center mb-10">
          <h2 className="text-2xl font-black text-gray-800 mb-2">
            {language === 'ar' ? 'معلومات الشركة' : 'Company Information'}
          </h2>
          <p className="text-gray-400 text-sm">
            {language === 'ar' ? 'الرجاء تزويدنا ببعض التفاصيل الأساسية عن شركتك.' : 'Please provide us with some basic details about your company.'}
          </p>
        </div>

        <form className="space-y-8">
          <div className="space-y-1">
            <label className="text-xs font-black text-gray-600 mr-1">{language === 'ar' ? 'اسم الشركة' : 'Company Name'}</label>
            <motion.input whileFocus={focusAnimation} type="text" placeholder={language === 'ar' ? 'أدخل اسم شركتك' : 'Enter company name'} className={inputStyle} />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-black text-gray-600 mr-1">{language === 'ar' ? 'حجم الشركة' : 'Company Size'}</label>
            <select className={inputStyle}>
              <option>{language === 'ar' ? 'اختر حجم شركتك' : 'Select size'}</option>
              <option>1-50 {language === 'ar' ? 'موظف' : 'Employees'}</option>
              <option>51-200 {language === 'ar' ? 'موظف' : 'Employees'}</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-black text-gray-600 mr-1">{language === 'ar' ? 'البريد الإلكتروني للاتصال الرئيسي' : 'Primary Contact Email'}</label>
            <motion.input whileFocus={focusAnimation} type="email" placeholder="name@company.com" className={inputStyle} />
          </div>

         
          <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100 flex flex-col items-center text-center gap-2 mt-4 max-w-sm mx-auto shadow-sm">
            <div className="w-5 h-5 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[9px] text-[#10b981] font-bold">i</div>
            <div className="space-y-0.5">
              <p className="text-sm font-bold text-gray-800">{language === 'ar' ? 'توجيه ذكي' : 'Smart Guidance'}</p>
              <p className="text-[10.5px] text-gray-400 leading-relaxed max-w-[280px] mx-auto">
                {language === 'ar' ? 'هذه المعلومات ضرورية لحساب البصمة الكربونية الأولية لشركتك.' : 'Essential for calculating your company\'s initial carbon footprint.'}
              </p>
            </div>
          </div>
        </form>

        {/* أزرار التنقل السفلية */}
        <div className="mt-12 flex justify-between items-center border-t border-gray-50 pt-8">
          <button 
            type="button"
            onClick={() => { currentStep > 1 ? setCurrentStep(currentStep - 1) : window.location.href = '/register'; }}
            className="px-8 py-3 rounded-xl font-bold text-gray-400 hover:bg-[#0da371] hover:text-white transition-all duration-300 active:scale-95"
          >
            {language === 'ar' ? 'السابق' : 'Back'}
          </button>

          <div className="flex gap-4">
            <button type="button" className="px-6 py-3 rounded-xl font-bold text-gray-400 hover:text-gray-600 transition-all">
              {language === 'ar' ? 'تخطي' : 'Skip'}
            </button>
            <button 
              type="button"
              onClick={() => { currentStep < 5 ? setCurrentStep(currentStep + 1) : window.location.href = '/dashboard'; }}
              className="px-10 py-3 bg-[#10b981] text-white rounded-xl font-bold shadow-lg shadow-green-100 hover:bg-[#0da371] transition-all transform active:scale-95"
            >
              {currentStep === 5 ? (language === 'ar' ? 'إنهاء' : 'Finish') : (language === 'ar' ? 'التالي' : 'Next')}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}