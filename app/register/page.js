
"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../_component/LanguageContext"; 
import Link from "next/link";

export default function RegisterPage() {
  const { language } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
   const inputStyle = "w-full px-5 py-3.5 rounded-xl border-2 border-gray-100 text-black bg-white placeholder-gray-400 focus:bg-white focus:ring-4 focus:ring-[#10b981]/20 outline-none transition-all duration-300 shadow-sm font-bold";
const focusAnimation = { scale: 1.01, borderColor: "#10b981" };
  return (

  < div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-6 font-cairo" dir={language === 'ar' ? 'rtl' : 'ltr'}>
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}

    className="w-full max-w-[500px] bg-white p-8 rounded-[2rem] shadow-2xl shadow-green-900/10 border border-white"
  >
        {/* heading*/}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {language === 'ar' ? 'إنشاء حساب جديد' : 'Create New Account'}
          </h1>
          <p className="text-gray-500 text-sm">
            {language === 'ar' ? 'سجل بيانات شركتك وابدأ رحلة الاستدامة الآن' : 'Register your company and start sustainability now'}
          </p>
        </div>

        <form className="space-y-8">
          {/*input Company Information */}
       <div className="space-y-5">
  <h2 className="text-center font-bold text-gray-800 text-lg">
    {language === 'ar' ? 'معلومات الشركة' : 'Company Information'}
  </h2>

  {/* input Company Name*/}
  <div className="space-y-2">
    <label className="text-sm font-bold text-gray-700 mr-1">
      {language === 'ar' ? 'اسم الشركة' : 'Company Name'}
    </label>
    <motion.input 
      whileFocus={{ scale: 1.01, borderColor: "#10b981" }}
      type="text" 
      placeholder={language === 'ar' ? 'ادخل اسم شركتك' : 'Enter company name'} 
      className="w-full px-5 py-3.5 rounded-xl border-2 border-gray-100 text-black bg-white placeholder-gray-400 focus:bg-white focus:ring-4 focus:ring-[#10b981]/20 outline-none transition-all duration-300 shadow-sm font-bold"
    />
  </div>

  {/* input Employees*/}
  <div className="space-y-2">
    <label className="text-sm font-bold text-gray-700 mr-1">
      {language === 'ar' ? 'عدد الموظفين' : 'Employees'}
    </label>
    <motion.input 
      whileFocus={{ scale: 1.01, borderColor: "#10b981" }}
      type="number" 
      placeholder={language === 'ar' ? 'ادخل عدد الموظفين' : 'Number of employees'} 
      className="w-full px-5 py-3.5 rounded-xl border-2 border-gray-100 text-black bg-white placeholder-gray-400 focus:bg-white focus:ring-4 focus:ring-[#10b981]/20 outline-none transition-all duration-300 shadow-sm font-bold"
    />
  </div>

  {/* input Sector*/}
  <div className="space-y-2">
    <label className="text-sm font-bold text-gray-700 mr-1">
      {language === 'ar' ? 'مجال العمل' : 'Sector'}
    </label>
    <motion.input 
      whileFocus={{ scale: 1.01, borderColor: "#10b981" }}
      type="text" 
      placeholder={language === 'ar' ? 'مثال: تصنيع، خدمات مالية' : 'Example: Manufacturing'} 
      className="w-full px-5 py-3.5 rounded-xl border-2 border-gray-100 text-black bg-white placeholder-gray-400 focus:bg-white focus:ring-4 focus:ring-[#10b981]/20 outline-none transition-all duration-300 shadow-sm font-bold"
    />
  </div>
</div>

          {/* Credentials*/}
       <div className="space-y-5 pt-4">
  <h2 className="text-center font-bold text-gray-800 text-lg">
    {language === 'ar' ? 'بيانات الاعتماد' : 'Credentials'}
  </h2>

  {/* Work Email*/}
  <div className="space-y-1.5">
    <label className="block text-sm font-bold text-gray-700 mr-1">
      {language === 'ar' ? 'البريد الإلكتروني للعمل' : 'Work Email'}
    </label>
    <motion.input 
      whileFocus={{ scale: 1.01, borderColor: "#10b981" }}
      type="email" 
      placeholder="name@company.com"
      className="w-full px-5 py-3.5 rounded-xl border-2 border-gray-100 text-black bg-white placeholder-gray-400 focus:bg-white focus:ring-4 focus:ring-[#10b981]/20 outline-none transition-all duration-300 shadow-sm font-bold"
    />
  </div>

  {/* Password*/}
  <div className="space-y-2 relative">
    <label className="text-sm font-bold text-gray-700 mr-1">
      {language === 'ar' ? 'كلمة المرور' : 'Password'}
    </label>
    <div className="relative">
      <motion.input 
        whileFocus={{ scale: 1.01, borderColor: "#10b981" }}
        type={showPassword ? "text" : "password"} 
        placeholder="********" 
        className="w-full px-5 py-3.5 rounded-xl border-2 border-gray-100 text-black bg-white placeholder-gray-400 focus:bg-white focus:ring-4 focus:ring-[#10b981]/20 outline-none transition-all duration-300 shadow-sm font-bold"
      />
      <button 
        type="button" 
        onClick={() => setShowPassword(!showPassword)} 
        className={`absolute top-1/2 -translate-y-1/2 text-gray-400 ${language === 'ar' ? 'left-4' : 'right-4'}`}
      >
        {showPassword ? "👁️‍🗨️" : "👁️"}
      </button>
    </div>
  </div>

  {/* Password Strength*/}
  <div className="pt-2 bg-gray-50/50 p-3 rounded-xl border border-gray-100">
    <div className="flex justify-between items-center mb-3 px-1">
      <span className="text-xs text-red-500 font-bold">
        {language === 'ar' ? 'قوة كلمة المرور: ضعيفة' : 'Password Strength: Weak'}
      </span>
      <div className="w-20 h-1.5 bg-gray-200 rounded-full flex">
        <div className="w-1/3 h-full bg-red-500 rounded-full"></div>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-y-2 text-[11px] text-gray-500 px-1">
      <div className="flex items-center gap-1">
        <span className="text-red-500 border border-red-500 rounded-full w-3.5 h-3.5 flex items-center justify-center text-[8px] font-black">X</span>
        {language === 'ar' ? 'حرف كبير واحد' : 'One uppercase'}
      </div>
      <div className="flex items-center gap-1">
        <span className="text-red-500 border border-red-500 rounded-full w-3.5 h-3.5 flex items-center justify-center text-[8px] font-black">X</span>
        {language === 'ar' ? 'أحرف على الأقل 8' : 'Min 8 chars'}
      </div>
      <div className="flex items-center gap-1">
        <span className="text-red-500 border border-red-500 rounded-full w-3.5 h-3.5 flex items-center justify-center text-[8px] font-black">X</span>
        {language === 'ar' ? 'رمز واحد' : 'One symbol'}
      </div>
      <div className="flex items-center gap-1">
        <span className="text-red-500 border border-red-500 rounded-full w-3.5 h-3.5 flex items-center justify-center text-[8px] font-black">X</span>
        {language === 'ar' ? 'رقم واحد' : 'One number'}
      </div>
    </div>
  </div>

  {/*Confirm Password */}
  <div className="space-y-1.5 pt-2">
    <label className="text-sm font-bold text-gray-700 mr-1">
      {language === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password'}
    </label>
    <motion.input 
      whileFocus={{ scale: 1.01, borderColor: "#10b981" }}
      type="password" 
      placeholder="********" 
      className="w-full px-5 py-3.5 rounded-xl border-2 border-gray-100 text-black bg-white placeholder-gray-400 focus:bg-white focus:ring-4 focus:ring-[#10b981]/20 outline-none transition-all duration-300 shadow-sm font-bold"
    />
  </div>
</div>

{/* الموافقة على الشروط */}
<div className="flex items-center gap-2 mt-6 px-1">
  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#10b981] focus:ring-[#10b981] accent-[#10b981] cursor-pointer" />
  <p className="text-xs text-gray-500 font-medium leading-none">
    {language === 'ar' ? 'أوافق على سياسة الخصوصية و شروط الخدمة' : 'I agree to Privacy Policy & Terms'}
  </p>
</div>    

<Link href="/setup">
  <button className="w-full bg-[#10b981] text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-green-100 hover:bg-[#0da371] transition-all">
    {language === 'ar' ? 'إنشاء حساب' : 'Create Account'}
  </button>
</Link>

        </form>

        <div className="mt-8 text-center">
          <Link href="/login" className="text-sm text-[#10b981] font-bold hover:underline">
            {language === 'ar' ? 'تسجيل الدخول لدي حساب بالفعل؟' : 'Already have an account? Login'}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
