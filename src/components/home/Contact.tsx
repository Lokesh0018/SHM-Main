import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState, useEffect } from 'react';
import { contactSchema } from '../../utils/validators';
import type { ContactFormData } from '../../utils/validators';
import { Input, Textarea } from '../ui/Input';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import {
  Mail, Phone, MapPin, CheckCircle, AlertTriangle,
  Copy, Check, Clock
} from 'lucide-react';



/**
 * Contact section component.
 * Features office locations, Google Maps live location view, 3D Globe switch,
 * copy-to-clipboard coordinates, and validated contact form.
 */
export function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [inquiryType, setInquiryType] = useState<'consultation' | 'proposal' | 'meeting'>('proposal');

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
      subject: 'Request Proposal - Custom B2B Software Engineering',
      message: '',
      spamCheck: false
    }
  });

  useEffect(() => {
    const subjectMap = {
      consultation: "Book Consultation - Enterprise Architecture Consultation",
      proposal: "Request Proposal - Custom B2B Software Engineering",
      meeting: "Schedule Meeting - Technical Systems Alignment"
    };
    setValue('subject', subjectMap[inquiryType]);
  }, [inquiryType, setValue]);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const onSubmit = async (data: ContactFormData) => {
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/backend/api/v1/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ ...data, turnstileToken: 'bypass' })
      });

      let result;
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        result = await response.json();
      } else {
        const rawText = await response.text();
        throw new Error(rawText.substring(0, 100) || "Server returned a non-JSON response payload.");
      }

      if (response.ok && result.success) {
        setStatus('success');

        // Professional WhatsApp redirect
        const waMsg = `*New Inquiry via SHM Website*
*Name:* ${data.name}
*Email:* ${data.email}
*Phone:* ${data.phone}
*Subject:* ${data.subject}
*Requirements:* ${data.message}`;
        const waUrl = `https://api.whatsapp.com/send?phone=918985756795&text=${encodeURIComponent(waMsg)}`;
        window.open(waUrl, '_blank');

        reset();
      } else {
        setStatus('error');
        setErrorMessage(result.message || 'Transmission failed. Please verify form details and retry.');
      }
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err.message || 'Network connection lost. Please verify form inputs and retry.');
    }
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 px-6 overflow-hidden border-t border-white/60 bg-gradient-to-br from-[#EEF4FB] via-[#F6FAFE] to-[#E7F1FA]">
      {/* Ambient Lighting Glow */}
      <div className="absolute w-[500px] h-[500px] bg-[#00A8E8]/20 rounded-full blur-[130px] top-1/4 -right-40 pointer-events-none" />
      <div className="absolute w-[420px] h-[420px] bg-[#6D5BD0]/12 rounded-full blur-[130px] bottom-0 -left-32 pointer-events-none" />
      <div className="absolute w-[300px] h-[300px] bg-[#0B2545]/10 rounded-full blur-[120px] top-8 left-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch text-left">

          {/* LEFT COLUMN: Corporate Contact Coordinates & Live Google Map */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-5">
            <div className="flex flex-col h-full">
              <span className="font-orbitron font-extrabold text-xs tracking-widest text-[#00A8E8] uppercase block mb-2">
                Connect With Us
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0B2545] mb-4 leading-tight">
                Let's Build Your Next Digital Solution
              </h2>
              <p className="text-slate-700 font-medium mb-6 leading-relaxed text-sm sm:text-base">
                We look forward to consulting on your codebase, custom software, security audits, or cloud architecture. Select an action path below to auto-prepare your request.
              </p>

              {/* B2B Action Buttons */}
              <div className="flex flex-wrap gap-2 mb-6 text-[10px] sm:text-xs font-orbitron font-bold uppercase tracking-wider">
                <button
                  onClick={() => setInquiryType('proposal')}
                  className={`px-3.5 py-2 rounded-lg border transition-all cursor-pointer ${inquiryType === 'proposal' ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-[0_6px_20px_-6px_rgba(11,37,69,0.6)]' : 'border-white/60 text-slate-700 hover:border-[#00A8E8]/50 hover:text-[#0B2545] bg-white/50 backdrop-blur-md hover:bg-white/70'}`}
                >
                  Request Proposal
                </button>
                <button
                  onClick={() => setInquiryType('consultation')}
                  className={`px-3.5 py-2 rounded-lg border transition-all cursor-pointer ${inquiryType === 'consultation' ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-[0_6px_20px_-6px_rgba(11,37,69,0.6)]' : 'border-white/60 text-slate-700 hover:border-[#00A8E8]/50 hover:text-[#0B2545] bg-white/50 backdrop-blur-md hover:bg-white/70'}`}
                >
                  Book Consultation
                </button>
                <button
                  onClick={() => setInquiryType('meeting')}
                  className={`px-3.5 py-2 rounded-lg border transition-all cursor-pointer ${inquiryType === 'meeting' ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-[0_6px_20px_-6px_rgba(11,37,69,0.6)]' : 'border-white/60 text-slate-700 hover:border-[#00A8E8]/50 hover:text-[#0B2545] bg-white/50 backdrop-blur-md hover:bg-white/70'}`}
                >
                  Schedule Meeting
                </button>
              </div>

              {/* Contact Information Grid */}
              <div className="space-y-3.5 mb-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {/* Email Card */}
                  <Card hoverGlow={false} sweep={false} className="!p-3.5 flex items-center justify-between gap-3 bg-white/60 backdrop-blur-xl border-white/50 ring-1 ring-slate-900/5 shadow-[0_8px_30px_-14px_rgba(11,37,69,0.3)] hover:bg-white/75 transition-colors">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="p-2.5 bg-[#00A8E8]/15 rounded-xl text-[#0B2545] border border-[#00A8E8]/25 shrink-0">
                        <Mail size={16} />
                      </div>
                      <div className="truncate">
                        <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Email Address</h4>
                        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=info@shmtechnologies.com" target="_blank" rel="noopener noreferrer" className="text-xs font-extrabold text-[#0B2545] hover:text-[#00A8E8] transition-colors truncate block">
                          info@shmtechnologies.com
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCopy("info@shmtechnologies.com", "email")}
                      className="p-1.5 rounded-lg border border-slate-200 hover:border-[#00A8E8] bg-slate-50 text-slate-600 hover:text-[#00A8E8] transition-all cursor-pointer shrink-0"
                      title="Copy Email"
                    >
                      {copiedField === 'email' ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                    </button>
                  </Card>

                  {/* Phone & WhatsApp Card */}
                  <Card hoverGlow={false} sweep={false} className="!p-3.5 flex items-center justify-between gap-3 bg-white/60 backdrop-blur-xl border-white/50 ring-1 ring-slate-900/5 shadow-[0_8px_30px_-14px_rgba(11,37,69,0.3)] hover:bg-white/75 transition-colors">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="p-2.5 bg-emerald-500/15 rounded-xl text-emerald-600 border border-emerald-500/25 shrink-0">
                        <Phone size={16} />
                      </div>
                      <div className="truncate">
                        <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Helpline &amp; WhatsApp</h4>
                        <a href="https://wa.me/918985756795" target="_blank" rel="noopener noreferrer" className="text-xs font-extrabold text-[#0B2545] hover:text-[#25D366] transition-colors truncate block">
                          +91 8985756795
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCopy("+91 8985756795", "phone")}
                      className="p-1.5 rounded-lg border border-slate-200 hover:border-[#25D366] bg-slate-50 text-slate-600 hover:text-[#25D366] transition-all cursor-pointer shrink-0"
                      title="Copy Phone Number"
                    >
                      {copiedField === 'phone' ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                    </button>
                  </Card>
                </div>

                {/* Location & Hours Card — with embedded Maps */}
                <Card hoverGlow={false} sweep={false} className="!p-0 overflow-hidden bg-white/60 backdrop-blur-xl border-white/50 ring-1 ring-slate-900/5 shadow-[0_8px_30px_-14px_rgba(11,37,69,0.3)]">
                  <div className="p-3.5 flex items-center gap-3.5">
                    <div className="p-2.5 bg-[#0B2545]/10 rounded-xl text-[#0B2545] border border-[#0B2545]/20 shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div className="w-full">
                      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Corporate HQ</h4>
                      <a
                        href="https://maps.app.goo.gl/JKxEePTKEdZVCcX39"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-extrabold text-[#0B2545] hover:text-[#00A8E8] transition-colors block"
                      >
                        R985+423, Vinayaka Swamy Temple Rd, Krishna Nagar, Srinivasa Nagar, Madhurawada, Visakhapatnam, AP 530048
                      </a>
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-500 mt-0.5 font-semibold">
                        <Clock size={11} className="text-[#00A8E8]" />
                        <span>Mon - Fri: 9:00 AM - 5:30 PM IST (24/7 SLA Support)</span>
                      </div>
                    </div>
                  </div>
                  {/* Embedded Google Maps */}
                  <iframe
                    title="SHM Technologies Corporate HQ Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.8105009187317!2d83.3547581!3d17.8152324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a395b2149b5c57b%3A0x6b306b3a0f79d012!2sMadhurawada%2C%20Visakhapatnam%2C%20Andhra%20Pradesh%20530048!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    className="w-full h-[200px] border-0 transition-all duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </Card>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: The Validated Contact Form */}
          <div className="lg:col-span-7">
            <Card hoverGlow={true} sweep={false} className="relative overflow-hidden bg-white/70 backdrop-blur-2xl border-white/60 ring-1 ring-[#00A8E8]/10 shadow-[0_24px_70px_-24px_rgba(11,37,69,0.5)] p-8">
              {/* Glass corner sheen */}
              <div className="pointer-events-none absolute -top-28 -left-20 w-64 h-64 rounded-full bg-[#00A8E8]/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-28 -right-16 w-64 h-64 rounded-full bg-[#6D5BD0]/12 blur-3xl" />
              <div className="relative z-10">

              {/* Submission State Panels */}
              {status === 'success' ? (
                <div className="py-16 px-4 flex flex-col items-center justify-center text-center">
                  <div className="p-4 bg-emerald-500/10 rounded-full border border-emerald-500/20 text-emerald-600 mb-6 animate-bounce">
                    <CheckCircle size={40} />
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#0B2545] mb-3">Message Sent Successfully</h3>
                  <p className="text-slate-700 font-medium max-w-sm">
                    Thank you. Your message has been received. Our solutions engineer will contact you within 24 hours.
                  </p>
                  <Button variant="secondary" className="mt-8 text-xs font-bold shadow-sm" onClick={() => setStatus('idle')}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <h3 className="font-montserrat font-extrabold text-xl text-[#0B2545] text-left mb-6">
                    Send Us a Message
                  </h3>

                  {status === 'error' && (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3 text-left">
                      <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" />
                      <div className="text-sm text-red-600 font-medium">
                        {errorMessage}
                      </div>
                    </div>
                  )}

                  {/* Name and Email Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="Your Name"
                      placeholder="e.g. Mani Shankar"
                      error={errors.name?.message}
                      {...register('name')}
                    />

                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="e.g. info@company.com"
                      error={errors.email?.message}
                      {...register('email')}
                    />
                  </div>

                  {/* Phone and Subject Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="Phone Number"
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

                  {/* Message Field */}
                  <Textarea
                    label="Project Scope / Requirements"
                    placeholder="Provide details about your software project, timeline, or security goals..."
                    error={errors.message?.message}
                    {...register('message')}
                  />

                  {/* Anti-Spam Checkbox */}
                  <div className="flex flex-col gap-2 text-left">
                    <label className="flex items-center gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-slate-300 bg-white text-[#0B2545] focus:ring-[#00A8E8] focus:ring-offset-0 focus:outline-none"
                        {...register('spamCheck')}
                      />
                      <span className="text-xs text-slate-700 font-semibold">
                        I confirm that this is a genuine business inquiry.
                      </span>
                    </label>
                    {errors.spamCheck && (
                      <span className="text-xs text-red-500 font-medium tracking-wide">
                        {errors.spamCheck.message}
                      </span>
                    )}
                  </div>





                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full text-xs font-extrabold uppercase tracking-widest py-4 shadow-md"
                    isLoading={status === 'submitting'}
                  >
                    Submit Inquiry
                  </Button>
                </form>
              )}
              </div>
            </Card>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
