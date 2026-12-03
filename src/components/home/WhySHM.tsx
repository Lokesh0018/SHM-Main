import React, { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import {
  ShieldCheck, Cpu, BrainCircuit, LineChart, Users, Eye,
  HeartHandshake, ArrowRight, X, CheckCircle, ChevronDown, ChevronUp
} from 'lucide-react';

import securityFirstImg from '../../assets/pillers/security_first.webp';
import enterpriseArchImg from '../../assets/pillers/enterprise_architecture.webp';
import aiAutomationsImg from '../../assets/pillers/ai_powered_automations.webp';
import scalableSystemsImg from '../../assets/pillers/scalable_systems.webp';
import solutionsTeamImg from '../../assets/pillers/solutions_team.webp';
import transparentDevImg from '../../assets/pillers/transparent_dev.webp';
import longTermSupportImg from '../../assets/pillers/long_term_support.webp';

interface PointDetail {
  icon: React.ReactNode;
  title: string;
  desc: string;
  image: string;
  tag: string;
  details: {
    overview: string;
    highlights: string[];
    compliance: string;
  };
}

export function WhySHM() {
  const [selectedPoint, setSelectedPoint] = useState<PointDetail | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const points: PointDetail[] = [
    {
      icon: <ShieldCheck size={20} className="text-brand" />,
      title: "Security First Approach",
      desc: "Our codebases undergo rigorous white-hat auditing, pen-testing, and database boundary checks matching strict ISO-27001 guidelines.",
      image: securityFirstImg,
      tag: "ISO-27001 Certified",
      details: {
        overview: "We treat cyberdefense as an integral part of development. Every API endpoint, SQL database connection, and user session token is protected against OWASP Top 10 security threats.",
        highlights: [
          "Automated Static & Dynamic Code Security Audits",
          "Encrypted REST API Payloads & CSRF Defense",
          "Penetration Testing & Vulnerability Patching"
        ],
        compliance: "ISO-27001, GDPR & SOC2 Type II Standards"
      }
    },
    {
      icon: <Cpu size={20} className="text-navy" />,
      title: "Enterprise Architecture",
      desc: "We write clean, localized, dependency-free code in PHP 8.3 and React 19 designed for high speed and multi-tenant scaling.",
      image: enterpriseArchImg,
      tag: "Sub-500ms Speeds",
      details: {
        overview: "Our modular software architecture separates business logic from presentation layers, ensuring seamless long-term maintenance, zero bloat, and fast response times.",
        highlights: [
          "PHP 8.3 PDO Core Backend Architecture",
          "React 19 & Vite Hydration Optimization",
          "Modular Relational Database Schemas"
        ],
        compliance: "High Performance Lighthouse Benchmark"
      }
    },
    {
      icon: <BrainCircuit size={20} className="text-brand" />,
      title: "AI Powered Automations",
      desc: "We build custom LLM endpoints and automated workflows that process client logs, replacing slow paper processes.",
      image: aiAutomationsImg,
      tag: "Custom AI Engines",
      details: {
        overview: "We integrate custom AI vector pipelines into enterprise portals to automate data processing, summarize customer logs, and generate real-time predictive analytics.",
        highlights: [
          "Private Vector Database & LLM Integrations",
          "Automated Document & Invoice Parsing",
          "Predictive Operations Dashboards"
        ],
        compliance: "Zero Data Leakage & Private Host AI Models"
      }
    },
    {
      icon: <LineChart size={20} className="text-navy" />,
      title: "Highly Scalable Systems",
      desc: "Deploying multi-tenant clusters protected by Cloudflare WAF that maintain sub-second loading speeds under high traffic spikes.",
      image: scalableSystemsImg,
      tag: "99.9% Uptime SLA",
      details: {
        overview: "Our cloud deployments use auto-scaling AWS containers and global Cloudflare CDN edges to handle millions of requests simultaneously without degradation.",
        highlights: [
          "Cloudflare Enterprise WAF Protection",
          "Auto-scaling Container Clusters on AWS/GCP",
          "Redis Caching & Database Index Tuning"
        ],
        compliance: "Distributed Global Edge Deployment"
      }
    },
    {
      icon: <Users size={20} className="text-brand" />,
      title: "Dedicated Solutions Team",
      desc: "You consult directly with our principal architects and cybersecurity auditors who supervise your system delivery sprint by sprint.",
      image: solutionsTeamImg,
      tag: "Direct Access",
      details: {
        overview: "No middle managers or outsourced support. Your project is led directly by principal software architects and senior engineers who understand your domain.",
        highlights: [
          "Dedicated Solutions Engineering Lead",
          "Bi-Weekly Sprint Demos & Architecture Reviews",
          "Direct Slack & Teams Communication Channels"
        ],
        compliance: "100% In-House Senior Engineering Staff"
      }
    },
    {
      icon: <Eye size={20} className="text-navy" />,
      title: "Transparent Development",
      desc: "Get direct staging links, version logs, and pipeline monitoring so you track real project milestones in real time.",
      image: transparentDevImg,
      tag: "Real-Time Tracking",
      details: {
        overview: "We maintain 100% transparency. Every sprint release is deployed to a staging environment where your executive stakeholders can test features in real-time.",
        highlights: [
          "Live Staging Environments & Preview Builds",
          "Detailed Code Changelogs & Milestone Metrics",
          "Transparent Sprint Cost & Timeline Auditing"
        ],
        compliance: "Agile Sprint Transparency Protocol"
      }
    },
    {
      icon: <HeartHandshake size={20} className="text-brand" />,
      title: "Long Term Support SLA",
      desc: "We issue strict maintenance covenants, secure continuous backup configs, and optimize API indexes to ensure 99.9% uptime.",
      image: longTermSupportImg,
      tag: "24/7 SLA Support",
      details: {
        overview: "We stand behind our code. Our SLA contracts guarantee continuous system monitoring, security patch deployments, and rapid incident response.",
        highlights: [
          "24/7 Server Operations Center Monitoring",
          "Automated Hourly Database Offsite Backups",
          "Guaranteed 1-Hour Emergency SLA Response"
        ],
        compliance: "Strict Corporate SLA Guarantee"
      }
    }
  ];

  // Show 4 cards initially, or all 7 when expanded
  const displayedPoints = isExpanded ? points : points.slice(0, 4);

  return (
    <section className="relative py-24 md:py-32 px-6 bg-slate-50 overflow-hidden border-t border-slate-200">
      {/* Background glow shadow */}
      <div className="absolute w-[400px] h-[400px] bg-brand/5 rounded-full blur-[100px] top-10 left-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-16">
          <span className="font-orbitron font-extrabold text-xs tracking-widest text-brand uppercase block mb-3">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-navy mb-4">
            Why Businesses Choose SHM Technologies
          </h2>
          <p className="text-slate-700 font-medium text-sm sm:text-base">
            How we translate complex corporate operations into secure, high-yield digital portals.
          </p>
        </div>

        {/* First 4 Cards Display Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          <AnimatePresence>
            {displayedPoints.map((pt, i) => (
              <m.div
                key={pt.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex"
              >
                <Card className="flex flex-col justify-between w-full h-full relative group transition-all duration-300 hover:-translate-y-1.5 border border-slate-200 hover:border-brand bg-white shadow-sm hover:shadow-xl overflow-hidden !p-0">
                  {/* Clean Card Top Image Header (NO icon cubes covering image) */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <img loading="lazy" decoding="async" 
                      src={pt.image}
                    width={600}
                    height={400} 
                      alt={pt.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent" />
                    
                    {/* Tag Badge */}
                    <span className="absolute top-3 right-3 font-orbitron text-[10px] font-bold text-navy bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-slate-200 shadow-sm uppercase tracking-wider">
                      {pt.tag}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <div className="flex items-center gap-2.5 mb-3">
                        <div className="p-2 rounded-lg bg-slate-100 border border-slate-200/60 shrink-0 group-hover:border-brand transition-colors">
                          {pt.icon}
                        </div>
                        <h3 className="font-montserrat font-extrabold text-base text-navy group-hover:text-brand transition-colors leading-snug">
                          {pt.title}
                        </h3>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium mb-6">
                        {pt.desc}
                      </p>
                    </div>

                    <button 
                      onClick={() => setSelectedPoint(pt)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-navy hover:text-brand transition-colors cursor-pointer group/btn"
                    >
                      <span>Learn More</span>
                      <ArrowRight size={14} className="transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </Card>
              </m.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View All Option Down Below the Cards */}
        <div className="mt-12 flex items-center justify-center">
          <Button
            variant="secondary"
            size="lg"
            className="text-xs font-extrabold uppercase tracking-widest px-8 py-3.5 shadow-md flex items-center gap-2 border border-slate-300 hover:border-brand"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <span>{isExpanded ? "Show Less" : "View All 7 Value Pillars"}</span>
            {isExpanded ? <ChevronUp size={16} className="text-brand" /> : <ChevronDown size={16} className="text-brand" />}
          </Button>
        </div>

      </div>

      {/* SINGLE CARD DETAIL MODAL */}
      <AnimatePresence>
        {selectedPoint && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <m.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-slate-200 shadow-2xl rounded-2xl max-w-xl w-full p-6 sm:p-8 text-left relative overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedPoint(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="relative h-48 rounded-xl overflow-hidden mb-6 border border-slate-200">
                <img src={selectedPoint.image}
                    width={600}
                    height={400} alt={selectedPoint.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-3 text-white">
                  <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg border border-white/30 text-white">
                    {selectedPoint.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-orbitron uppercase tracking-widest text-brand font-bold block">
                      {selectedPoint.tag}
                    </span>
                    <h3 className="text-xl font-extrabold text-white">{selectedPoint.title}</h3>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed font-medium mb-6">
                {selectedPoint.details.overview}
              </p>

              <div className="mb-6">
                <h4 className="font-orbitron font-extrabold text-xs text-navy uppercase tracking-wider mb-3">
                  Technical Specifications &amp; Standards
                </h4>
                <div className="space-y-2">
                  {selectedPoint.details.highlights.map((hl, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-700 font-semibold">
                      <CheckCircle size={15} className="text-brand shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-orbitron font-bold text-slate-500 uppercase">
                  {selectedPoint.details.compliance}
                </span>
                <Button variant="primary" size="sm" className="text-xs font-bold" onClick={() => setSelectedPoint(null)}>
                  Close
                </Button>
              </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}

export default WhySHM;
