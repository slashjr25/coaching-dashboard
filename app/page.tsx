import Navigasi from "../components/ui/navigasi/Navigasi";
import HeroSection from "./hero-section/Hero";
import PrinsipHome from "./prinsip/PrinsipHome";
import MetodeHome from "./metode-pembelajaran/MetodeHome";
import ManfaatHome from "./manfaat/ManfaatHome";
import BuktiRisetHome from "@/components/ui/Footer";

export default function Home() {
  return (
    <>
      <Navigasi />
      <div className="absolute inset-0 -z-10 h-max w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_24px]">
        <HeroSection />
        <PrinsipHome />
        <MetodeHome />
        <ManfaatHome />
        <BuktiRisetHome />
      </div>
    </>
  );
}
