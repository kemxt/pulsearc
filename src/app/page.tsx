import { LangProvider } from "@/lib/LangContext";
import Navbar    from "@/components/Navbar";
import Hero      from "@/components/Hero";
import Services  from "@/components/Services";
import Work      from "@/components/Work";
import TechStack from "@/components/TechStack";
import About     from "@/components/About";
import Contact   from "@/components/Contact";
import Footer    from "@/components/Footer";

export default function Home() {
  return (
    <LangProvider>
      <main className="min-h-screen bg-[#000000] text-[#f5f5f7]">
        <Navbar />
        <Hero />
        <Services />
        <Work />
        <TechStack />
        <About />
        <Contact />
        <Footer />
      </main>
    </LangProvider>
  );
}
