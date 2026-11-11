import { useNavigate } from 'react-router-dom';
import { Search, FileCheck2, Compass, TrendingUp, ArrowRight, Sparkles } from 'lucide-react';

const steps = [
  { icon: Search, label: 'Understand', sub: 'Your Needs' },
  { icon: FileCheck2, label: 'Recommend', sub: 'The Right Solution' },
  { icon: Compass, label: 'Plan', sub: '& Implement' },
  { icon: TrendingUp, label: 'Grow', sub: 'Together' },
];

export function ProductCTA() {
  const navigate = useNavigate();

  return (
    <section className="relative w-full overflow-hidden border-t border-[#DDECF7] bg-[#F5FBFF] px-4 py-7 sm:px-6 sm:py-7 lg:px-8">
      <div className="absolute inset-0 pointer-events-none opacity-45" style={{ backgroundImage: 'radial-gradient(#9BD7F5 0.8px, transparent 0.8px)', backgroundSize: '18px 18px' }} />
      <div className="absolute -right-20 top-0 h-[260px] w-[260px] rounded-full bg-[#DDF5FF] blur-3xl" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center gap-8 px-0 lg:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div className="mb-3 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#007DDD]">
              <Sparkles size={13} />
              <span>BUILD WITH SHM</span>
            </div>
            <h2 className="font-montserrat text-[25px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#082B55] sm:text-[31px] lg:text-[34px]">
              Ready to Digitize Your Operations?
            </h2>
            <p className="mt-1.5 max-w-[600px] text-[12px] leading-[1.55] text-[#55728F] sm:text-[13px]">
              Talk to our team about the right product, customization or digital solution for your organization.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="group mt-3.5 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#008FE5] to-[#12A9EA] px-7 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-white shadow-[0_8px_24px_rgba(0,143,229,0.24)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(0,143,229,0.30)]"
            >
              Get Free Consultation
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-2">
              {steps.map(({ icon: Icon, label, sub }, index) => (
                <div key={label} className="relative flex flex-col items-center text-center sm:px-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D5EBF8] bg-white text-[#008FE5] shadow-[0_4px_14px_rgba(8,43,85,0.04)]">
                    <Icon size={17} />
                  </div>
                  <span className="mt-2 text-[10px] font-semibold leading-[1.25] text-[#56748F]">{label}<br />{sub}</span>
                  {index < steps.length - 1 && <span className="absolute right-[-7px] top-[20px] hidden text-[#A8D9F3] sm:block">+</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
