import { useRouter } from 'next/router';
import { getKeys } from '@/languages';
import { site } from '@/posts';
import Seo from '@/components/Seo';
import Header from '@/components/Header';
import Scene from '@/components/Scene';
import Presentation from '@/components/Presentation';
import Projects from '@/components/Projects';
import Career from '@/components/Career';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  const { locale } = useRouter();
  const meta = getKeys("meta", locale) as any;

  return (
    <>
      <Seo title={meta.title} description={meta.description} path="" card="home" data={{
        '@type': 'Person', name: 'Caio Nunes', jobTitle: meta.title.split(' | ')[1], image: `${site}/profile.jpg`, url: site, inLanguage: undefined,
        worksFor: { '@type': 'Organization', name: 'Solar Coca-Cola' },
        sameAs: ['https://github.com/caionunespn', 'https://www.linkedin.com/in/caio-nunes-08b51317b/'],
      }} />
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
