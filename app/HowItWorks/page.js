import Header from "../_component/Header.jsx";
import HowItWorks from "../HowItWorks/AboutSection.jsx";
import Footer from "../_component/Footer.jsx";

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-[#fcfdfd] relative">
    <Header/>
      <div className="pt-20 pb-12"> 
      <HowItWorks/>
      </div>
     <Footer/>
    </main>
  );
}