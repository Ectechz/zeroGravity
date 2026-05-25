import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ShowcaseSection } from "@/components/sections/ShowcaseSection";
import { CinematicFooter } from "@/components/sections/CinematicFooter";

export default function LandingPage() {
  return (
    <div className="bg-[#020209] min-h-screen">
      <Navbar />
      <main className="flex flex-col gap-[200px] pb-[150px]">
        <HeroSection />
        <ShowcaseSection />
      </main>
      <CinematicFooter />
    </div>
  );
}
