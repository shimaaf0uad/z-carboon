import Header from "../_component/Header";
import FeaturesGrid from "./FeaturesGrid"; 
import Footer from "../_component/Footer";

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-[#fcfdfd] relative">
            <Header/>
      <div className="pt-20 pb-12"> 
        <FeaturesGrid />
      </div>
      <Footer/>
    </main>
  );
}