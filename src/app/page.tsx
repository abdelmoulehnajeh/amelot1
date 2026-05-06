import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BuildingPresentation from "@/components/BuildingPresentation";
import AboutSection from "@/components/AboutSection";
import BlogSection from "@/components/BlogSection";
import MembersSection from "@/components/MembersSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <BuildingPresentation />
      <AboutSection />
      <BlogSection />
      <MembersSection />
      <Footer />
    </main>
  );
}
