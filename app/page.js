import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Belt from '@/components/Belt';
import Trainings from '@/components/Trainings';
import Team from '@/components/Team';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Overlays from '@/components/Overlays';
import Motion from '@/components/Motion';

export default function Home() {
  return (
    <>
      <a href="#about" className="sr-only">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Belt />
        <Trainings />
        <Team />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Overlays />
      <Motion />
    </>
  );
}
