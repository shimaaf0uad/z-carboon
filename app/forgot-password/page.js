"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../_component/LanguageContext"; 
import translations from "../translations";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center px-6 font-cairo" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-10 rounded-[2rem] shadow-2xl shadow-green-900/5 w-full max-w-[450px] border border-gray-50 text-center"
      >
        <h1 className="text-2xl font-black text-gray-900 mb-3">
          {language === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
        </h1>
        <p className="text-gray-400 text-sm mb-8 px-4">
          {language === 'ar' 
            ? 'أدخل عنوان بريدك الإلكتروني لتتلقى رابط إعادة تعيين كلمة المرور' 
            : 'Enter your email address to receive a password reset link'}
        </p>

        <form className="space-y-6 text-right">
  {/* input Email*/}
  <div className="space-y-2">
    <label className={`block text-sm font-bold text-gray-700 ${language === 'ar' ? 'mr-1' : 'ml-1'}`}>
      {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
    </label>
    <motion.input 
      whileFocus={{ scale: 1.01, borderColor: "#10b981" }}
      type="email" 
      placeholder="name@example.com"
      className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 text-black bg-white placeholder-gray-400 focus:bg-white focus:ring-4 focus:ring-[#10b981]/20 outline-none transition-all duration-300 shadow-sm font-bold"
    />
  </div>

  {/* parg*/}
  <p className="text-[11px] text-gray-500 leading-relaxed px-2 font-medium">
    {language === 'ar' 
      ? 'سيتم إرسال رابط لإعادة تعيين كلمة المرور إلى بريدك الإلكتروني المسجل. الرجاء التحقق من صندوق الوارد والبريد غير الهام.'
      : 'A link to reset your password will be sent to your registered email. Please check your inbox and spam folder.'}
  </p>

  {/* Button*/}
  <motion.button 
    whileHover={{ y: -2, scale: 1.01 }}
    whileTap={{ scale: 0.98 }}
    className="w-full bg-[#10b981] text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-green-100 hover:bg-[#0da371] transition-all"
  >
    {language === 'ar' ? 'إرسال رابط إعادة التعيين' : 'Send Reset Link'}
  </motion.button>
</form>

        <div className="mt-8">
          <Link href="/login" className="text-gray-400 font-bold hover:text-[#10b981] transition-all text-sm">
            {language === 'ar' ? 'العودة إلى تسجيل الدخول' : 'Back to Login'}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}