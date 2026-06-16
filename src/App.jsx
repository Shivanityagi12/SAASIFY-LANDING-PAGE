import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonial";
import Pricing from "./components/Pricing";
import Faq from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer"

function App() {
  return (
    <>
      <Navbar />
      <Hero/>
       <TrustedBy />
       <HowItWorks />
      <Features/>
      
       <Stats/>
       <Testimonials/>
       <Pricing/>
       <Faq/>
       <CTA/>
       <Footer/>

    </>
  );
}

export default App;
