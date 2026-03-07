
"use client";

import Typewriter from "typewriter-effect";
import translations from "../translations";
import { useLanguage } from "./LanguageContext";

export default function Hero() {
  const { language } = useLanguage();
  const t = translations[language] || translations.ar;

  return (
   
    <section className="relative w-full bg-gray-50 pt-32 pb-20 font-cairo overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <br/>

        <h1 className="text-3xl md:text-5xl lg:text-5xl font-black text-gray-900 mb-6 leading-[1.2] max-w-4xl mx-auto break-words">
          {t.hero.title}
        </h1>
        
        <div className="text-lg md:text-2xl text-gray-700 mb-10 min-h-[60px] md:min-h-[40px] font-medium px-2">
          <Typewriter
            key={language}
            options={{
              strings: [t.hero.subtitle1, t.hero.subtitle2, t.hero.subtitle3],
              autoStart: true,
              loop: true,
              delay: 50,
            }}
          />
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 px-4">
          <button className="w-full sm:w-auto bg-[#10b981] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#059669] hover:scale-105 transition-all shadow-lg shadow-green-100 active:scale-95">
            {t.hero.button1}
          </button>

          <button className="w-full sm:w-auto bg-transparent border-2 border-[#10b981] text-gray-900 px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:bg-green-50 hover:scale-105 active:scale-95">
            {t.hero.button2}
          </button>
        </div>
      </div>
    </section>
  );
}