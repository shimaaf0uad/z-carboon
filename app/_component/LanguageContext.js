"use client";

import { createContext, useContext, useState, useEffect } from "react";

// 1. إنشاء السياق (Context)
const LanguageContext = createContext();

// 2. المكون المسؤول عن توزيع اللغة (Provider)
export function LanguageProvider({ children }) {
  // الحالة الأساسية هي العربي
  const [language, setLanguage] = useState("ar");

  // تغيير خصائص الـ HTML تلقائياً (اللغة والاتجاه) بمجرد تغيير الحالة
  useEffect(() => {
    if (typeof window !== "undefined") {
      const dir = language === "ar" ? "rtl" : "ltr";
      document.documentElement.dir = dir;
      document.documentElement.lang = language;
    }
  }, [language]);

  return (
    // نرسل اللغة ودالة التغيير لكل المكونات الموجودة داخل Provider
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

// 3. دالة سهلة (Hook) لاستخدام اللغة في أي مكون (مثل الهيدر أو الهيرو)
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};