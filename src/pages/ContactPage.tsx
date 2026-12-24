import { Contact } from '../components/home/Contact';
import { FAQ } from '../components/home/FAQ';
import { Mail, Phone, MapPin, MessageSquare, ArrowRight, ArrowDown, Clock } from 'lucide-react';
import contactHeroBg from '../assets/contact-hero-bg.webp';

// Structured Content Config for easily editing text and metadata later
export const contactHeroContent = {
  eyebrow: "CONTACT US",
  title: {
    line1: "Let's Build",
    line2: "What's Next",
    accent: "Together."
  },
  description: "Have a question, a project in mind, or just want to say hello? We're here to listen and help you turn ideas into impact.",
  companyInfo: {
    email: "info@shmtechnologies.com",
    phoneDisplay: "+91 8985756795",
    phoneTel: "+918985756795",
    address: "R985+423, Vinayaka Swamy Temple Rd, Krishna Nagar, Srinivasa Nagar, Madhurawada, Visakhapatnam, Andhra Pradesh 530048",
    mapsDestination: "SHM Technologies, R985+423, Vinayaka Swamy Temple Rd, Krishna Nagar, Srinivasa Nagar, Madhurawada, Visakhapatnam, Andhra Pradesh 530048",
    whatsappPhone: "918985756795",
    whatsappSecondaryPhone: "917989264965",
    whatsappMessage: "Hello SHM Technologies! I would like to connect with your team."
  },
  actions: [
    {
      id: "email",
      icon: "mail",
      title: "Email Us",
      description: "info@shmtechnologies.com",
      href: "mailto:info@shmtechnologies.com",
      target: undefined,
      rel: undefined
    },
    {
      id: "phone",
      icon: "phone",
      title: "Call Us",
      description: "+91 8985756795",
      href: "tel:+918985756795",
      target: undefined,
      rel: undefined
    },
    {
      id: "chat",
      icon: "chat",
      title: "WhatsApp",
      description: "+91 8985756795",
      href: `https://wa.me/918985756795?text=${encodeURIComponent(
        "Hello SHM Technologies! I would like to connect with your team."
      )}`,
      target: "_blank",
      rel: "noopener noreferrer"
    },
    {
      id: "chat-secondary",
      icon: "chat",
      title: "WhatsApp (Secondary)",
      description: "+91 7989264965",
      href: `https://wa.me/917989264965?text=${encodeURIComponent(
        "Hello SHM Technologies! I would like to connect with your team."
      )}`,
      target: "_blank",
      rel: "noopener noreferrer"
    },
    {
      id: "location",
      icon: "location",
      title: "Visit Us",
      description: "Madhurawada, Visakhapatnam",
      href: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        "SHM Technologies, R985+423, Vinayaka Swamy Temple Rd, Krishna Nagar, Srinivasa Nagar, Madhurawada, Visakhapatnam, Andhra Pradesh 530048"
      )}`,
      target: "_blank",
      rel: "noopener noreferrer",
      wide: true
    }
  ]
};

/**
 * Dedicated Contact Page (/contact)
 * Photo-backed hero with clear calls to action and real contact channels, then the form and FAQ
 */
export function ContactPage() {
  return (
    <div className="w-full flex flex-col bg-[#f4f9fd] dark:bg-ink-800 text-slate-900 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden font-sans">
      
      {/* Subtle Background Grid & Glow */}
      <div
        className="absolute inset-0 bg-grid-brand bg-[size:36px_36px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute w-[800px] h-[800px] bg-brand/7 dark:bg-brand/10 rounded-full blur-[180px] top-10 left-1/3 -translate-x-1/2 pointer-events-none"
        aria-hidden="true"
      />

      {/* ========================================================================= */}
      {/* 1. CONTACT HERO: photo-backed, left-aligned message + contact channels    */}
      {/* ========================================================================= */}
      <section
        aria-labelledby="contact-hero-heading"
        className="relative isolate flex min-h-[680px] w-full items-center overflow-hidden border-b border-slate-200/80 dark:border-white/10 lg:min-h-[760px]"
      >
        {/* Background photo */}
        <img
          src={contactHeroBg}
          width={1671}
          height={941}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full select-none object-cover object-[68%_center] lg:object-[60%_center]"
          loading="eager"
          decoding="async"
          draggable={false}
        />

        {/* Readability overlays: strong on the text side, lighter over the team on the right */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[#06101f]/55 lg:bg-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06101f]/95 via-[#06101f]/75 to-[#06101f]/10 lg:via-[#06101f]/60 lg:to-transparent" />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#06101f]/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#06101f]/80 to-transparent" />
          <div className="absolute -left-24 top-1/3 h-[420px] w-[420px] rounded-full bg-brand/15 blur-[120px]" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-32 sm:px-6 sm:pt-36 lg:px-8 lg:pb-20 lg:pt-40">
          <div className="flex max-w-2xl flex-col items-start text-left">

            {/* Eyebrow */}
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/15 px-4 py-1.5 font-orbitron text-[11px] font-bold uppercase tracking-widest text-[#7DD8FF] backdrop-blur-md">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-brand opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
              </span>
              {contactHeroContent.eyebrow}
            </span>

            {/* Heading */}
            <h1
              id="contact-hero-heading"
              className="mt-6 font-montserrat text-[40px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[60px]"
            >
              {contactHeroContent.title.line1}{' '}
              <span className="sm:block">{contactHeroContent.title.line2}</span>{' '}
              <span className="bg-gradient-to-r from-[#5FD0FF] to-brand bg-clip-text text-transparent">
                {contactHeroContent.title.accent}
              </span>
            </h1>

            {/* Supporting copy */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {contactHeroContent.description}
            </p>

            {/* Primary actions */}
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <button
                type="button"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="group inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-8 font-orbitron text-xs font-extrabold uppercase tracking-wider text-[#04223F] shadow-[0_10px_28px_-8px_rgba(0,168,232,0.7)] transition-colors duration-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#06101f]"
              >
                Send a Message
                <ArrowDown size={16} className="transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
              </button>
              <a
                href={contactHeroContent.actions.find((a) => a.id === 'chat')?.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-8 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors duration-200 hover:border-white/60 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#06101f]"
              >
                WhatsApp Us
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>

            {/* Contact channels */}
            <ul className="mt-10 grid w-full grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Ways to reach us">
              {contactHeroContent.actions.map((action) => (
                <li key={action.id} className={'wide' in action && action.wide ? 'sm:col-span-2' : undefined}>
                  <a
                    href={action.href}
                    target={action.target}
                    rel={action.rel}
                    className="group flex h-full items-center gap-3.5 rounded-2xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-md transition-colors duration-200 hover:border-brand/60 hover:bg-white/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        action.icon === 'chat'
                          ? 'border-emerald-400/35 bg-emerald-400/15 text-emerald-300'
                          : 'border-brand/35 bg-brand/15 text-[#7DD8FF]'
                      }`}
                    >
                      {action.icon === 'mail' && <Mail size={19} aria-hidden="true" />}
                      {action.icon === 'phone' && <Phone size={19} aria-hidden="true" />}
                      {action.icon === 'location' && <MapPin size={19} aria-hidden="true" />}
                      {action.icon === 'chat' && <MessageSquare size={19} aria-hidden="true" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-bold uppercase tracking-widest text-slate-400">{action.title}</span>
                      <span className="mt-0.5 block truncate text-sm font-bold text-white sm:text-[15px]">{action.description}</span>
                    </span>
                    <ArrowRight size={16} className="shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            {/* Response note + brand line */}
            <div className="mt-8 flex w-full flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-5">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-300">
                <Clock size={15} className="text-[#7DD8FF]" aria-hidden="true" />
                Typically replies within 24 hours
              </span>
              <span className="inline-flex items-center gap-2 font-orbitron text-[11px] font-bold uppercase tracking-widest text-slate-400">
                <span className="h-[2px] w-5 bg-brand" aria-hidden="true" />
                People · Technology · Impact
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. MAIN CONTACT FORM & COORDINATES                                        */}
      {/* ========================================================================= */}
      <Contact />

      {/* ========================================================================= */}
      {/* 3. FREQUENTLY ASKED QUESTIONS                                             */}
      {/* ========================================================================= */}
      <FAQ />

    </div>
  );
}

export default ContactPage;
