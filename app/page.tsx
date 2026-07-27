import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import Updates from "@/components/Updates";
import About from "@/components/About";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#131313] flex flex-col overflow-x-hidden">
      {/* Sticky header navigation */}
      <Nav />

      {/* Main long scrolling sections */}
      <main className="flex-1 flex flex-col">
        {/* Full-bleed parallax Hero landing */}
        <Hero />
        
        {/* Word staggered manifesto */}
        <Intro />

        {/* Portfolio Showcase list */}
        <Work />

        {/* Services capabilities rows */}
        <Services />

        {/* Connection pipeline timeline */}
        <Process />

        {/* Operational logs / ticker */}
        <Updates />

        {/* Bio / designer coordinates */}
        <About />

        {/* Minimal Underlined Contact Request */}
        <ContactForm />
      </main>

      {/* Tidy credits layout */}
      <Footer />
    </div>
  );
}
