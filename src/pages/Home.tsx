import { useLayoutEffect, lazy } from 'react';
import { LazySection } from '../components/common/LazySection';
import { Hero } from '../components/home/Hero';
import { TrustedBy } from '../components/home/TrustedBy';
import { About } from '../components/home/About';
import { HowWeWork } from '../components/home/HowWeWork';

// Below-the-fold sections load as separate, non-blocking chunks (keeps the form
// libraries, service media and testimonial code off the critical path).
const Leadership = lazy(() => import('../components/home/Leadership').then((m) => ({ default: m.Leadership })));
const Services = lazy(() => import('../components/home/Services').then((m) => ({ default: m.Services })));
const Industries = lazy(() => import('../components/home/Industries').then((m) => ({ default: m.Industries })));
const WhySHM = lazy(() => import('../components/home/WhySHM').then((m) => ({ default: m.WhySHM })));
const Testimonials = lazy(() => import('../components/home/Testimonials').then((m) => ({ default: m.Testimonials })));
const FAQ = lazy(() => import('../components/home/FAQ').then((m) => ({ default: m.FAQ })));
const Contact = lazy(() => import('../components/home/Contact').then((m) => ({ default: m.Contact })));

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

      {/* Below the fold: each section renders (and downloads its code, images and videos)
          only as it approaches the viewport. Placeholders reserve space so the page doesn't jump. */}
      <LazySection minHeight="900px">
        {/* Executive Leadership & Technical Minds */}
        <Leadership />
      </LazySection>

      <LazySection minHeight="1100px">
        {/* Business Solutions capabilities grid */}
        <Services />
      </LazySection>

      <LazySection minHeight="800px">
        {/* Target B2B Industries Served */}
        <Industries />
      </LazySection>

      <LazySection minHeight="800px">
        {/* Why Choose SHM Value Grid */}
        <WhySHM />
      </LazySection>

      <LazySection minHeight="700px">
        <Testimonials />
      </LazySection>

      <LazySection minHeight="700px">
        <FAQ />
      </LazySection>

      {/* #contact anchor is kept on the placeholder for the hero's "Request Proposal" button */}
      <LazySection minHeight="900px" id="contact">
        <Contact />
      </LazySection>
    </div>
  );
}

export default Home;
