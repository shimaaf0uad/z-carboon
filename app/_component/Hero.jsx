"use client";

import Typewriter from "typewriter-effect";
import translations from "../translations";
import { useLanguage } from "./LanguageContext";

export default function Hero() {
  const { language } = useLanguage();
  const t = translations[language] || translations.ar;

  return (
    <section className="relative w-full bg-gray-50 pt-32 pb-20 font-cairo">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <br/>
        <h1 className="text-4xl md:text-4xl font-black text-gray-900 mb-6 whitespace-pre-line leading-tight">
          {t.hero.title}
        </h1>
        <br/>
        <div className="text-xl md:text-2xl text-gray-700 mb-10 min-h-[40px] font-medium">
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
        <br/>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {/*button*/}
          <button className="bg-[#10b981] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#059669] hover:scale-105 transition-all shadow-lg shadow-green-100">
            {t.hero.button1}
          </button>

     {/*  button*/}
          <button className="bg-transparent border-2 border-[#10b981] text-gray-900 px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:bg-green-50 hover:scale-105 active:scale-95">
            {t.hero.button2}
          </button>
        </div>
      </div>
    </section>
  );
}