import { useLayoutEffect } from 'react';
import { Hero } from '../components/home/Hero';
import { TrustedBy } from '../components/home/TrustedBy';
import { About } from '../components/home/About';
import { HowWeWork } from '../components/home/HowWeWork';
import { Leadership } from '../components/home/Leadership';
import { Services } from '../components/home/Services';
import { Industries } from '../components/home/Industries';
import { WhySHM } from '../components/home/WhySHM';
import { Testimonials } from '../components/home/Testimonials';
import { FAQ } from '../components/home/FAQ';
import { Contact } from '../components/home/Contact';

/**
 * Main Home page component.
 * Aggregates landing page storytelling components.
 */
export function Home() {
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    // Explicitly maintain white theme on the website home page
    const root = window.document.documentElement;
    root.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }, []);

  return (
    <div className="w-full flex flex-col bg-[#F8FAFC] text-[#0B2545] transition-colors duration-300">
      {/* Hero fold with 3D Globe */}
      <Hero />

      {/* Monochrome Enterprise Logo Ticker */}
      <TrustedBy />

      {/* Core corporate profiles */}
      <About />

      {/* How SHM turns problems into working software */}
      <HowWeWork />

      {/* Executive Leadership & Technical Minds */}
      <Leadership />

      {/* Business Solutions capabilities grid */}
      <Services />

      {/* Target B2B Industries Served */}
      <Industries />

      {/* Why Choose SHM Value Grid */}
      <WhySHM />

      {/* Client reviews, FAQs and Contact forms */}
      <Testimonials />
      <FAQ />
      <Contact />
    </div>
  );
}

export default Home;
