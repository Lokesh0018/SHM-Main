import { Contact } from '../components/home/Contact';
import { FAQ } from '../components/home/FAQ';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import contactHeroBg from '../assets/contact-hero-bg.jpg';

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
    whatsappMessage: "Hello SHM Technologies! I would like to connect with your team."
  },
  actions: [
    {
      id: "email",
      icon: "mail",
      title: "Email Us",
      description: "Drop us a message",
      href: "mailto:info@shmtechnologies.com",
      target: undefined,
      rel: undefined
    },
    {
      id: "phone",
      icon: "phone",
      title: "Call Us",
      description: "Speak to our team",
      href: "tel:+918985756795",
      target: undefined,
      rel: undefined
    },
    {
      id: "location",
      icon: "location",
      title: "Visit Us",
      description: "Our office location",
      href: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        "SHM Technologies, R985+423, Vinayaka Swamy Temple Rd, Krishna Nagar, Srinivasa Nagar, Madhurawada, Visakhapatnam, Andhra Pradesh 530048"
      )}`,
      target: "_blank",
      rel: "noopener noreferrer"
    },
    {
      id: "chat",
      icon: "chat",
      title: "Chat With Us",
      description: "We're here 24/7",
      href: `https://wa.me/918985756795?text=${encodeURIComponent(
        "Hello SHM Technologies! I would like to connect with your team."
      )}`,
      target: "_blank",
      rel: "noopener noreferrer"
    }
  ]
};

/**
 * Dedicated Contact Page (/contact)
 * Features full-width cinematic hero background with responsive HTML content and interactive cards
 */
export function ContactPage() {
  return (
    <div className="w-full flex flex-col bg-[#f4f9fd] dark:bg-[#060e1a] text-slate-900 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden font-sans">
      
      {/* Subtle Background Grid & Glow */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#00A8E808_1px,transparent_1px),linear-gradient(to_bottom,#00A8E808_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute w-[800px] h-[800px] bg-[#00A8E8]/7 dark:bg-[#00A8E8]/10 rounded-full blur-[180px] top-10 left-1/3 -translate-x-1/2 pointer-events-none"
        aria-hidden="true"
      />

      {/* ========================================================================= */}
      {/* 1. CONTACT HERO SECTION: LET'S BUILD WHAT'S NEXT TOGETHER                 */}
      {/* ========================================================================= */}
      <section
        className="relative w-full min-h-screen min-h-[720px] overflow-hidden flex items-center bg-cover border-b border-slate-200/80 dark:border-white/10 select-none"
        style={{
          backgroundImage: `url(${contactHeroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: '55% center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Full Hero Background Artwork Layer */}
        <img
          src={contactHeroBg}
          alt="SHM Technologies Corporate Workspace - Contact Solutions Team"
          className="absolute inset-0 w-full h-full object-cover object-[55%_center] z-0 select-none pointer-events-none filter-none"
          style={{
            opacity: 1,
            filter: 'none',
            mixBlendMode: 'normal',
          }}
          loading="eager"
          decoding="sync"
          draggable={false}
        />

        {/* Top Navbar subtle readability shadow gradient overlay */}
        <div
          className="absolute top-0 left-0 right-0 h-28 pointer-events-none z-1"
          style={{
            background: 'linear-gradient(180deg, rgba(6,14,26,0.45) 0%, transparent 100%)'
          }}
          aria-hidden="true"
        />

        {/* Subtle Left-Side Blue/Dark Atmospheric Readability Gradient Overlay */}
        <div 
          className="absolute top-0 left-0 w-full sm:w-4/5 md:w-3/4 lg:w-3/5 max-w-3xl h-full pointer-events-none z-1"
          style={{
            background: 'linear-gradient(90deg, rgba(6,14,26,0.72) 0%, rgba(6,14,26,0.48) 32%, rgba(6,14,26,0.18) 60%, transparent 85%)'
          }}
          aria-hidden="true" 
        />

        {/* Hero Content Layer */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-16 select-text">
          <div className="max-w-xl lg:max-w-2xl flex flex-col items-start text-left">
            
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 text-xs font-bold font-orbitron tracking-widest text-[#00A8E8] uppercase mb-4">
              <span className="w-5 h-[2px] bg-[#00A8E8]" />
              <span>{contactHeroContent.eyebrow}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.12] mb-4 font-montserrat drop-shadow-md">
              {contactHeroContent.title.line1} <br />
              {contactHeroContent.title.line2} <br />
              <span className="text-[#00A8E8]">
                {contactHeroContent.title.accent}
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed max-w-lg mb-8 drop-shadow-sm whitespace-pre-line">
              {contactHeroContent.description}
            </p>

            {/* 4 Interactive Contact Action Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5 max-w-2xl w-full">
              {contactHeroContent.actions.map((action) => {
                return (
                  <a
                    key={action.id}
                    href={action.href}
                    target={action.target}
                    rel={action.rel}
                    className="group relative flex flex-col justify-between p-3.5 sm:p-4 rounded-2xl bg-slate-900/60 dark:bg-slate-900/70 border border-white/15 hover:border-[#00A8E8]/70 hover:bg-slate-900/85 hover:shadow-[0_8px_24px_rgba(0,168,232,0.20)] hover:-translate-y-1 transition-all duration-300 backdrop-blur-md cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[#00A8E8]"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#00A8E8]/15 border border-[#00A8E8]/30 flex items-center justify-center text-[#00A8E8] group-hover:scale-110 group-hover:bg-[#00A8E8]/25 transition-all mb-2.5 shrink-0">
                      {action.icon === 'mail' && <Mail size={17} className="text-[#00A8E8]" />}
                      {action.icon === 'phone' && <Phone size={17} className="text-[#00A8E8]" />}
                      {action.icon === 'location' && <MapPin size={17} className="text-[#00A8E8]" />}
                      {action.icon === 'chat' && <MessageSquare size={17} className="text-[#00A8E8]" />}
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-sm font-extrabold text-white group-hover:text-[#00A8E8] transition-colors font-montserrat tracking-tight">
                        {action.title}
                      </h3>
                      <p className="text-[11px] text-slate-300 font-medium mt-0.5 leading-snug line-clamp-1">
                        {action.description}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Subtle Brand Bottom Line */}
            <div className="flex items-center gap-3 text-[11px] font-orbitron font-bold tracking-widest text-slate-400 uppercase mt-8 pt-4 border-t border-white/10 select-none">
              <span className="w-5 h-[2px] bg-[#00A8E8]" />
              <span>PEOPLE &nbsp;|&nbsp; TECHNOLOGY &nbsp;|&nbsp; IMPACT</span>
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
