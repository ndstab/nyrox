import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Capabilities from "./components/Capabilities";
import Approach from "./components/Approach";
import Positioning from "./components/Positioning";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import RevealOnScroll from "./components/RevealOnScroll";

export default function Page() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <Capabilities />
      <Approach />
      <Positioning />
      <Contact />
      <Footer />
      <RevealOnScroll />
    </main>
  );
}
