
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../_component/LanguageContext"; 
import Link from "next/link";

export default function LoginPage() {
  const { language } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  const isRtl = language === 'ar';

  const focusAnimation = { scale: 1.01, borderColor: "#10b981" };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center py-10 px-4 md:px-6 font-cairo relative overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
      
    
      <button 
        onClick={() => window.history.back()}
        className={`absolute top-4 md:top-8 ${isRtl ? 'left-4 md:left-8' : 'right-4 md:right-8'} flex items-center gap-2 text-gray-400 hover:text-[#10b981] transition-all font-bold group z-50`}
      >
        <span className="text-xs md:text-sm">{isRtl ? 'السابق' : 'Back'}</span>
        <span className={`group-hover:${isRtl ? '-translate-x-1' : 'translate-x-1'} transition-transform`}>
          {isRtl ? '←' : '→'}
        </span>
      </button>

 
      <div className={`fixed bottom-4 md:bottom-8 ${isRtl ? 'right-4 md:right-8' : 'left-4 md:left-8'} z-[99999]`}>
        <Link 
          href="/" 
          className="flex items-center gap-2 md:gap-3 bg-white border border-gray-100 px-3 py-2 md:px-4 md:py-2 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 group"
        >
          <div className="w-6 h-6 md:w-8 md:h-8 bg-[#10b981] text-white rounded-full flex items-center justify-center group-hover:bg-[#0da371] transition-colors shadow-sm shadow-green-200">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className={`w-3 h-3 md:w-4 md:h-4 ${isRtl ? 'rotate-180' : ''}`}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
          </div>
          <span className="text-[10px] md:text-sm font-bold text-gray-600 group-hover:text-[#10b981]">
            {isRtl ? 'الرئيسية' : 'Home'}
          </span>
        </Link>
      </div>

     
      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }}    
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], type: "spring", stiffness: 80 }}
        className="bg-white/90 backdrop-blur-lg p-7 md:p-10 rounded-3xl md:rounded-[2.5rem] shadow-2xl shadow-green-900/5 w-full max-w-[420px] border border-white relative z-10"
      >
        <div className="text-center mb-8 md:mb-10">
          <h1 className="text-2xl md:text-3xl font-black text-gray-800 mb-2">
            {isRtl ? 'تسجيل الدخول' : 'Login'}
          </h1>
          <p className="text-gray-400 text-xs md:text-sm font-medium">
            {isRtl ? 'سجل دخولك لمتابعة لوحة التحكم' : 'Login to access your dashboard'}
          </p>
        </div>

        <form className="space-y-5 md:space-y-6">
          {/* Email Address */}
          <div className="space-y-1.5">
            <label className="block text-xs md:text-sm font-bold text-gray-700 mx-1">
              {isRtl ? 'البريد الإلكتروني' : 'Email Address'}
            </label>
            <motion.input 
              whileFocus={focusAnimation} 
              type="email" 
              placeholder="shimo@email.com"
              className="w-full px-4 py-3 md:px-5 md:py-4 rounded-xl border-2 border-gray-50 text-black bg-white focus:bg-white focus:ring-4 focus:ring-[#10b981]/10 outline-none transition-all duration-300 font-bold shadow-sm text-sm md:text-base"
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="block text-xs md:text-sm font-bold text-gray-700 mx-1">
              {isRtl ? 'كلمة المرور' : 'Password'}
            </label>
            <div className="relative">
              <motion.input 
                whileFocus={focusAnimation} 
                type={showPassword ? "text" : "password"} 
                placeholder="*****"
                className="w-full px-4 py-3 md:px-5 md:py-4 rounded-xl border-2 border-gray-50 text-black bg-white focus:bg-white focus:ring-4 focus:ring-[#10b981]/10 outline-none transition-all duration-300 font-bold shadow-sm text-sm md:text-base"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={`absolute top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#10b981] transition-colors p-2 ${isRtl ? 'left-3' : 'right-3'}`}
              >
                {showPassword ? "👁️‍🗨️" : "👁️"} 
              </button>
            </div>
          </div>

         
          <Link href="/setup" className="block w-full pt-2">
            <motion.button 
              type="button" 
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#10b981] text-white py-3.5 md:py-4 rounded-xl font-black text-base md:text-lg shadow-lg shadow-[#10b981]/20 hover:bg-[#0da371] transition-all duration-300"
            >
              {isRtl ? 'تسجيل دخول' : 'Login'}
            </motion.button>
          </Link>
        </form>

      
        <div className="mt-8 pt-6 border-t border-gray-50 flex flex-col gap-3 text-center">
          <Link href="/forgot-password" className="text-xs md:text-sm text-[#10b981] font-bold hover:opacity-80 transition-opacity">
       {isRtl ? 'هل نسيت كلمة المرور؟' : 'Forgot Password?'}
       </Link>
          <Link href="/register" className="text-xs md:text-sm text-gray-400 font-bold hover:text-[#10b981] transition-colors">
            {isRtl ? 'ليس لديك حساب؟ إنشاء حساب جديد' : "Don't have an account? Sign Up"}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}