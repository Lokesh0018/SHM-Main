import { useParams, useNavigate, Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import productSeo from '../data/productSeo.json';
import {
  ArrowLeft,
  CheckCircle2,
  ScanFace,
  Users,
  GraduationCap,
  HeartPulse,
  Layers,
  ChevronRight,
  ShieldCheck,
  Check,
  Cpu,
  Building2,
  Globe,
  Briefcase,
  Box,
  Smartphone,
  Receipt,
  UtensilsCrossed,
  Wrench,
  ScanLine,
  ScanEye,
  Info
} from 'lucide-react';
import { productsData, type ProductData } from '../data/productsData';
import { ControlledServiceGif } from '../components/ui/ControlledServiceGif';

// Helper to render product icon
function getProductIcon(iconName: ProductData['iconName']) {
  switch (iconName) {
    case 'cctv':
      return <ScanFace size={24} className="text-brand" />;
    case 'hrms':
      return <Users size={24} className="text-[#3fa9dd]" />;
    case 'school':
      return <GraduationCap size={24} className="text-[#8b5cf6]" />;
    case 'hospital':
      return <HeartPulse size={24} className="text-[#10B981]" />;
    case 'web':
      return <Globe size={24} className="text-brand" />;
    case 'portfolio':
      return <Briefcase size={24} className="text-brand" />;
    case '3d':
      return <Box size={24} className="text-brand" />;
    case 'mobile':
      return <Smartphone size={24} className="text-brand" />;
    case 'billing':
      return <Receipt size={24} className="text-brand" />;
    case 'restaurant':
      return <UtensilsCrossed size={24} className="text-[#10B981]" />;
    case 'maintenance':
      return <Wrench size={24} className="text-brand" />;
    case 'scanner':
      return <ScanLine size={24} className="text-brand" />;
    case 'detection':
      return <ScanEye size={24} className="text-brand" />;
    default:
      return <Cpu size={24} className="text-brand" />;
  }
}

import { HrmsProductView } from '../components/products/HrmsProductView';
import { AiCctvProductView } from '../components/products/AiCctvProductView';

/**
 * Dedicated Product Detail Page (/products/:productId)
 */
export function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();

  // Match by slug, id, or common alias
  const product = productsData.find(
    p =>
      p.slug === productId ||
      p.id === productId ||
      (productId === 'shm-hrms' && (p.id === 'hrms' || p.slug === 'hrms')) ||
      (productId === 'ai-cctv' && p.id === 'ai-cctv-attendance') ||
      (productId === 'school' && p.id === 'school-management') ||
      (productId === 'hospital' && p.id === 'hospital-management')
  ) || productsData[0];

  // Page title/description from the product (must run before the early returns below)
  usePageMeta(
    (productSeo as Record<string, { title: string; description: string }>)[product.slug] ??
      { title: `${product.name} | SHM Technologies`, description: product.tagline },
    `/products/${product.slug}`
  );

  // For AI CCTV Attendance System, render the dedicated premium enterprise showcase
  if (product.id === 'ai-cctv-attendance') {
    return <AiCctvProductView product={product} />;
  }

  // For HRMS, render the dedicated premium enterprise showcase
  if (product.id === 'hrms') {
    return <HrmsProductView product={product} />;
  }

  return (
    <div className="w-full flex flex-col pt-16 sm:pt-20 bg-background transition-colors duration-300">
      
      {/* ========================================================================= */}
      {/* 1. PRODUCT DETAIL HERO BANNER                                             */}
      {/* ========================================================================= */}
      <section className="relative w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-navy text-white overflow-hidden">
        {/* Background Radial Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(0,168,232,0.22)_0%,_transparent_65%)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto w-full relative z-10 text-left">
          
          {/* Breadcrumb Back Link */}
          <div className="mb-6">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs font-orbitron font-extrabold uppercase tracking-wider text-brand hover:text-white transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to All Products</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Header Column */}
            <div className="lg:col-span-7 flex flex-col items-start">
              
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="px-3 py-1 rounded-full bg-slate-900/90 text-white text-[11px] font-orbitron font-bold border border-white/20">
                  {product.number}
                </span>
                <span className="px-3 py-1 rounded-full bg-brand/20 text-brand-light text-[11px] font-orbitron font-extrabold tracking-wider border border-brand/35 uppercase">
                  {product.badge}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat tracking-tight mb-3 leading-tight">
                {product.name}
              </h1>

              <p className="text-base sm:text-lg font-semibold text-brand dark:text-brand-light mb-4">
                {product.tagline}
              </p>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal mb-8 max-w-2xl">
                {product.fullDescription}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 items-center">
                <button
                  onClick={() => navigate('/contact')}
                  className="group cursor-pointer px-7 py-3.5 rounded-full text-xs sm:text-sm font-extrabold font-orbitron uppercase tracking-wider text-white bg-gradient-to-r from-brand to-brand-deep hover:from-[#00b4f0] hover:to-brand-deeper shadow-brand-glow transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
                >
                  <span>Get Free Consultation</span>
                  <ChevronRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <a
                  href="#capabilities"
                  className="px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold font-orbitron uppercase tracking-wider text-slate-200 hover:text-white border border-white/20 hover:border-white/40 transition-colors"
                >
                  Explore Capabilities
                </a>
              </div>

            </div>

            {/* Right Media Column */}
            <div className="lg:col-span-5 flex justify-center">
              {product.id === 'ai-cctv-attendance' || product.id === 'hrms' ? (
                <div className="w-full max-w-[420px] rounded-3xl bg-slate-950/90 border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(0,168,232,0.2)] overflow-hidden relative flex flex-col items-center justify-center p-3 group">
                  <div className="relative w-full rounded-2xl overflow-hidden bg-ink-900 flex items-center justify-center">
                    <img
                      src={product.heroImage}
                width={product.heroImageWidth}
                height={product.heroImageHeight}
                      alt={product.name}
                      className="w-full h-auto max-h-[580px] object-contain rounded-xl group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                    />
                  </div>
                </div>
              ) : (
                <div className="w-full max-w-[460px] aspect-[4/3] rounded-3xl bg-slate-950 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_35px_rgba(0,168,232,0.15)] overflow-hidden relative flex items-center justify-center p-3">
                  {product.visualGif ? (
                    <ControlledServiceGif
                      src={product.visualGif}
                      staticSrc={product.heroImage}
                      alt={`${product.name} visual preview`}
                      isHovered={true}
                      objectFit="cover"
                    />
                  ) : (
                    <img
                      src={product.heroImage}
                width={product.heroImageWidth}
                height={product.heroImageHeight}
                      alt={product.name}
                      className="w-full h-full object-cover object-center rounded-2xl"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20 pointer-events-none" />
                  
                  {/* Floating Meta Tag */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/10 flex items-center justify-between z-10">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-brand/20 text-brand">
                        {getProductIcon(product.iconName)}
                      </div>
                      <div>
                        <span className="text-xs font-orbitron font-bold text-white block">
                          {product.name}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          Verified Enterprise Architecture
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-brand font-bold uppercase">
                      ONLINE
                    </span>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. KEY CAPABILITIES & MODULES                                             */}
      {/* ========================================================================= */}
      <section id="capabilities" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-ink-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto text-left">
          
          <div className="max-w-3xl mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-brand" />
              <span className="font-orbitron font-extrabold text-xs tracking-widest text-brand uppercase">
                Core Modules
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-navy dark:text-white mb-3 font-montserrat">
              Key Capabilities &amp; Built-In Modules
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium">
              Engineered with specialized modular components designed to scale alongside your organization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {product.keyCapabilities.map((cap, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-ink-700 border border-slate-200/80 dark:border-white/10 shadow-xs hover:border-brand/50 transition-colors flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold font-montserrat text-navy dark:text-white mb-1.5">
                    {cap.title}
                  </h3>
                  {cap.description && (
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                      {cap.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {product.note && (
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-brand/25 bg-brand/5 p-5 text-left">
              <Info size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="font-bold text-navy dark:text-white">Responsible use: </span>
                {product.note}
              </p>
            </div>
          )}

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. HOW IT WORKS (WORKFLOW STEPS)                                          */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#070e17] border-t border-slate-200/70 dark:border-white/10">
        <div className="max-w-7xl mx-auto text-left">
          
          <div className="max-w-3xl mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-brand" />
              <span className="font-orbitron font-extrabold text-xs tracking-widest text-brand uppercase">
                Workflow Lifecycle
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-navy dark:text-white mb-3 font-montserrat">
              How the System Operates
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium">
              From data ingestion and real-time computation to verified compliance reporting.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.howItWorks.map((step, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <span className="font-orbitron font-extrabold text-2xl text-brand block mb-3">
                    {step.step}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold font-montserrat text-navy dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. WHO IT IS FOR & TECH HIGHLIGHTS                                        */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-ink-800">
        <div className="max-w-7xl mx-auto text-left">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
            
            {/* Target Audience */}
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <Building2 size={16} className="text-brand" />
                <span className="font-orbitron font-extrabold text-xs tracking-wider text-navy dark:text-brand-light uppercase">
                  Target Deployments
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-montserrat text-navy dark:text-white mb-4">
                Who Is This Platform Built For?
              </h3>
              <ul className="space-y-3">
                {product.targetAudience.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white dark:bg-ink-700 border border-slate-200/80 dark:border-white/10 text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    <Check size={16} className="text-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Highlights */}
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <Layers size={16} className="text-brand" />
                <span className="font-orbitron font-extrabold text-xs tracking-wider text-navy dark:text-brand-light uppercase">
                  Architecture &amp; Security
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-montserrat text-navy dark:text-white mb-4">
                Technology &amp; Security Highlights
              </h3>
              <ul className="space-y-3">
                {product.techHighlights.map((tech, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white dark:bg-ink-700 border border-slate-200/80 dark:border-white/10 text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    <ShieldCheck size={16} className="text-brand shrink-0" />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. CONSULTATION FOOTER CTA                                                */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,168,232,0.18)_0%,_transparent_65%)] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
          <span className="font-orbitron font-extrabold text-xs tracking-widest text-brand uppercase block mb-2">
            Schedule a Live Demonstration
          </span>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-montserrat tracking-tight mb-3">
            Deploy {product.name} in Your Environment
          </h3>
          <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed max-w-2xl mb-8">
            Speak directly with our solutions architects to review your technical requirements, API integrations, and rollout schedule.
          </p>

          <button
            onClick={() => navigate('/contact')}
            className="group cursor-pointer px-8 py-3.5 rounded-full text-xs sm:text-sm font-extrabold font-orbitron uppercase tracking-wider text-white bg-gradient-to-r from-brand to-brand-deep hover:from-[#00b4f0] hover:to-brand-deeper shadow-brand-glow transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
          >
            <span>Get Free Consultation</span>
            <ChevronRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </section>

    </div>
  );
}

export default ProductDetailPage;
