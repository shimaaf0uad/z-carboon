"use client";

import { useState, useEffect } from "react";
import Header from "./_component/Header";
import Hero from "./_component/Hero";
import AboutSection from "./HowItWorks/AboutSection";
import FeaturesGrid from "./Features/FeaturesGrid";
import AIInsights  from "./_component/AIInsights ";
import ESGCompliance from "./_component/ESGCompliance";
import Testimonials from "./_component/Testimonials";
import Pricing from "./Pricing/Pricing";
import  Footer from "./_component/Footer";

export default function HomePage() {
// Arabic
  const [language, setLanguage] = useState("ar");

  // Rtl-ltr
  useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);

  return (
    <>
    
      <Header language={language} setLanguage={setLanguage} />
      
      <main>
        <Hero language={language} />
        <AboutSection/>
          <FeaturesGrid />
        <AIInsights />
        <ESGCompliance/>
        <Testimonials />
        <Pricing/>
        <Footer/>
      </main>
    </>
  );
}