import Header from '@/components/Header';
import Scene from '@/components/Scene';
import Presentation from '@/components/Presentation';
import Projects from '@/components/Projects';
import Career from '@/components/Career';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Scene />
        <Presentation />
        <Projects />
        <Career />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
