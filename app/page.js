import CockpitGate from '@/components/CockpitGate';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <CockpitGate />
      <Header />
      <main className="wrap">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Education />
      </main>
      <Contact />
    </>
  );
}
