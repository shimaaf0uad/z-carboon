// "use client";

// import { useState } from "react";
// import { motion } from "framer-motion";
// import { useLanguage } from "../_component/LanguageContext"; 
// import Link from "next/link";

// export default function LoginPage() {
//   const { language } = useLanguage();
//   const [showPassword, setShowPassword] = useState(false);

//   return (
//     <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center px-6 font-cairo relative overflow-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      
  
//       <button 
//         onClick={() => window.history.back()}
//         className="absolute top-8 right-8 lg:right-12 flex items-center gap-2 text-gray-400 hover:text-[#10b981] transition-all font-bold group"
//       >
//         <span className="text-sm">{language === 'ar' ? 'السابق' : 'Back'}</span>
//         <span className="group-hover:translate-x-1 transition-transform">
//           {language === 'ar' ? '←' : '→'}
//         </span>
//       </button>

   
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
//         transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], type: "spring", stiffness: 80 }}
//         className="bg-white/80 backdrop-blur-lg p-10 rounded-[2.5rem] shadow-2xl shadow-green-900/5 w-full max-w-[420px] border border-white"
//       >
//         <div className="text-center mb-10">
//           <h1 className="text-3xl font-black text-gray-800 mb-2">
//             {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
//           </h1>
//           <p className="text-gray-400 text-sm font-medium">
//             {language === 'ar' ? 'سجل دخولك لمتابعة لوحة التحكم' : 'Login to access your dashboard'}
//           </p>
//         </div>

//         <form className="space-y-6">
//           <div className="space-y-1.5">
//             <label className="block text-sm font-bold text-gray-700 mr-1">
//               {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
//             </label>
//             <input 
//               type="email" 
//               placeholder="shimo@email.com"
//               className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 text-black bg-white focus:ring-4 focus:ring-[#10b981]/10 outline-none transition-all duration-300 font-bold"
//             />
//           </div>

//           <div className="space-y-1.5">
//             <label className="block text-sm font-bold text-gray-700 mr-1">
//               {language === 'ar' ? 'كلمة المرور' : 'Password'}
//             </label>
//             <div className="relative">
//               <input 
//                 type={showPassword ? "text" : "password"} 
//                 placeholder="*****"
//                 className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 text-black bg-white focus:ring-4 focus:ring-[#10b981]/10 outline-none transition-all duration-300 font-bold"
//               />
//               <button 
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className={`absolute top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#10b981] transition-colors p-2 ${language === 'ar' ? 'left-3' : 'right-3'}`}
//               >
//                 {showPassword ? "👁️‍🗨️" : "👁️"} 
//               </button>
//             </div>
//           </div>

        
//           <motion.button 
//             type="button" 
//             onClick={() => window.location.href = '/setup'} 
//             whileHover={{ y: -2, scale: 1.02 }}
//             whileTap={{ scale: 0.98 }}
//             className="w-full bg-[#10b981] text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-[#10b981]/20 hover:bg-[#0da371] transition-all duration-300"
//           >
//             {language === 'ar' ? 'تسجيل دخول' : 'Login'}
//           </motion.button>
//         </form>

//         <div className="mt-8 pt-6 border-t border-gray-50 flex flex-col gap-4 text-center">
//           <Link href="/forgot-password" size="sm" className="text-sm text-[#10b981] font-bold hover:opacity-80 transition-opacity">
//             {language === 'ar' ? 'هل نسيت كلمة المرور؟' : 'Forgot Password?'}
//           </Link>
//           <Link href="/register" className="text-sm text-gray-400 font-bold hover:text-[#10b981] transition-colors">
//             {language === 'ar' ? 'ليس لديك حساب؟ إنشاء حساب جديد' : "Don't have an account? Sign Up"}
//           </Link>
//         </div>
//       </motion.div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../_component/LanguageContext"; 
import Link from "next/link";

export default function LoginPage() {
  const { language } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);

  // ستايل موحد للتركيز عشان الكود يكون نضيف
  const focusAnimation = { scale: 1.01, borderColor: "#10b981" };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center px-6 font-cairo relative overflow-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      
      {/* ⬅️ زرار "السابق" */}
      <button 
        onClick={() => window.history.back()}
        className="absolute top-8 right-8 lg:right-12 flex items-center gap-2 text-gray-400 hover:text-[#10b981] transition-all font-bold group"
      >
        <span className="text-sm">{language === 'ar' ? 'السابق' : 'Back'}</span>
        <span className="group-hover:translate-x-1 transition-transform">
          {language === 'ar' ? '←' : '→'}
        </span>
      </button>

      {/* 🏠 الكبسولة */}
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

      <motion.div 
        initial={{ opacity: 0, y: -100 }} 
        animate={{ opacity: 1, y: 0 }}    
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], type: "spring", stiffness: 80 }}
        className="bg-white/80 backdrop-blur-lg p-10 rounded-[2.5rem] shadow-2xl shadow-green-900/5 w-full max-w-[420px] border border-white"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-gray-800 mb-2">
            {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
          </h1>
          <p className="text-gray-400 text-sm font-medium">
            {language === 'ar' ? 'سجل دخولك لمتابعة لوحة التحكم' : 'Login to access your dashboard'}
          </p>
        </div>

        <form className="space-y-6">
          {/* Email Address - مع بورد الهفر الذكي */}
          <div className="space-y-1.5 text-right">
            <label className="block text-sm font-bold text-gray-700 mr-1">
              {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
            </label>
            <motion.input 
              whileFocus={focusAnimation} // ⬅️ الهفر الأخضر هنا
              type="email" 
              placeholder="shimo@email.com"
              className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 text-black bg-white focus:bg-white focus:ring-4 focus:ring-[#10b981]/10 outline-none transition-all duration-300 font-bold shadow-sm"
            />
          </div>

          {/* Password - مع بورد الهفر الذكي */}
          <div className="space-y-1.5 text-right">
            <label className="block text-sm font-bold text-gray-700 mr-1">
              {language === 'ar' ? 'كلمة المرور' : 'Password'}
            </label>
            <div className="relative">
              <motion.input 
                whileFocus={focusAnimation} // ⬅️ الهفر الأخضر هنا
                type={showPassword ? "text" : "password"} 
                placeholder="*****"
                className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 text-black bg-white focus:bg-white focus:ring-4 focus:ring-[#10b981]/10 outline-none transition-all duration-300 font-bold shadow-sm"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={`absolute top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#10b981] transition-colors p-2 ${language === 'ar' ? 'left-3' : 'right-3'}`}
              >
                {showPassword ? "👁️‍🗨️" : "👁️"} 
              </button>
            </div>
          </div>

          <motion.button 
            type="button" 
            onClick={() => window.location.href = '/setup'} 
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-[#10b981] text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-[#10b981]/20 hover:bg-[#0da371] transition-all duration-300"
          >
            {language === 'ar' ? 'تسجيل دخول' : 'Login'}
          </motion.button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-50 flex flex-col gap-4 text-center">
          <Link href="/forgot-password" rural className="text-sm text-[#10b981] font-bold hover:opacity-80 transition-opacity">
            {language === 'ar' ? 'هل نسيت كلمة المرور؟' : 'Forgot Password?'}
          </Link>
          <Link href="/register" className="text-sm text-gray-400 font-bold hover:text-[#10b981] transition-colors">
            {language === 'ar' ? 'ليس لديك حساب؟ إنشاء حساب جديد' : "Don't have an account? Sign Up"}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

