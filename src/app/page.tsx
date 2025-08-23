import Image from "next/image";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import CompanyOverview from "./components/CompanyOverview";
import WhatMakesUsDifferent from "./components/WhatMakesUsDifferent";
import SuccessStories from "./components/SuccessStories";
import CallbackSection from "./components/CallbackSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="bg-black">
      <Navbar/>
      <HeroSection/>
      <CompanyOverview/>
      <WhatMakesUsDifferent/>
      <SuccessStories/>
      <CallbackSection/>
      <Footer/>
    </div>
  );
}
