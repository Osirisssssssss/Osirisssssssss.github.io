import Hero from "@/components/hero/Hero";
import About from "@/components/sections/About";
import ResearchSection from "@/components/sections/Research";
import PublicationsSection from "@/components/sections/Publications";
import CVSection from "@/components/sections/CV";
import ContactSection from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="flex flex-col gap-20 py-8">
      <Hero />
      <About />
      <ResearchSection />
      <PublicationsSection />
      <CVSection />
      <ContactSection />
    </div>
  );
}
