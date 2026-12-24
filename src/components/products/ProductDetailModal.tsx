import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { m, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, CheckCircle2, Workflow, ShieldCheck } from 'lucide-react';
import type { ProductData } from '../../data/productsData';

interface ProductDetailModalProps {
  product: ProductData | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    if (product) {
      window.addEventListener('keydown', handleKeyDown);

      // Lock body and html scroll
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';

      // Pause Lenis smooth scroll while modal is active so wheel events are not hijacked
      if (window.__lenis) {
        window.__lenis.stop();
      }

      // Hide the global Navbar while the modal is active
      const headerEl = document.querySelector('header');
      if (headerEl) {
        headerEl.style.display = 'none';
      }
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);

      // Restore body and html scroll
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';

      // Resume Lenis smooth scroll
      if (window.__lenis) {
        window.__lenis.start();
      }

      // Restore the global Navbar when modal closes
      const headerEl = document.querySelector('header');
      if (headerEl) {
        headerEl.style.display = '';
      }
    };
  }, [product, onClose]);

  if (!product) return null;

  return createPortal(
    <AnimatePresence>
      <div
        data-lenis-prevent="true"
        data-lenis-prevent-wheel="true"
        data-lenis-prevent-touch="true"
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden p-3 sm:p-5 lg:p-8"
      >
        {/* Full-screen Backdrop */}
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#06254A]/60 backdrop-blur-md"
        />

        {/* Modal Dialog Card Shell */}
        <m.div
          initial={{ opacity: 0, y: 18, scale: 0.975 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.975 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} details`}
          data-lenis-prevent="true"
          data-lenis-prevent-wheel="true"
          data-lenis-prevent-touch="true"
          onWheel={(e) => e.stopPropagation()}
          className="relative z-10 my-auto flex h-full max-h-[90vh] sm:max-h-[88vh] w-full max-w-[1040px] min-h-0 flex-col overflow-hidden rounded-[26px] border border-[#D7EAF6] bg-white text-left shadow-[0_30px_80px_rgba(4,26,52,0.28)]"
        >
          {/* Header - Fixed Height */}
          <div className="flex shrink-0 items-center justify-between border-b border-[#DDECF7] bg-[#F7FBFF]/95 px-5 py-4 backdrop-blur-md sm:px-7">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#082B55] px-3 py-1 text-[10px] font-extrabold text-white">
                {product.number}
              </span>
              <span className="rounded-full border border-[#BFE3F6] bg-[#EAF7FE] px-3 py-1 text-[9px] font-extrabold uppercase tracking-[0.06em] text-[#007DDD]">
                {product.badge}
              </span>
            </div>
            <button
              onClick={onClose}
              aria-label="Close"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8EAF5] bg-white text-[#55728F] transition hover:border-[#8CCFF2] hover:bg-[#EEF8FF] hover:text-[#082B55]"
            >
              <X size={17} />
            </button>
          </div>

          {/* Dedicated Primary Scroll Container */}
          <div
            data-lenis-prevent="true"
            data-lenis-prevent-wheel="true"
            data-lenis-prevent-touch="true"
            onWheel={(e) => e.stopPropagation()}
            className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain px-5 py-6 sm:px-7 lg:px-9 lg:py-8"
            style={{
              WebkitOverflowScrolling: 'touch',
              touchAction: 'pan-y',
            }}
          >
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-9">
              <div className="lg:col-span-7">
                <h2 className="font-montserrat text-[27px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#082B55] sm:text-[34px]">
                  {product.name}
                </h2>
                <p className="mt-2 text-[13px] font-bold leading-relaxed text-[#008FE5] sm:text-[15px]">
                  {product.tagline}
                </p>
                <p className="mt-4 max-w-[650px] text-[13px] leading-[1.65] text-[#55728F] sm:text-[14px]">
                  {product.fullDescription}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#DDECF7] bg-[#F7FBFF] p-4">
                    <div className="mb-1 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.07em] text-[#007DDD]">
                      <ShieldCheck size={14} /> Ideal Deployments
                    </div>
                    <div className="text-[12px] font-semibold text-[#082B55]">
                      {product.idealFor}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#DDECF7] bg-[#F7FBFF] p-4">
                    <div className="mb-1 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.07em] text-[#007DDD]">
                      <Workflow size={14} /> Product Workflow
                    </div>
                    <div className="text-[12px] font-semibold text-[#082B55]">
                      Connected modules and operational workflows
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-[#D7EAF6] bg-[#EAF5FB] shadow-[0_12px_30px_rgba(8,43,85,0.08)]">
                  <img
                    src={product.heroImage}
                width={product.heroImageWidth}
                height={product.heroImageHeight}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06254A]/55 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/20 bg-[#06254A]/80 px-3 py-2 text-[10px] font-semibold text-white backdrop-blur-md">
                    {product.name}
                  </div>
                </div>
              </div>
            </div>

            {/* Key Capabilities */}
            <div className="mt-9">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#008FE5]" />
                <h3 className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#082B55]">
                  Key Capabilities &amp; Built-In Modules
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {product.keyCapabilities.map((cap, idx) => (
                  <div key={idx} className="flex items-start gap-3 rounded-2xl border border-[#DDECF7] bg-white p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EEF8FF] text-[#008FE5]">
                      <CheckCircle2 size={15} />
                    </span>
                    <div>
                      <h4 className="text-[12px] font-bold text-[#082B55] sm:text-[13px]">
                        {cap.title}
                      </h4>
                      {cap.description && (
                        <p className="mt-1 text-[11px] leading-relaxed text-[#55728F]">
                          {cap.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Workflow Steps */}
            {product.note && <p className="mt-4 rounded-xl bg-sky-50 p-4 text-sm text-slate-700">{product.note}</p>}
            {product.howItWorks?.length ? (
              <div className="mt-9">
                <div className="mb-4 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#008FE5]" />
                  <h3 className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#082B55]">
                    System Operational Workflow
                  </h3>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {product.howItWorks.map((step, idx) => (
                    <div key={idx} className="rounded-2xl border border-[#DDECF7] bg-[#F8FCFF] p-4">
                      <span className="text-[12px] font-extrabold text-[#008FE5]">{step.step}</span>
                      <h4 className="mt-1 text-[12px] font-bold text-[#082B55]">{step.title}</h4>
                      <p className="mt-1 text-[10.5px] leading-relaxed text-[#55728F]">{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {/* Footer CTA Actions - Fixed Height */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#DDECF7] bg-[#F7FBFF] px-5 py-4 sm:px-7">
            <button
              onClick={() => {
                onClose();
                navigate(`/products/${product.slug}`);
              }}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#008FE5] to-[#12A9EA] px-6 py-3 text-[10px] font-extrabold uppercase tracking-[0.08em] text-white shadow-[0_7px_20px_rgba(0,143,229,0.22)]"
            >
              Explore {product.name.replace(' System', '')}
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => {
                onClose();
                navigate('/contact');
              }}
              className="rounded-full border border-[#CFE6F5] bg-white px-6 py-3 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#082B55] transition hover:border-[#008FE5] hover:text-[#008FE5]"
            >
              Get Free Consultation
            </button>
          </div>
        </m.div>
      </div>
    </AnimatePresence>,
    document.body
  );
}

