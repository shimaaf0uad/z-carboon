"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../_component/LanguageContext"; 
import translations from "../translations";
import Link from "next/link";

export default function LoginPage() {
  const { language } = useLanguage();
  const t = translations[language];
  const [showPassword, setShowPassword] = useState(false);

  return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center px-6 font-cairo" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white/80 backdrop-blur-lg p-8 rounded-[2rem] shadow-2xl shadow-green-900/5 w-full max-w-[400px] border border-white"
      >
        <div className="text-center mb-8">
          <h1 className="text-2xl font-black text-gray-800 mb-2">
            {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
          </h1>
          <p className="text-gray-400 text-sm font-medium">
            {language === 'ar' ? 'سجل دخولك لمتابعة لوحة التحكم' : 'Login to access your dashboard'}
          </p>
        </div>

        <form className="space-y-5">
  {/* input Email Address */}
  <div className="space-y-1.5">
    <label className="block text-sm font-bold text-gray-700 mr-1">
      {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
    </label>
    <motion.input 
      whileFocus={{ scale: 1.01, borderColor: "#10b981" }}
      type="email" 
      placeholder="shimo@email.com"
      className="w-full px-5 py-3.5 rounded-xl border-2 border-gray-100 text-black bg-white placeholder-gray-400 focus:bg-white focus:ring-4 focus:ring-[#10b981]/20 outline-none transition-all duration-300 shadow-sm font-bold"
    />
  </div>

  {/* input Password'*/}
  <div className="space-y-1.5">
    <label className="block text-sm font-bold text-gray-700 mr-1">
      {language === 'ar' ? 'كلمة المرور' : 'Password'}
    </label>
    <div className="relative">
      <motion.input 
        whileFocus={{ scale: 1.01, borderColor: "#10b981" }}
        type={showPassword ? "text" : "password"} 
        placeholder="*****"
        className="w-full px-5 py-3.5 rounded-xl border-2 border-gray-100 text-black bg-white placeholder-gray-400 focus:bg-white focus:ring-4 focus:ring-[#10b981]/20 outline-none transition-all duration-300 shadow-sm font-bold"
      />
      <button 
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className={`absolute top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#10b981] transition-colors p-2 ${language === 'ar' ? 'left-2' : 'right-2'}`}
      >
        {showPassword ? "👁️‍🗨️" : "👁️"} 
      </button>
    </div>
  </div>

  {/* Button*/}
  <motion.button 
    whileHover={{ y: -2, scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className="w-full bg-[#10b981] text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-[#10b981]/20 hover:bg-[#0da371] transition-all duration-300 mt-2"
  >
    {language === 'ar' ? 'تسجيل دخول' : 'Login'}
  </motion.button>
</form>
     <div className="mt-8 pt-6 border-t border-gray-50 flex flex-col gap-3 text-center">
  {/* Forgot Password */}
  <Link href="/forgot-password" className="text-sm text-[#10b981] font-bold hover:opacity-80 transition-opacity">
    {language === 'ar' ? 'هل نسيت كلمة المرور؟' : 'Forgot Password?'}
  </Link>
  
  {/*register*/}
 <Link 
    href="/register"
    className="text-sm text-[#10b981] font-bold hover:opacity-80 transition-opacity"
  >
    {language === 'ar' ? 'انشاء حساب جديد' : "Don't have an account? Sign Up"}
  </Link>
</div>
      </motion.div>
    </div>
  );
}