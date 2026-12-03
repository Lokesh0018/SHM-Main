import { useLayoutEffect, lazy, Suspense } from 'react';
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

/** Lightweight placeholder while lower sections stream in; keeps the #contact anchor available. */
function SectionsFallback() {
  return (
    <div aria-hidden="true" className="min-h-[100vh] w-full">
      <section id="contact" className="min-h-[60vh]" />
    </div>
  );
}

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

      <Suspense fallback={<SectionsFallback />}>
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
      </Suspense>
    </div>
  );
}

export default Home;
