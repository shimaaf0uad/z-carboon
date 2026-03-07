
"use client"; 
import { useState, useEffect } from "react";
import Link from "next/link"; 
import Image from "next/image";
import translations from "../translations";
import { useLanguage } from "./LanguageContext";

export default function Header() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
    

    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [language, isOpen]);

  const t = translations[language] || translations.ar;
  const navItems = [
    { name: t.nav.features, href: "/Features" },
    { name: t.nav.howItWorks, href: "/HowItWorks" },
    { name: t.nav.pricing, href: "/Pricing" },
    { name: t.nav.contact, href: "#Contact" }, 
  ];

  return (
  
    <header className="bg-white shadow-sm fixed top-0 left-0 w-full max-w-full z-50 font-cairo overflow-x-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-2">

          {/* 1. Logo Section  */}
          <Link href="/" className="flex items-center gap-2 shrink-1 min-w-0">
            <Image src="/Logo.jpg" alt="Logo" width={35} height={35} className="rounded-md shrink-0" />
            <span className="text-lg sm:text-xl font-bold text-[#10b981] truncate">
              {t.siteName}
            </span>
          </Link>

          {/* 2. Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 font-medium text-gray-800">
            {navItems.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="relative group text-base xl:text-lg font-bold text-gray-800 transition-all duration-300 hover:text-[#10b981] whitespace-nowrap"
              >
                {item.name}
                <span className={`absolute bottom-[-2px] h-[3px] bg-[#10b981] transition-all duration-300 w-0 group-hover:w-full ${language === "ar" ? "right-0" : "left-0"}`}></span>
              </Link>
            ))}
          </nav>

          {/* 3. Language Switcher & Buttons */}
          <div className="hidden md:flex items-center gap-3 xl:gap-4 shrink-0">
            <button
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
              className="relative flex items-center bg-gray-100 p-1 rounded-full w-14 h-7 border border-gray-200 transition-all hover:border-[#10b981]/50 group"
            >
              <div className={`absolute w-5 h-5 rounded-full bg-white shadow-sm flex items-center justify-center text-[9px] font-black transition-all duration-300 ease-out ${language === 'ar' ? 'left-1 text-[#10b981]' : 'left-8 text-blue-600'}`}>
                {language === 'ar' ? 'ع' : 'EN'}
              </div>
            </button>

            <Link href="/login" className="text-[#10b981] px-3 xl:px-5 py-2 rounded-lg font-bold hover:bg-green-50 transition-all text-xs xl:text-sm border border-[#10b981]">
              {t.login}
            </Link>    
            
            <Link href="/register">
              <button className="bg-[#10b981] text-white px-3 xl:px-5 py-2 rounded-lg font-bold hover:bg-[#059669] transition-all shadow-md text-xs xl:text-sm">
                {t.signUp}
              </button>
            </Link>
          </div>

          {/* 4. Mobile Menu Button */}
          <button className="md:hidden text-gray-700 text-2xl p-2 shrink-0" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* 5. Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-2xl border-t border-gray-50 fixed inset-0 top-16 z-[100] overflow-y-auto">
          <div className="flex flex-col space-y-6 px-6 py-8 text-gray-800 font-bold text-lg">
            
            <div className="flex justify-between items-center py-4 border-b border-gray-100">
               <span className="text-sm text-gray-500">Language / اللغة</span>
               <button onClick={() => { setLanguage(language === 'ar' ? 'en' : 'ar'); setIsOpen(false); }} className="text-[#10b981] text-base font-black border border-[#10b981] px-4 py-1 rounded-lg">
                 {language === 'ar' ? 'English' : 'العربية'}
               </button>
            </div>

            {navItems.map((item, i) => (
              <Link key={i} href={item.href} className="hover:text-[#10b981] transition-colors py-2 border-b border-gray-50" onClick={() => setIsOpen(false)}>
                {item.name}
              </Link>
            ))}
            
            <div className="flex flex-col gap-4 pt-6">
              <Link href="/login" className="w-full text-center py-4 text-[#10b981] font-black border border-[#10b981] rounded-xl" onClick={() => setIsOpen(false)}>
                {t.login}
              </Link>
              <Link href="/register" className="w-full" onClick={() => setIsOpen(false)}>
                <button className="w-full bg-[#10b981] text-white py-4 rounded-xl font-bold shadow-lg">
                  {t.signUp}
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
