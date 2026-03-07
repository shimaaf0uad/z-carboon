import Header from "../_component/Header";
import Pricing from "../Pricing/Pricing";
import Footer from "../_component/Footer";
export default function Pricingpage() {
  return (
    <main className="min-h-screen bg-[#fcfdfd] relative">
          <Header/>

  
      <div className="pt-20 pb-12"> 
    
    <Pricing/>
      </div>
      <Footer/>
    </main>
  );
}