import { m } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  GraduationCap, ArrowDown, ArrowRight, ArrowUpRight, Search, FileCheck2, Users,
  MapPin, Clock, Wallet, CalendarClock, Briefcase, Mail,
} from 'lucide-react';
import { AICTE_PORTAL_URL, INTERNSHIPS, type Internship } from '../data/internshipsData';

const EASE = [0.16, 1, 0.3, 1] as const;

const STEPS = [
  { icon: Search, title: 'Find a role', text: 'Pick an SHM internship below that matches your skills.' },
  { icon: FileCheck2, title: 'Apply on AICTE', text: 'Applications go through the AICTE National Internship Portal.' },
  { icon: Users, title: 'Hear from us', text: 'Our team reviews applications and contacts shortlisted students.' },
];

const DAY_MS = 86_400_000;

/** Whole days from today until the deadline (negative once it has passed); null when there is no deadline. */
function daysLeft(deadline?: string): number | null {
  if (!deadline) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const end = new Date(`${deadline}T00:00:00`);
  return Math.round((end.getTime() - today.getTime()) / DAY_MS);
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

/** Open listings first (closing soonest first), closed ones after. */
function sortListings(list: Internship[]) {
  return [...list].sort((a, b) => {
    const da = daysLeft(a.deadline), db = daysLeft(b.deadline);
    const openA = da === null || da >= 0, openB = db === null || db >= 0;
    if (openA !== openB) return openA ? -1 : 1;
    return (da ?? Infinity) - (db ?? Infinity);
  });
}

function DeadlineBadge({ deadline }: { deadline?: string }) {
  const d = daysLeft(deadline);
  if (d === null) {
    return <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300">Open</span>;
  }
  if (d < 0) {
    return <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600 ring-1 ring-slate-300 dark:bg-white/5 dark:text-slate-400 dark:ring-white/10">Closed</span>;
  }
  const urgent = d <= 7;
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${
        urgent
          ? 'bg-amber-50 text-amber-800 ring-amber-600/25 dark:bg-amber-500/10 dark:text-amber-300'
          : 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300'
      }`}
    >
      {d === 0 ? 'Closes today' : `Closes in ${d} day${d === 1 ? '' : 's'}`}
    </span>
  );
}

function InternshipCard({ item, index }: { item: Internship; index: number }) {
  const d = daysLeft(item.deadline);
  const closed = d !== null && d < 0;
  const facts = [
    { icon: MapPin, label: 'Location', value: `${item.location} · ${item.mode}` },
    { icon: Clock, label: 'Duration', value: item.duration },
    { icon: Wallet, label: 'Stipend', value: item.stipend },
    ...(item.deadline ? [{ icon: CalendarClock, label: 'Apply by', value: formatDate(item.deadline) }] : []),
  ];

  return (
    <m.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: Math.min(index, 5) * 0.06, ease: EASE }}
      className={`group flex flex-col rounded-2xl border bg-white p-5 shadow-[0_10px_30px_-18px_rgba(11,37,69,0.35)] transition-colors duration-200 sm:p-6 dark:bg-ink-700 ${
        closed ? 'border-slate-200 opacity-75 dark:border-white/10' : 'border-slate-200 hover:border-brand/50 dark:border-white/10 dark:hover:border-brand/50'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-2.5 py-1 font-orbitron text-[10px] font-bold uppercase tracking-wider text-brand-deeper dark:text-brand-light">
          <Briefcase size={12} aria-hidden="true" />
          {item.domain}
        </span>
        <DeadlineBadge deadline={item.deadline} />
      </div>

      <h3 className="mt-4 font-montserrat text-lg font-extrabold leading-snug text-navy dark:text-white">{item.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.summary}</p>

      <dl className="mt-5 grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-start gap-2.5">
            <Icon size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
            <div className="min-w-0">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{label}</dt>
              <dd className="text-sm font-semibold text-slate-800 dark:text-slate-100">{value}</dd>
            </div>
          </div>
        ))}
      </dl>

      {item.skills.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Skills">
          {item.skills.map((s) => (
            <li key={s} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              {s}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex flex-1 items-end justify-between gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {item.openings ? `${item.openings} opening${item.openings === 1 ? '' : 's'}` : 'Via AICTE portal'}
        </span>
        <a
          href={item.aicteUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${closed ? 'View' : 'Apply for'} ${item.title} on the AICTE Internship Portal (opens in a new tab)`}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-bold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 dark:focus-visible:ring-offset-ink-700 ${
            closed
              ? 'border border-slate-300 text-slate-700 hover:border-navy hover:text-navy dark:border-white/20 dark:text-slate-200 dark:hover:border-white'
              : 'bg-navy text-white hover:bg-brand-deep dark:bg-brand dark:text-navy dark:hover:bg-white'
          }`}
        >
          {closed ? 'View on AICTE' : 'Apply on AICTE'}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </m.article>
  );
}

/**
 * Internships page (/internships): SHM internships posted on the AICTE National Internship Portal.
 */
export function InternshipsPage() {
  const navigate = useNavigate();
  const listings = sortListings(INTERNSHIPS);
  const openCount = listings.filter((i) => { const d = daysLeft(i.deadline); return d === null || d >= 0; }).length;

  const scrollToOpenings = () => {
    document.getElementById('openings')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full flex flex-col bg-background">
      {/* 1. HERO (extends behind the transparent navbar) */}
      <section
        aria-labelledby="internships-heading"
        className="relative isolate flex min-h-[100svh] w-full items-center overflow-hidden bg-[#051428] px-4 pt-28 pb-20 sm:px-6 sm:pt-32 lg:h-[100svh] lg:min-h-[600px] lg:pt-24 lg:pb-12"
      >
        <m.div
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: EASE }}
          className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat pointer-events-none select-none"
          style={{ backgroundImage: `url('/images/gallery/mvgr/mvgr-students-attending-drive.webp')` }}
          aria-hidden="true"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-[#041126]/95 via-[#061a36]/88 to-[#061a36]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041126]/80 via-transparent to-[#041126]/60" />
          <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_70%_at_30%_40%,black,transparent)]" />
          <div className="absolute -top-24 left-[10%] h-[420px] w-[420px] rounded-full bg-brand/20 blur-[120px]" />
          <div className="absolute bottom-[-20%] right-[5%] h-[460px] w-[460px] rounded-full bg-[#6D5BD0]/20 blur-[130px]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
        </div>

        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7 text-left">
            <m.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/15 px-4 py-1.5 font-orbitron text-[11px] font-bold uppercase tracking-widest text-[#7DD8FF] backdrop-blur-md"
            >
              <GraduationCap size={14} aria-hidden="true" />
              AICTE Internships
            </m.span>

            <m.h1
              id="internships-heading"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              className="mt-6 font-montserrat text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[58px]"
            >
              Intern with{' '}
              <span className="bg-gradient-to-r from-[#5FD0FF] via-brand to-[#7C9BFF] bg-clip-text text-transparent">
                SHM Technologies
              </span>
            </m.h1>

            <m.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg"
            >
              Work on real software, AI and cybersecurity projects with our team. Our internships are listed on the AICTE
              National Internship Portal, where you apply.
            </m.p>

            <m.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <button
                type="button"
                onClick={scrollToOpenings}
                className="group inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-8 font-orbitron text-xs font-extrabold uppercase tracking-wider text-navy shadow-[0_10px_28px_-8px_rgba(0,168,232,0.7)] transition-colors duration-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#051428]"
              >
                View Openings
                <ArrowDown size={16} className="transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
              </button>
              <a
                href={AICTE_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-8 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors duration-200 hover:border-white/60 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#051428]"
              >
                AICTE Portal
                <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </m.div>

            {listings.length > 0 && (
              <m.dl
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.36 }}
                className="mt-10 flex items-center gap-8 border-t border-white/10 pt-6"
              >
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Open now</dt>
                  <dd className="mt-1 font-montserrat text-3xl font-extrabold text-white">{openCount}</dd>
                </div>
                <div className="h-10 w-px bg-white/10" aria-hidden="true" />
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Apply via</dt>
                  <dd className="mt-1 font-montserrat text-3xl font-extrabold text-white">AICTE</dd>
                </div>
              </m.dl>
            )}
          </div>

          {/* How applying works */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:p-6">
              <p className="px-1 text-[11px] font-bold uppercase tracking-widest text-slate-300">How applying works</p>
              <ol className="mt-4 space-y-2">
                {STEPS.map(({ icon: Icon, title, text }, i) => (
                  <li key={title} className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/30 bg-brand/15 text-[#7DD8FF]">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-orbitron text-[10px] font-bold tracking-widest text-[#7DD8FF]/80">
                        STEP {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="block text-sm font-bold leading-snug text-white">{title}</span>
                      <span className="mt-0.5 block text-[13px] leading-relaxed text-slate-300">{text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </m.div>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[#f0f5fa] dark:to-[#040a14]" />
      </section>

      {/* 2. OPENINGS */}
      <section id="openings" aria-labelledby="openings-heading" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="openings-heading" className="font-montserrat text-3xl font-extrabold tracking-tight text-navy sm:text-4xl dark:text-white">
                Current openings
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Each listing opens on the AICTE Internship Portal, where you can read the full details and apply.
              </p>
            </div>
          </div>

          {listings.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {listings.map((item, i) => (
                <InternshipCard key={item.id} item={item} index={i} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white/80 px-6 py-14 text-center dark:border-white/15 dark:bg-white/[0.03]">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <GraduationCap size={26} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-montserrat text-xl font-extrabold text-navy dark:text-white">New openings coming soon</h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                There are no SHM internships listed here right now. Check back soon, or browse internships on the AICTE portal.
              </p>
              <a
                href={AICTE_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-navy px-6 text-sm font-bold text-white transition-colors duration-200 hover:bg-brand-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 dark:bg-brand dark:text-navy dark:hover:bg-white"
              >
                Browse the AICTE portal
                <ArrowUpRight size={16} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          )}

          {/* 3. QUESTIONS */}
          <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl bg-gradient-to-r from-navy to-[#0a3a6b] px-6 py-8 text-white shadow-[0_20px_50px_-24px_rgba(11,37,69,0.7)] sm:flex-row sm:items-center sm:px-10">
            <div>
              <h2 className="font-montserrat text-xl font-extrabold text-white sm:text-2xl">Questions about an internship?</h2>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-slate-200">
                Ask us about eligibility, duration or how selection works. Colleges can also reach out to arrange campus programmes.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a
                href="mailto:info@shmtechnologies.com?subject=Internship%20enquiry"
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/30 px-5 text-sm font-bold text-white transition-colors duration-200 hover:border-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Mail size={16} aria-hidden="true" />
                Email us
              </a>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="group inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-bold text-navy transition-colors duration-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Contact us
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default InternshipsPage;
