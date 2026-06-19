// src/pages/Home.jsx

import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import MarqueeBanner from "../components/MarqueeBanner";
import Bestsellers from "../components/Bestsellers";
import WhyCookiesSpecial from "../components/WhyCookiesSpecial";
import InstagramSection from "../components/InstagramSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <HeroSection />
      <MarqueeBanner />
      <Bestsellers />
      <WhyCookiesSpecial/>
      <InstagramSection/>
      <Footer/>

    </main>
  );
}