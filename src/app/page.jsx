import Navbar from "@/components/Header/Navbar";
import Hero from "@/components/Hero";
import Statistics from "@/components/Statistics";
import AboutPreview from "@/components/AboutPreview";
import Solutions from "@/components/Solutions";
import TTASection from "@/components/TTASection";
import ProcessSection from "@/components/ProcessSection";
import ContactCTA from "@/components/ContactCTA";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Statistics />
        <AboutPreview />
        <Solutions />
        <TTASection />
        <ProcessSection />
        <ContactCTA />
        <GallerySection />
      </main>
<Footer />
      
    </>
  );
}