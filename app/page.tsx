import { Navbar } from "@/components/shared/Navbar";
import { MobileNav } from "@/components/shared/MobileNav";
import { Footer } from "@/components/shared/Footer";
import { Hero } from "@/components/sections/Hero";
import { IntroStrip } from "@/components/sections/IntroStrip";
import { SignatureCarousel } from "@/components/sections/SignatureCarousel";
import { HidangExperience } from "@/components/sections/HidangExperience";
import { VisitUs } from "@/components/sections/VisitUs";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <MobileNav />
      <main>
        <Hero />
        <IntroStrip />
        <SignatureCarousel />
        <HidangExperience />
        <VisitUs />
      </main>
      <Footer />
    </>
  );
}
