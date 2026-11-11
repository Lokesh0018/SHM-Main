import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { Card } from '../ui/Card';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <Card className="!p-0 overflow-hidden bg-white border-slate-200 shadow-sm" hoverGlow={false} sweep={false}>
      <button 
        onClick={onToggle}
        className="w-full p-6 md:p-8 flex items-center justify-between gap-4 select-none cursor-pointer text-left focus:outline-none focus:bg-slate-50 focus:ring-1 focus:ring-[#00A8E8]/30"
        aria-expanded={isOpen}
      >
        <h3 className="font-montserrat font-extrabold text-base md:text-lg text-[#0B2545]">
          {question}
        </h3>
        <span className="p-1.5 rounded bg-slate-100 text-[#0B2545] shrink-0" aria-hidden="true">
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="px-6 md:px-8 pb-6 md:pb-8 text-left text-sm md:text-base text-slate-700 border-t border-slate-100 pt-4 leading-relaxed font-normal">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

/**
 * FAQ section containing accordion menus.
 */
export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const staticFaqs = [
    {
      question: "What is your typical project duration for enterprise applications?",
      answer: "A standard corporate web application takes approximately 4-8 weeks. Complex cloud databases, custom ERP tools, or automated AI processing platforms require 8-16 weeks. Every project is scoped, documented, and delivered via staged sprints."
    },
    {
      question: "How are your pricing models structured for enterprise systems?",
      answer: "We offer clear project-based pricing or dedicated monthly engineering support agreements depending on scope complexity. Every proposal includes a detailed breakdown of server fees, maintenance support hours, and system setup timelines."
    },
    {
      question: "What level of post-deployment support and maintenance do you offer?",
      answer: "We offer comprehensive service level agreements (SLAs) including 24/7 server monitoring, cloud node optimizations, continuous DB backups, and secure updates to keep your systems running at 99.9% uptime."
    },
    {
      question: "How does SHM Technologies manage cybersecurity and data compliance?",
      answer: "We treat cyberdefense as a core component of development. Every application is configured to mitigate injections, sanitize inputs, enforce strict CSP headers, prevent cross-site scripting (XSS), and secure REST APIs. We audit database clusters against ISO-27001 and GDPR compliance schemas."
    },
    {
      question: "How do you handle cloud architecture and global edge deployment?",
      answer: "We build load-balanced cloud systems on AWS and GCP with Docker, scaling automatically during traffic spikes. We integrate Cloudflare CDN edges to accelerate static bundles and load layouts in under 500ms globally."
    }
  ];

  const faqsList = staticFaqs;

  return (
    <section className="relative py-24 md:py-32 px-6 bg-white overflow-hidden border-t border-slate-200">
      {/* Background glow shadow */}
      <div className="absolute w-[400px] h-[400px] bg-[#00A8E8]/5 rounded-full blur-[100px] -bottom-40 left-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="font-orbitron font-extrabold text-xs tracking-widest text-[#00A8E8] uppercase block mb-3">
            Questions &amp; Answers
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0B2545] mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-700 font-medium max-w-xl mx-auto">
            Everything you need to know about our technology consulting pipelines, security safeguards, and deployment processes.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqsList.map((faq, i) => (
            <FAQItem
              key={i}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
