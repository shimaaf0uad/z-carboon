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
  }, [language]);

  const t = translations[language] || translations.ar;

  // Nav items with correct IDs for smooth scrolling
  const navItems = [
    { name: t.nav.features, href: "#Features" },
    { name: t.nav.howItWorks, href: "#howItWorks" },
    { name: t.nav.pricing, href: "#pricing" },
    { name: t.nav.contact, href: "#contact" }, 
  ];

  return (
    <header className="bg-white shadow-sm fixed w-full z-50 font-cairo">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* 1. Logo Section */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image src="/Logo.jpg" alt="Logo" width={40} height={40} className="rounded-md" />
            <span className="text-xl font-bold text-[#10b981]">{t.siteName}</span>
          </Link>

          {/* 2. Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-lg font-medium text-gray-800">
            {navItems.map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="relative group text-lg font-bold text-gray-800 transition-all duration-300 hover:text-[#10b981]"
              >
                {item.name}
                <span
                  className={`absolute bottom-[-2px] h-[3px] bg-[#10b981] transition-all duration-300 w-0 group-hover:w-full 
                  ${language === "ar" ? "right-0" : "left-0"}`}
                ></span>
              </a>
            ))}
          </nav>

          {/* 3. Language Switcher & Buttons */}
          <div className="hidden md:flex items-center gap-4">
            
            {/* Minimalist Language Toggle Switch */}
            <button
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
              className="relative flex items-center bg-gray-100 p-1 rounded-full w-16 h-8 border border-gray-200 transition-all hover:border-[#10b981]/50 group"
            >
              <div 
                className={`absolute w-6 h-6 rounded-full bg-white shadow-sm flex items-center justify-center text-[10px] font-black transition-all duration-300 ease-out ${
                  language === 'ar' ? 'left-1 text-[#10b981]' : 'left-9 text-blue-600'
                }`}
              >
                {language === 'ar' ? 'ع' : 'EN'}
              </div>
            </button>

            {/* Login Button */}
            <Link 
              href="/login" 
              className="bg-transparent border border-[#10b981] text-[#10b981] px-5 py-2 rounded-lg font-bold hover:bg-green-50 transition-all text-sm"
            >
              {t.login}
            </Link>     
            
            {/* Register Button */}
            <Link href="/register">
              <button className="bg-[#10b981] text-white px-5 py-2 rounded-lg font-bold hover:bg-[#059669] transition-all shadow-md shadow-green-100 text-sm">
                {t.signUp}
              </button>
            </Link>
          </div>

          {/* 4. Mobile Menu Button */}
          <button className="md:hidden text-gray-700 text-2xl p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* 5. Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-2xl border-t border-gray-50 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-4 px-6 py-6 text-gray-800 font-bold text-lg">
            
            {/* Language Switch for Mobile */}
            <div className="flex justify-between items-center py-2 border-b border-gray-50">
               <span className="text-sm text-gray-500">Language / اللغة</span>
               <button 
                onClick={() => { setLanguage(language === 'ar' ? 'en' : 'ar'); setIsOpen(false); }}
                className="text-[#10b981] text-sm font-black"
               >
                 {language === 'ar' ? 'English' : 'العربية'}
               </button>
            </div>

            {navItems.map((item, i) => (
              <a 
                key={i} 
                href={item.href} 
                className="hover:text-[#10b981] transition-colors py-1" 
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            
            <hr className="border-gray-50" />
            
            <Link 
              href="/login" 
              className="py-2 text-[#10b981] font-black" 
              onClick={() => setIsOpen(false)}
            >
              {t.login}
            </Link>
            
            <Link href="/register" className="w-full" onClick={() => setIsOpen(false)}>
              <button className="w-full bg-[#10b981] text-white py-3 rounded-xl font-bold hover:bg-[#059669] transition-all">
                {t.signUp}
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>

  );
}