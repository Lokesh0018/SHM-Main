import { m } from 'framer-motion';
import {
  ArrowRight,
  Check,
  UserCheck,
} from 'lucide-react';
import type { ProductData } from '../../data/productsData';

interface ProductCardProps {
  product: ProductData;
  onOpenDetail: (product: ProductData) => void;
  index: number;
  /** Dark or light background, chosen by the card's place in the grid */
  dark: boolean;
}

export function ProductCard({ product, onOpenDetail, index, dark: isDark }: ProductCardProps) {

  return (
    <m.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative row-span-5 grid min-w-0 cursor-pointer grid-cols-1 grid-rows-subgrid gap-y-0 overflow-hidden rounded-[20px] border text-left transition-all duration-300 focus-within:ring-2 focus-within:ring-[#008FE5]/40 ${isDark
          ? 'border-[#0A355C] bg-[#041A34] text-white shadow-[0_16px_40px_rgba(4,26,52,0.20)] hover:-translate-y-1.5 hover:border-[#087CB9] hover:shadow-[0_22px_48px_rgba(0,143,229,0.18)]'
          : 'border-[#D9EAF5] bg-white text-[#0B2340] shadow-[0_14px_38px_rgba(11,35,64,0.06)] hover:-translate-y-1.5 hover:border-[#8ACFF2] hover:shadow-[0_22px_48px_rgba(0,143,229,0.13)]'
        }`}
    >
      {/* top number + category */}
      <div className="flex items-center justify-between px-5 pb-3 pt-4">
        <span className={`font-montserrat text-[23px] font-extrabold tracking-[-0.04em] ${isDark ? 'text-[#C5E9FB]' : 'text-[#082B55]'}`}>
          {product.number}
        </span>
        <span className={`rounded-full border px-3 py-1 text-[9px] font-extrabold uppercase tracking-[0.07em] ${isDark
            ? 'border-[#1197D5]/50 bg-[#0A4B70] text-[#78D5FA]'
            : 'border-[#BFE3F6] bg-[#EAF7FE] text-[#007DDD]'
          }`}>
          {product.badge}
        </span>
      </div>

      {/* product image */}
      <div className="px-5">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[14px] border border-[#D7E9F5] bg-[#EAF5FB]">
          <img
            src={product.heroImage}
                width={product.heroImageWidth}
                height={product.heroImageHeight}
            alt={`${product.name} preview`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60" />

          {product.id === 'ai-cctv-attendance' && (
            <>
              <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5 rounded-lg border border-emerald-300/40 bg-[#062044]/85 px-2.5 py-1.5 text-white shadow-md backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span className="text-[8px] font-extrabold uppercase tracking-wide text-emerald-200">Face Verified</span>
                <span className="text-[8px] text-slate-200">09:12 AM</span>
              </div>
            </>
          )}

          {product.id === 'hrms' && (
            <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between rounded-xl border border-[#D9EAF5] bg-white/95 px-3 py-2 shadow-md backdrop-blur-md">
              <div className="flex items-center gap-2">
                <div className="flex h-5 w-5 items-center justify-center rounded-md bg-[#EEF8FF] text-[#008FE5]"><UserCheck size={12} /></div>
                <span className="text-[9px] font-bold text-[#082B55]">Live Workforce Punch-In</span>
              </div>
              <span className="text-[8px] font-extrabold uppercase text-emerald-600">Synced</span>
            </div>
          )}

          {product.id === 'school-management' && (
            <>
              <div className="absolute left-2.5 top-2.5 rounded-xl border border-white/20 bg-[#062347]/88 px-2.5 py-2 text-white shadow-md backdrop-blur-md">
                <span className="mb-1 block text-[9px] font-bold text-[#69D1FF]">Today's Classes</span>
                <div className="space-y-0.5 text-[7.5px] text-slate-200">
                  <div className="flex justify-between gap-3"><span>Mathematics</span><span>09:00 AM</span></div>
                  <div className="flex justify-between gap-3"><span>Science</span><span>10:00 AM</span></div>
                  <div className="flex justify-between gap-3"><span>English</span><span>11:00 AM</span></div>
                </div>
              </div>
              <div className="absolute bottom-2.5 right-2.5 rounded-xl border border-[#D9EAF5] bg-white/95 px-2.5 py-1.5 shadow-md backdrop-blur-md">
                <span className="block text-[9px] font-bold text-[#082B55]">Student Profile</span>
                <span className="block text-[8px] text-slate-500">Grade 8 • Section A</span>
              </div>
            </>
          )}

          {product.id === 'hospital-management' && (
            <>
              <div className="absolute bottom-2.5 left-2.5 rounded-lg bg-[#008FE5] px-3 py-1.5 text-[9px] font-extrabold text-white shadow-md">Patient Check-in</div>
              <div className="absolute right-2.5 top-2.5 rounded-xl border border-[#D9EAF5] bg-white/95 px-2.5 py-2 text-[7.5px] font-semibold text-[#082B55] shadow-md backdrop-blur-md">
                <div>✓ Registration</div>
                <div>✓ Consultation</div>
                <div>✓ Lab Tests</div>
                <div>✓ Pharmacy</div>
                <div>✓ Billing</div>
              </div>
            </>
          )}
          {product.cardTag && (
            <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-lg border border-[#D9EAF5] bg-white/95 px-2.5 py-1.5 shadow-md backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="text-[9px] font-bold text-[#082B55]">{product.cardTag}</span>
            </div>
          )}
        </div>
      </div>

      {/* title + tagline (row 3, aligned across the row) */}
      <div className="px-5 pt-4">
          <h3 className={`mb-1.5 font-montserrat text-[17px] font-extrabold leading-[1.18] tracking-[-0.02em] sm:text-[18px] ${isDark ? 'text-white group-hover:text-[#78D5FA]' : 'text-[#082B55] group-hover:text-[#007DDD]'}`}>
            {/* the whole card opens through this button's ::after */}
            <button
              type="button"
              onClick={() => onOpenDetail(product)}
              className="cursor-pointer text-left after:absolute after:inset-0 after:content-[''] focus:outline-none"
            >
              {product.name}
            </button>
          </h3>
          <p className={`text-[11.5px] font-semibold leading-[1.35] ${isDark ? 'text-[#5DCBFA]' : 'text-[#008FE5]'}`}>
            {product.tagline}
          </p>
      </div>

      {/* capabilities (row 4) */}
      <div className="px-5 pt-3.5">
          <div className="space-y-[7px]">
            {product.keyCapabilities.slice(0, isDark ? 4 : 5).map((cap, cIdx) => (
              <div key={cIdx} className="flex items-start gap-2">
                <span className={`mt-[1px] flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full ${isDark ? 'bg-[#0B5B82]/70 text-[#5FD3FF]' : 'bg-[#EAF7FE] text-[#008FE5]'}`}>
                  <Check size={10} strokeWidth={3} />
                </span>
                <span className={`text-[11.5px] font-medium leading-[1.28] ${isDark ? 'text-[#D8EAF5]' : 'text-[#315D8D]'}`}>
                  {cap.title}
                </span>
              </div>
            ))}
          </div>
      </div>

      {/* footer (row 5), sits on the same line in every card of a row */}
      <div className="px-5 pb-4 pt-4">
        <div className={`flex items-center justify-between gap-3 border-t pt-2.5 ${isDark ? 'border-white/10' : 'border-[#D9EAF5]'}`}>
          <div className="min-w-0 flex-1">
            <span className={`mb-0.5 block text-[9px] font-extrabold uppercase tracking-[0.08em] ${isDark ? 'text-[#43C8FA]' : 'text-[#008FE5]'}`}>Ideal for</span>
            <span className={`block truncate text-[10.5px] font-medium ${isDark ? 'text-slate-300' : 'text-[#315D8D]'}`}>{product.idealFor}</span>
          </div>
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-105 ${isDark ? 'bg-[#0C8CC7] text-white group-hover:bg-[#16A9E9]' : 'bg-[#DDF2FD] text-[#007DDD] group-hover:bg-[#008FE5] group-hover:text-white'}`}>
            <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </div>
        </div>
      </div>
    </m.article>
  );
}

