"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../_component/LanguageContext"; 
import translations from "../translations";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center px-6 font-cairo relative overflow-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      
      {/* ⬅️ زرار "السابق" الشفاف (فوق بعيد عن الزحمة) */}
      <button 
        onClick={() => window.history.back()}
        className="absolute top-8 right-8 lg:right-12 flex items-center gap-2 text-gray-400 hover:text-[#10b981] transition-all font-bold group"
      >
        <span className="text-sm">{language === 'ar' ? 'السابق' : 'Back'}</span>
        <span className="group-hover:translate-x-1 transition-transform">
          {language === 'ar' ? '←' : '→'}
        </span>
      </button>

      {/* 🏠 الكبسولة (الصفحة الرئيسية) - ثابتة تحت على الشمال */}
      <div className="fixed bottom-8 left-8 z-[99999]">
        <Link 
          href="/" 
          className="flex items-center gap-3 bg-white border border-gray-100 px-4 py-2 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 group hover:-translate-y-1"
        >
          <div className="w-8 h-8 bg-[#10b981] text-white rounded-full flex items-center justify-center group-hover:bg-[#0da371] transition-colors shadow-sm shadow-green-200">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className={`w-4 h-4 ${language === 'ar' ? 'rotate-180' : ''}`}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
          </div>
          <span className="text-sm font-bold text-gray-600 group-hover:text-[#10b981]">
            {language === 'ar' ? 'الصفحة الرئيسية' : 'Home Page'}
          </span>
        </Link>
      </div>

      {/* 📦 الكارت الرئيسي مع أنيميشن النزول من فوق */}
      <motion.div 
        initial={{ opacity: 0, y: -100 }} 
        animate={{ opacity: 1, y: 0 }}    
        transition={{ 
          duration: 0.8, 
          ease: [0.22, 1, 0.36, 1], 
          type: "spring",
          stiffness: 80 
        }}
        className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-green-900/5 w-full max-w-[450px] border border-white text-center relative z-10"
      >
        <h1 className="text-2xl font-black text-gray-900 mb-3">
          {language === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
        </h1>
        <p className="text-gray-400 text-sm mb-8 px-4 font-medium leading-relaxed">
          {language === 'ar' 
            ? 'أدخل عنوان بريدك الإلكتروني لتتلقى رابط إعادة تعيين كلمة المرور' 
            : 'Enter your email address to receive a password reset link'}
        </p>

        <form className="space-y-6">
          {/* Email Input */}
          <div className="space-y-2 text-right">
            <label className={`block text-sm font-bold text-gray-700 ${language === 'ar' ? 'mr-1' : 'ml-1'}`}>
              {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
            </label>
            <motion.input 
              whileFocus={{ scale: 1.01, borderColor: "#10b981" }}
              type="email" 
              placeholder="name@example.com"
              className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 text-black bg-white placeholder-gray-400 focus:bg-white focus:ring-4 focus:ring-[#10b981]/10 outline-none transition-all duration-300 shadow-sm font-bold"
            />
          </div>

          {/* Alert Box المصغر */}
          <div className="bg-gray-50/80 p-4 rounded-2xl border border-gray-100">
            <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
              {language === 'ar' 
                ? 'سيتم إرسال رابط إعادة التعيين إلى بريدك المسجل. يرجى التحقق من صندوق الوارد.'
                : 'A reset link will be sent to your email. Please check your inbox.'}
            </p>
          </div>

          {/* Submit Button */}
          <motion.button 
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            className="w-full bg-[#10b981] text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-[#10b981]/10 hover:bg-[#0da371] transition-all duration-300"
          >
            {language === 'ar' ? 'إرسال الرابط' : 'Send Reset Link'}
          </motion.button>
        </form>

        <div className="mt-8 border-t border-gray-50 pt-6">
          <Link href="/login" className="text-gray-400 font-bold hover:text-[#10b981] transition-colors text-sm flex items-center justify-center gap-2 group">
            <span className="group-hover:-translate-x-1 transition-transform">
                {language === 'ar' ? '←' : '→'}
            </span>
            <span>{language === 'ar' ? 'العودة لتسجيل الدخول' : 'Back to Login'}</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
  }
// "use client";

// import { motion } from "framer-motion";
// import { useLanguage } from "../_component/LanguageContext"; 
// import translations from "../translations";
// import Link from "next/link";

// export default function ForgotPasswordPage() {
//   const { language } = useLanguage();

//   return (
//     <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center px-6 font-cairo relative overflow-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      
     
//       <div className="fixed bottom-8 left-8 z-[99999]">
//         <Link 
//           href="/" 
//           className="flex items-center gap-3 bg-white border border-gray-100 px-4 py-2 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 group hover:-translate-y-1"
//         >
//           <div className="w-8 h-8 bg-[#10b981] text-white rounded-full flex items-center justify-center group-hover:bg-[#0da371] transition-colors shadow-sm shadow-green-200">
//             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className={`w-4 h-4 ${language === 'ar' ? 'rotate-180' : ''}`}>
//               <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
//             </svg>
//           </div>
//           <span className="text-sm font-bold text-gray-600 group-hover:text-[#10b981]">
//             {language === 'ar' ? 'الصفحة الرئيسية' : 'Home Page'}
//           </span>
//         </Link>
//       </div>

  
//       <motion.div 
//         initial={{ opacity: 0, y: -100 }} 
//         animate={{ opacity: 1, y: 0 }}    
//         transition={{ 
//           duration: 0.8, 
//           ease: [0.22, 1, 0.36, 1], 
//           type: "spring",
//           stiffness: 80 
//         }}
//         className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-green-900/5 w-full max-w-[450px] border border-white text-center relative z-10"
//       >
     
        
//         <h1 className="text-2xl font-black text-gray-900 mb-3">
//           {language === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
//         </h1>
//         <p className="text-gray-400 text-sm mb-8 px-4 font-medium leading-relaxed">
//           {language === 'ar' 
//             ? 'أدخل عنوان بريدك الإلكتروني لتتلقى رابط إعادة تعيين كلمة المرور' 
//             : 'Enter your email address to receive a password reset link'}
//         </p>

//         <form className="space-y-6">
//           {/* Email Input */}
//           <div className="space-y-2 text-right">
//             <label className={`block text-sm font-bold text-gray-700 ${language === 'ar' ? 'mr-1' : 'ml-1'}`}>
//               {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
//             </label>
//             <motion.input 
//               whileFocus={{ scale: 1.01, borderColor: "#10b981" }}
//               type="email" 
//               placeholder="name@example.com"
//               className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 text-black bg-white placeholder-gray-400 focus:bg-white focus:ring-4 focus:ring-[#10b981]/10 outline-none transition-all duration-300 shadow-sm font-bold"
//             />
//           </div>

        
//           <div className="bg-gray-50/80 p-4 rounded-2xl border border-gray-100">
//             <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
//               {language === 'ar' 
//                 ? 'سيتم إرسال رابط إعادة التعيين إلى بريدك المسجل. يرجى التحقق من صندوق الوارد.'
//                 : 'A reset link will be sent to your email. Please check your inbox.'}
//             </p>
//           </div>

//           {/* Submit Button */}
//           <motion.button 
//             whileHover={{ y: -2, scale: 1.02 }}
//             whileTap={{ scale: 0.98 }}
//             type="button"
//             className="w-full bg-[#10b981] text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-[#10b981]/10 hover:bg-[#0da371] transition-all duration-300"
//           >
//             {language === 'ar' ? 'إرسال الرابط' : 'Send Reset Link'}
//           </motion.button>
//         </form>

//         <div className="mt-8 border-t border-gray-50 pt-6">
//           <Link href="/login" className="text-gray-400 font-bold hover:text-[#10b981] transition-colors text-sm flex items-center justify-center gap-2 group">
//             <span className="group-hover:-translate-x-1 transition-transform">
//                 {language === 'ar' ? '←' : '→'}
//             </span>
//             <span>{language === 'ar' ? 'العودة لتسجيل الدخول' : 'Back to Login'}</span>
//           </Link>
//         </div>
//       </motion.div>
//     </div>
//   );
// 