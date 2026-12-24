import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { contactSchema } from '../../utils/validators';
import type { ContactFormData } from '../../utils/validators';
import { Input, Textarea } from '../ui/Input';
import { Button } from '../ui/Button';
import {
  Mail, Phone, MapPin, CheckCircle, AlertTriangle,
  Copy, Check, Clock, FileText, MessagesSquare, CalendarClock,
  ArrowUpRight, ShieldCheck, Timer
} from 'lucide-react';

type InquiryType = 'proposal' | 'consultation' | 'meeting';

const INQUIRY_OPTIONS: { id: InquiryType; label: string; icon: typeof FileText; subject: string }[] = [
  { id: 'proposal', label: 'Request Proposal', icon: FileText, subject: 'Request Proposal - Custom B2B Software Engineering' },
  { id: 'consultation', label: 'Book Consultation', icon: MessagesSquare, subject: 'Book Consultation - Enterprise Architecture Consultation' },
  { id: 'meeting', label: 'Schedule Meeting', icon: CalendarClock, subject: 'Schedule Meeting - Technical Systems Alignment' },
];

const EMAIL = 'info@shmtechnologies.com';
const PHONE = '+91 8985756795';
const WHATSAPP_NUMBER = '918985756795';
const PHONE_SECONDARY = '+91 7989264965';
const WHATSAPP_SECONDARY = '917989264965';
const ADDRESS = 'R985+423, Vinayaka Swamy Temple Rd, Krishna Nagar, Srinivasa Nagar, Madhurawada, Visakhapatnam, AP 530048';

const panelClass =
  'rounded-2xl bg-white/75 backdrop-blur-xl border border-white/70 ring-1 ring-slate-900/5 shadow-[0_12px_40px_-18px_rgba(11,37,69,0.35)]';

interface ContactRowProps {
  icon: ReactNode;
  iconClass: string;
  label: string;
  children: ReactNode;
  action?: ReactNode;
}

function ContactRow({ icon, iconClass, label, children, action }: ContactRowProps) {
  return (
    <div className="flex items-center gap-4 px-5 py-4">
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${iconClass}`}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">{label}</p>
        <div className="mt-0.5 text-sm sm:text-[15px] font-bold text-navy">{children}</div>
      </div>
      {action}
    </div>
  );
}

/**
 * Contact section component.
 * Left: heading, direct contact channels and embedded office map.
 * Right: validated inquiry form with an inquiry-type selector that pre-fills the subject.
 */
export function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [inquiryType, setInquiryType] = useState<InquiryType>('proposal');

  // No captcha token required — form uses honeypot + rate-limiting on the backend

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors }
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: INQUIRY_OPTIONS[0].subject,
      message: '',
      spamCheck: false
    }
  });

  useEffect(() => {
    const option = INQUIRY_OPTIONS.find((o) => o.id === inquiryType);
    if (option) setValue('subject', option.subject, { shouldValidate: false });
  }, [inquiryType, setValue]);

  const handleCopy = async (text: string, fieldName: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context) — fail silently
    }
  };

  /** WhatsApp link for the last submitted inquiry (shown as a fallback if the new tab was blocked). */
  const [whatsAppUrl, setWhatsAppUrl] = useState('');

  const onSubmit = (data: ContactFormData) => {
    setStatus('submitting');
    setErrorMessage('');

    const lines = [
      '*New Inquiry via SHM Website*',
      '',
      `*Name:* ${data.name.trim()}`,
      `*Email:* ${data.email.trim()}`,
      data.phone?.trim() ? `*Phone:* ${data.phone.trim()}` : null,
      `*Subject:* ${data.subject.trim()}`,
      '',
      '*Requirements:*',
      data.message.trim(),
    ].filter((line): line is string => line !== null);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    setWhatsAppUrl(url);

    // Open straight from the submit so browsers treat it as a user action, not a pop-up.
    // If a new tab is blocked, continue in the same tab instead.
    const tab = window.open(url, '_blank', 'noopener,noreferrer');
    if (!tab) window.location.href = url;

    setStatus('success');
    reset();
    setInquiryType('proposal');
  };

  const copyButton = (value: string, field: string, label: string, hover: string) => (
    <button
      type="button"
      onClick={() => handleCopy(value, field)}
      aria-label={copiedField === field ? `${label} copied` : `Copy ${label}`}
      title={`Copy ${label}`}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 ${hover}`}
    >
      {copiedField === field ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
    </button>
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-24 md:py-32 px-6 overflow-hidden border-t border-white/60 bg-gradient-to-br from-[#EEF4FB] via-[#F6FAFE] to-[#E7F1FA]"
    >
      {/* Ambient Lighting Glow */}
      <div aria-hidden="true" className="absolute w-[500px] h-[500px] bg-brand/20 rounded-full blur-[130px] top-1/4 -right-40 pointer-events-none" />
      <div aria-hidden="true" className="absolute w-[420px] h-[420px] bg-[#6D5BD0]/12 rounded-full blur-[130px] bottom-0 -left-32 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 md:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-white/70 px-4 py-1.5 font-orbitron text-[11px] font-extrabold uppercase tracking-widest text-[#0077A8] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            Connect With Us
          </span>
          <h2 id="contact-heading" className="mt-5 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-navy leading-tight">
            Let's Build Your Next Digital Solution
          </h2>
          <p className="mt-4 text-slate-600 font-medium leading-relaxed text-base md:text-lg">
            Custom software, security audits or cloud architecture — tell us what you're planning and a solutions engineer will respond within one business day.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">

          {/* LEFT COLUMN: Contact channels + map */}
          <div className="lg:col-span-5 flex flex-col gap-6 order-2 lg:order-1">
            <div className={`${panelClass} divide-y divide-slate-200/70`}>
              <ContactRow
                icon={<Mail size={18} />}
                iconClass="bg-brand/12 text-[#0077A8] border-brand/25"
                label="Email Address"
                action={copyButton(EMAIL, 'email', 'email address', 'hover:border-brand hover:text-brand')}
              >
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate hover:text-brand transition-colors duration-200"
                >
                  {EMAIL}
                </a>
              </ContactRow>

              <ContactRow
                icon={<Phone size={18} />}
                iconClass="bg-emerald-500/12 text-emerald-700 border-emerald-500/25"
                label="Helpline & WhatsApp"
                action={copyButton(PHONE, 'phone', 'phone number', 'hover:border-emerald-500 hover:text-emerald-600')}
              >
                <a
                  href="https://wa.me/918985756795"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate hover:text-emerald-600 transition-colors duration-200"
                >
                  {PHONE}
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_SECONDARY}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 block truncate text-sm font-semibold text-slate-500 hover:text-emerald-600 transition-colors duration-200"
                >
                  {PHONE_SECONDARY}
                </a>
              </ContactRow>

              <ContactRow
                icon={<Clock size={18} />}
                iconClass="bg-[#6D5BD0]/10 text-[#5B49C0] border-[#6D5BD0]/25"
                label="Business Hours"
              >
                Mon – Fri, 9:00 AM – 5:30 PM IST
                <span className="block text-xs font-semibold text-slate-500 mt-0.5">24/7 SLA support for active clients</span>
              </ContactRow>
            </div>

            {/* Office + Map — grows to match form height on desktop */}
            <div className={`${panelClass} overflow-hidden flex flex-col flex-1`}>
              <div className="flex items-start gap-4 px-5 py-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-navy/8 text-navy border-navy/20">
                  <MapPin size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">Corporate HQ</p>
                  <p className="mt-0.5 text-sm font-semibold leading-relaxed text-navy">{ADDRESS}</p>
                </div>
                <a
                  href="https://maps.app.goo.gl/JKxEePTKEdZVCcX39"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open office location in Google Maps"
                  title="Open in Google Maps"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:border-brand hover:text-brand transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>
              <iframe
                title="SHM Technologies Corporate HQ Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.8105009187317!2d83.3547581!3d17.8152324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a395b2149b5c57b%3A0x6b306b3a0f79d012!2sMadhurawada%2C%20Visakhapatnam%2C%20Andhra%20Pradesh%20530048!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full flex-1 min-h-[240px] border-0 border-t border-slate-200/70"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Validated contact form */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className={`${panelClass} relative h-full overflow-hidden bg-white/85 p-6 sm:p-8 md:p-10`}>
              <div aria-hidden="true" className="pointer-events-none absolute -top-28 -right-20 w-64 h-64 rounded-full bg-brand/12 blur-3xl" />

              <div className="relative">
                {status === 'success' ? (
                  <div role="status" className="min-h-[520px] py-12 px-4 flex flex-col items-center justify-center text-center">
                    <div className="p-4 bg-emerald-500/10 rounded-full border border-emerald-500/20 text-emerald-600 mb-6 motion-safe:animate-bounce">
                      <CheckCircle size={40} />
                    </div>
                    <h3 className="text-2xl font-extrabold text-navy mb-3">Almost Done — Send It on WhatsApp</h3>
                    <p className="text-slate-600 font-medium max-w-sm leading-relaxed">
                      We've opened WhatsApp with your inquiry already typed out. Tap <strong className="text-navy">Send</strong> there and our team will reply within one business day.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
                      <a
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-colors duration-200 hover:bg-[#1EBE5A] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/50 focus-visible:ring-offset-2"
                      >
                        <MessagesSquare size={16} aria-hidden="true" />
                        Open WhatsApp Again
                      </a>
                      <Button variant="secondary" onClick={() => setStatus('idle')}>
                        Send Another Message
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
                    <div>
                      <h3 className="font-montserrat font-extrabold text-xl sm:text-2xl text-navy">
                        Send Us a Message
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 font-medium">
                        Choose what you need — we'll pre-fill the subject for you.
                      </p>
                    </div>

                    {/* Inquiry type segmented control */}
                    <div
                      role="radiogroup"
                      aria-label="Inquiry type"
                      className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-2xl bg-slate-100/80 p-1.5 border border-slate-200/70"
                    >
                      {INQUIRY_OPTIONS.map(({ id, label, icon: Icon }) => {
                        const active = inquiryType === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setInquiryType(id)}
                            className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 ${
                              active
                                ? 'bg-navy text-white shadow-[0_6px_18px_-6px_rgba(11,37,69,0.6)]'
                                : 'text-slate-600 hover:text-navy hover:bg-white'
                            }`}
                          >
                            <Icon size={15} aria-hidden="true" />
                            {label}
                          </button>
                        );
                      })}
                    </div>

                    {status === 'error' && (
                      <div role="alert" className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3">
                        <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" />
                        <p className="text-sm text-red-700 font-medium">{errorMessage}</p>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <Input
                        label="Your Name"
                        autoComplete="name"
                        placeholder="e.g. Mani Shankar"
                        error={errors.name?.message}
                        {...register('name')}
                      />
                      <Input
                        label="Email Address"
                        type="email"
                        autoComplete="email"
                        placeholder="e.g. info@company.com"
                        error={errors.email?.message}
                        {...register('email')}
                      />
                      <Input
                        label="Phone Number"
                        type="tel"
                        autoComplete="tel"
                        placeholder="e.g. +91 98765 43210"
                        error={errors.phone?.message}
                        {...register('phone')}
                      />
                      <Input
                        label="Subject"
                        placeholder="e.g. Custom B2B Software Engineering"
                        error={errors.subject?.message}
                        {...register('subject')}
                      />
                    </div>

                    <Textarea
                      label="Project Scope / Requirements"
                      rows={5}
                      placeholder="Provide details about your software project, timeline, or security goals..."
                      error={errors.message?.message}
                      {...register('message')}
                    />

                    {/* Anti-spam confirmation */}
                    <div className="flex flex-col gap-1.5">
                      <label className="flex items-center gap-3 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          className="w-5 h-5 rounded border-slate-300 bg-white text-navy accent-navy focus:ring-2 focus:ring-brand focus:ring-offset-0 cursor-pointer"
                          aria-invalid={Boolean(errors.spamCheck)}
                          {...register('spamCheck')}
                        />
                        <span className="text-sm text-slate-700 font-medium">
                          I confirm that this is a genuine business inquiry.
                        </span>
                      </label>
                      {errors.spamCheck && (
                        <span role="alert" className="text-xs text-red-600 font-medium pl-8">
                          {errors.spamCheck.message}
                        </span>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        className="w-full sm:w-auto sm:min-w-[220px]"
                        isLoading={status === 'submitting'}
                      >
                        {status === 'submitting' ? 'Opening WhatsApp…' : 'Send via WhatsApp'}
                      </Button>
                      <ul className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 text-xs font-semibold text-slate-500">
                        <li className="flex items-center gap-1.5">
                          <Timer size={14} className="text-brand" aria-hidden="true" />
                          Reply within 24 hours
                        </li>
                        <li className="flex items-center gap-1.5">
                          <ShieldCheck size={14} className="text-emerald-600" aria-hidden="true" />
                          Your details stay private
                        </li>
                      </ul>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
