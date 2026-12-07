import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsBand } from "@/components/sections/StatsBand";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ShowcaseSection } from "@/components/sections/ShowcaseSection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ShowcaseSection />
        <StatsBand />
        <ProjectsSection />
        <InsightsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
