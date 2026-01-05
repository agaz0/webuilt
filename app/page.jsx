import Hero from "@/components/Hero";
import Problems from "@/components/Problems";
import Process from "@/components/Process";
import TechStack from "@/components/TechStack";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Problems />
      <Process />
      <TechStack />
      <Portfolio />
      <Contact />
    </main>
  );
}
