import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Work from '../components/Work';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#04050a] to-[#070712] dark:from-[#07070b] dark:to-[#05050a]">
      <Navbar />
      <main className="pt-24 theme-transition">
        <Hero />
        <div className="section-max px-6">
          <About />
          <Work />
          <Projects />
          <Skills />
          <Contact />
        </div>
        <Footer />
      </main>
    </div>
  );
}
