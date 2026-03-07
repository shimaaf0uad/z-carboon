
"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../_component/LanguageContext"; 
import Link from "next/link";

export default function RegisterPage() {
  const { language } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  const isRtl = language === 'ar';

 
  const inputStyle = "w-full px-5 py-3.5 rounded-xl border-2 border-gray-100 text-black bg-white placeholder-gray-400 focus:bg-white focus:ring-4 focus:ring-[#10b981]/20 outline-none transition-all duration-300 shadow-sm font-bold text-sm md:text-base";
  const focusAnimation = { scale: 1.01, borderColor: "#10b981" };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-10 px-4 md:px-6 font-cairo overflow-x-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* (Back & Home) */}
      <button 
        onClick={() => window.history.back()}
        className={`absolute top-4 md:top-8 ${isRtl ? 'left-4 md:left-12' : 'right-4 md:right-12'} flex items-center gap-2 text-gray-400 hover:text-[#10b981] transition-all font-bold group z-50`}
      >
        <span className="text-xs md:text-sm">{isRtl ? 'السابق' : 'Back'}</span>
        <span className={`group-hover:${isRtl ? '-translate-x-1' : 'translate-x-1'} transition-transform`}>
          {isRtl ? '←' : '→'}
        </span>
      </button>

   
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[500px] bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-green-900/10 border border-white my-8 relative z-10"
      >
        
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-gray-900 mb-2">
            {isRtl ? 'إنشاء حساب جديد' : 'Create New Account'}
          </h1>
          <p className="text-gray-400 text-sm font-medium">
            {isRtl ? 'سجل بيانات شركتك وابدأ رحلة الاستدامة الآن' : 'Register your company and start sustainability now'}
          </p>
        </div>

        <form className="space-y-8">
 
          <div className="space-y-5">
            <h2 className="text-center font-black text-gray-800 text-lg">
              {isRtl ? 'معلومات الشركة' : 'Company Information'}
            </h2>

            
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 mx-1">{isRtl ? 'اسم الشركة' : 'Company Name'}</label>
              <motion.input whileFocus={focusAnimation} type="text" placeholder={isRtl ? 'ادخل اسم شركتك' : 'Enter name'} className={inputStyle} />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 mx-1">{isRtl ? 'عدد الموظفين' : 'Employees'}</label>
              <motion.input whileFocus={focusAnimation} type="number" placeholder="0" className={inputStyle} />
            </div>

            
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 mx-1">{isRtl ? 'مجال العمل' : 'Sector'}</label>
              <motion.input whileFocus={focusAnimation} type="text" placeholder={isRtl ? 'تصنيع، خدمات...' : 'Manufacturing...'} className={inputStyle} />
            </div>
          </div>

          {/* ا بيانات الاعتماد */}
          <div className="space-y-5 pt-4">
            <h2 className="text-center font-black text-gray-800 text-lg border-t border-gray-50 pt-6">
              {isRtl ? 'بيانات الاعتماد' : 'Credentials'}
            </h2>

            
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 mx-1">{isRtl ? 'البريد الإلكتروني للعمل' : 'Work Email'}</label>
              <motion.input whileFocus={focusAnimation} type="email" placeholder="name@company.com" className={inputStyle} />
            </div>

          
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 mx-1">{isRtl ? 'كلمة المرور' : 'Password'}</label>
              <div className="relative">
                <motion.input 
                  whileFocus={focusAnimation} 
                  type={showPassword ? "text" : "password"} 
                  placeholder="********" 
                  className={inputStyle} 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)} 
                  className={`absolute top-1/2 -translate-y-1/2 text-gray-400 ${isRtl ? 'left-4' : 'right-4'}`}
                >
                  {showPassword ? "👁️‍🗨️" : "👁️"}
                </button>
              </div>
            </div>

            {/*(Password Strength) */}
            <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
              <div className="flex justify-between items-center mb-3 px-1">
                <span className="text-[10px] text-red-500 font-bold uppercase">{isRtl ? 'القوة: ضعيفة' : 'Strength: Weak'}</span>
                <div className="w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden"><div className="w-1/3 h-full bg-red-500"></div></div>
              </div>
              <div className="grid grid-cols-2 gap-y-2 text-[10px] text-gray-400 font-bold">
                <div className="flex items-center gap-1 opacity-70"><span>❌</span> {isRtl ? 'حرف كبير' : 'Uppercase'}</div>
                <div className="flex items-center gap-1 opacity-70"><span>❌</span> {isRtl ? '8 أحرف' : '8 Chars'}</div>
                <div className="flex items-center gap-1 opacity-70"><span>❌</span> {isRtl ? 'رمز خاص' : 'One symbol'}</div>
                <div className="flex items-center gap-1 opacity-70"><span>❌</span> {isRtl ? 'رقم واحد' : 'One number'}</div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 mx-1">{isRtl ? 'تأكيد كلمة المرور' : 'Confirm Password'}</label>
              <motion.input whileFocus={focusAnimation} type="password" placeholder="********" className={inputStyle} />
            </div>
          </div>

       
          <div className="pt-4 space-y-6">
            <div className="flex items-start gap-2 px-1">
              <input type="checkbox" className="mt-1 w-4 h-4 rounded border-gray-300 text-[#10b981] accent-[#10b981] cursor-pointer" />
              <p className="text-[11px] text-gray-500 font-medium leading-tight">
                {isRtl ? 'أوافق على سياسة الخصوصية و شروط الخدمة' : 'I agree to Privacy Policy & Terms'}
              </p>
            </div>

            <Link href="/setup">
              <motion.button 
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#10b981] text-white py-4 rounded-xl font-black text-lg shadow-lg shadow-green-100 hover:bg-[#0da371] transition-all"
              >
                {isRtl ? 'إنشاء حساب' : 'Create Account'}
              </motion.button>
            </Link>
          </div>
        </form>

        <div className="mt-8 text-center border-t border-gray-50 pt-6">
          <Link href="/login" className="text-sm text-[#10b981] font-bold hover:underline">
            {isRtl ? 'لديك حساب بالفعل؟ تسجيل الدخول' : 'Already have an account? Login'}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}