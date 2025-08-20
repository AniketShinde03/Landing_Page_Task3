import Image from "next/image";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import CompanyOverview from "./components/CompanyOverview";

export default function Home() {
  return (
    <div className="bg-black">
      <Navbar/>
      <HeroSection/>
      <CompanyOverview/>
    </div>
  );
}
