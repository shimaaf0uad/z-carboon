"use client";

import { createContext, useContext, useState, useEffect } from "react";


const LanguageContext = createContext();


export function LanguageProvider({ children }) {

  const [language, setLanguage] = useState("ar");


  useEffect(() => {
    if (typeof window !== "undefined") {
      const dir = language === "ar" ? "rtl" : "ltr";
      document.documentElement.dir = dir;
      document.documentElement.lang = language;
    }
  }, [language]);

  return (
  
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};