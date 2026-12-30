import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { About } from "@/components/sections/About";
import { Contacts } from "@/components/sections/Contacts";
import { Documents } from "@/components/sections/Documents";
import { Gallery } from "@/components/sections/Gallery";
import { Groups } from "@/components/sections/Groups";
import { Hero } from "@/components/sections/Hero";
import { Nutrition } from "@/components/sections/Nutrition";
import { ParentsSection } from "@/components/sections/ParentsSection";
import { getGalleryItems } from "@/lib/gallery";

export default function Home() {
  const gallery = getGalleryItems();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Groups />
        <Nutrition />
        <Gallery items={gallery} />
        <ParentsSection />
        <Documents />
        <Contacts />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
