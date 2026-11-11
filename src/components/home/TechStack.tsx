import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { 
  Layers, 
  Server, 
  Smartphone, 
  BrainCircuit, 
  Cloud, 
  Database, 
  ShieldCheck, 
  Workflow,
  Sparkles,
  ArrowRight,
  X
} from 'lucide-react';

interface TechItem {
  name: string;
  logo: React.ReactNode;
}

interface TechCategory {
  id: string;
  name: string;
  role: string;
  icon: React.ReactNode;
  techs: TechItem[];
}

interface TechDefinition {
  name: string;
  category: string;
  description: string;
  language: string;
}

/* ========================================================================= */
/* OFFICIAL TECHNOLOGY LOGOS & TECHNICAL MARKS                               */
/* ========================================================================= */

const TechLogos = {
  // 1. Frontend & Web
  react: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#00D8FF" strokeWidth="1.6" className="w-4 h-4">
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.8" fill="#00D8FF" />
    </svg>
  ),
  typescript: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path fill="#ffffff" d="M11.75 14.34c-.2.72-.6 1.28-1.2 1.67-.61.39-1.37.59-2.28.59-1.04 0-1.92-.26-2.65-.79-.72-.53-1.16-1.3-1.32-2.31l2.25-.45c.08.57.31.99.68 1.26.37.27.84.41 1.41.41.51 0 .91-.11 1.2-.34.29-.23.44-.55.44-.96 0-.32-.1-.58-.3-.79-.2-.21-.49-.39-.88-.54-.39-.15-.9-.33-1.53-.54-.86-.29-1.5-.66-1.92-1.12-.42-.46-.63-1.07-.63-1.84 0-.91.35-1.63 1.05-2.16.7-.53 1.61-.79 2.73-.79 1.01 0 1.85.25 2.52.75.67.5 1.06 1.2 1.17 2.1l-2.22.42c-.06-.46-.24-.8-.54-1.02-.3-.22-.72-.33-1.26-.33-.48 0-.85.11-1.11.33-.26.22-.39.51-.39.87 0 .3.1.55.3.75.2.2.62.4 1.26.61.85.28 1.49.57 1.92.87.43.3.73.67.9 1.11.17.44.25.95.25 1.53 0 .4-.07.82-.21 1.26zm6.83-7.58v2.09h-3.08v9.42h-2.58V8.85h-3.08V6.76h8.74z" />
    </svg>
  ),
  nextjs: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <circle cx="12" cy="12" r="12" fill="#000000" />
      <path fill="#ffffff" d="M15.5 17.5l-6.8-8.8H7v10h2v-6.9l5.6 7.2c.3.4.7.5 1.2.5.9 0 1.7-.7 1.7-1.6v-7.2h-2v6.8z" />
      <rect x="15" y="7" width="2" height="6.5" fill="#ffffff" />
    </svg>
  ),
  vite: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#BD34FE" d="M23.3 3.6l-10.7 19c-.3.5-1 .5-1.3 0L.7 3.6c-.3-.6.1-1.3.8-1.3l10-1.2c.3 0 .7 0 1 .1l10 2.4c.7.2.9 1 .8 1.6z" />
      <path fill="#FFD62E" d="M12.8 1.2l-6.7 13.5c-.2.4.1.8.5.8h4.2l-1.9 6.5c-.1.5.5.8.8.5l9.2-12.7c.3-.4 0-.9-.5-.9h-4.3l2.8-6.9c.2-.5-.4-.9-.8-.8h-3.3z" />
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="#38BDF8" className="w-4 h-4">
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
    </svg>
  ),

  // 2. Backend & APIs
  nodejs: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#539E43" d="M12 2.2L2.5 7.7v11l9.5 5.5 9.5-5.5v-11L12 2.2zm0 2.3l7.5 4.3v8.6L12 21.7l-7.5-4.3V8.8L12 4.5z" />
      <path fill="#539E43" d="M12 7.5a4.5 4.5 0 00-4.5 4.5c0 2.48 2.02 4.5 4.5 4.5 2.1 0 3.86-1.44 4.34-3.4h-2.13a2.38 2.38 0 01-2.21 1.4c-1.32 0-2.38-1.06-2.38-2.5s1.06-2.5 2.38-2.5c.98 0 1.82.6 2.17 1.45h2.15A4.52 4.52 0 0012 7.5z" />
    </svg>
  ),
  golang: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#00ACD7" d="M1.81 10.19a4.84 4.84 0 0 1 4.7-3.79c2.3 0 4.14 1.52 4.67 3.62h-2.24a2.53 2.53 0 0 0-2.43-1.66c-1.4 0-2.55 1.13-2.55 2.56 0 1.43 1.15 2.56 2.55 2.56.96 0 1.8-.54 2.2-1.34H6.4v-1.96h4.84v4.9h-1.8v-1.12a4.67 4.67 0 0 1-2.93 1.37 4.84 4.84 0 0 1-4.7-5.14zm13.12-3.79c2.72 0 4.93 2.21 4.93 4.93s-2.21 4.93-4.93 4.93-4.93-2.21-4.93-4.93 2.21-4.93 4.93-4.93zm0 2.04c-1.6 0-2.89 1.29-2.89 2.89s1.29 2.89 2.89 2.89 2.89-1.29 2.89-2.89-1.29-2.89-2.89-2.89z" />
    </svg>
  ),
  python: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#3776AB" d="M11.9 1.5c-3.1 0-4.9.4-4.9 2v3.1h5v.8H5.1c-1.6 0-3 1-3 3.1 0 2.2 1.3 3.1 3 3.1h1.7v-2.3c0-1.7 1.4-3.1 3.1-3.1h5v-1.7c0-1.6-1.5-5-8-5zm-1.8 1.6c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9z" />
      <path fill="#FFD43B" d="M12.1 22.5c3.1 0 4.9-.4 4.9-2v-3.1h-5v-.8h6.9c1.6 0 3-1 3-3.1 0-2.2-1.3-3.1-3-3.1h-1.7v2.3c0 1.7-1.4 3.1-3.1 3.1h-5v1.7c0 1.6 1.5 5 8 5zm1.8-1.6c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z" />
    </svg>
  ),
  restApi: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#00A8E8" strokeWidth="1.8" className="w-4 h-4">
      <rect x="2" y="6" width="20" height="12" rx="3" />
      <circle cx="7" cy="12" r="1.5" fill="#00A8E8" />
      <path d="M11 12h6M14 9.5l2.5 2.5-2.5 2.5" />
    </svg>
  ),
  csharpJava: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#239120" d="M12 2L3 7.2v9.6L12 22l9-5.2V7.2L12 2zm-1.5 13.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5c1.3 0 2.4.7 3 1.8l-1.5.9c-.3-.6-.9-1-1.5-1-1 0-1.8.8-1.8 1.8s.8 1.8 1.8 1.8c.6 0 1.2-.4 1.5-1l1.5.9c-.6 1.1-1.7 1.8-3 1.8zm6.5-1.5h-1.2v1.2h-.8V14h-1.2v-.8h1.2V12h-1.2v-.8h1.2v-1.2h.8V11H17v.8h-1.2v1.2H17v1z" />
    </svg>
  ),

  // 3. Mobile Engineering
  flutter: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#02569B" d="M14.3 2.5L3.8 13l3.3 3.3L20.8 2.5h-6.5z" />
      <path fill="#0175C2" d="M14.3 12.3l-5.3 5.3 5.3 5.4h6.5l-8.5-8.6 2-2.1z" />
      <path fill="#29B6F6" d="M9 17.6l3.3 3.4 8.5-8.5h-6.5z" />
    </svg>
  ),
  swift: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#F05138" d="M21.5 16.8c-.1.2-.2.3-.3.5-1.6 2.3-3.9 4-6.6 4.9-3.7 1.2-7.8.4-10.9-2.1 4.7 1.3 9.7-.5 12.2-4.5-2.8 1.5-6.2 1.4-8.8-.2-2.6-1.7-4-4.5-3.8-7.5C5.8 11.2 9.5 14 13.9 14.5c.7.1 1.4.1 2.1 0-1.8-1.5-3.1-3.6-3.7-6-1.6 2.1-3.7 3.7-6.2 4.7 1.9-3 4.7-5.2 8-6.4 1.3-.5 2.8-.7 4.2-.7 1.8 0 3.3.4 3.3.4s-1.5 1.5-2.3 3.2c2.1-1.3 3.5-3.5 3.5-3.5s-.3 3.2-1.3 5.6c-.6 1.5-1.4 2.8-2.5 3.8 1 .4 2.1.7 3.2.7.2 0 .4 0 .6-.1-.4.3-.8.6-1.3.9z" />
    </svg>
  ),
  kotlin: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#7F52FF" d="M22 2H2v20h20L12 12l10-10z" />
      <path fill="#C711E1" d="M2 22l10-10L2 2v20z" />
      <path fill="#E44857" d="M22 22L12 12 2 22h20z" />
    </svg>
  ),

  // 4. AI & Intelligence
  llm: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#8B5CF6" strokeWidth="1.8" className="w-4 h-4">
      <circle cx="6" cy="6" r="2.5" fill="#8B5CF6" fillOpacity="0.2" />
      <circle cx="18" cy="6" r="2.5" fill="#8B5CF6" fillOpacity="0.2" />
      <circle cx="12" cy="18" r="2.5" fill="#8B5CF6" fillOpacity="0.2" />
      <path d="M8.2 7.2l7.6 0M7.5 8.2l3.2 7.6M16.5 8.2l-3.2 7.6" />
    </svg>
  ),
  rag: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#6366F1" strokeWidth="1.8" className="w-4 h-4">
      <rect x="3" y="4" width="18" height="6" rx="2" />
      <rect x="3" y="14" width="18" height="6" rx="2" />
      <circle cx="7" cy="7" r="1" fill="#6366F1" />
      <circle cx="7" cy="17" r="1" fill="#6366F1" />
      <path d="M15 10v4M12 12h6" />
    </svg>
  ),
  vector: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#0EA5E9" strokeWidth="1.8" className="w-4 h-4">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="2.5" fill="#0EA5E9" />
      <path d="M12 4v4M12 16v4M4 12h4M16 12h4" />
    </svg>
  ),

  // 5. Cloud & Edge
  aws: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#FF9900" d="M18.8 17.5c-2.8 2-6.5 2.7-10 1.6-1.8-.6-3.4-1.6-4.8-2.9-.3-.3-.1-.7.3-.6 3.6 1.4 7.7 1.3 11.2-.4.5-.3 1 .4.6.8-.4.4-.8.7-1.3 1.1l3.5.3c.4 0 .7-.3.5-.7l-1.5-3.3c-.3-.5-1-.2-1 .4l.5 3.7z" />
      <path fill="#232F3E" d="M7.7 8.5c-.8.8-1.3 2-1.3 3.3 0 2.2 1.5 3.7 3.5 3.7 1.2 0 2.2-.6 2.8-1.5v1.2h2.2V6.8h-2.2v1.3c-.6-.9-1.6-1.5-2.8-1.5-2 0-3.5 1.5-3.5 3.7zm2.3 4.8c-1.3 0-2.2-.9-2.2-2.3s.9-2.3 2.2-2.3 2.2.9 2.2 2.3-.9 2.3-2.2 2.3z" />
    </svg>
  ),
  docker: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#2496ED" d="M13.9 10.3h1.8v1.8h-1.8zm-2.4 0h1.8v1.8h-1.8zm-2.4 0h1.8v1.8H9.1zm-2.4 0h1.8v1.8H6.7zm4.8-2.4h1.8v1.8h-1.8zm-2.4 0h1.8v1.8H9.1zm-2.4 0h1.8v1.8H6.7zm4.8-2.4h1.8v1.8h-1.8zM23.9 12c-.5-.4-1.6-.6-2.5-.2-.2-.5-.7-1-1.3-1.4l-.6-.4-.4.6c-.5.8-.7 1.8-.7 2.8 0 .3 0 .6.1.9-1.2.6-2.9.8-4.8.8H2.4c-.4 0-.8.3-.9.7-.8 3.5 1.2 7 5.1 7 5.7 0 9.8-3.3 11.2-6.5 1.9.1 3.9-.8 4.6-2.5.2-.4.1-.7-.1-.9z" />
    </svg>
  ),
  kubernetes: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#326CE5" d="M12 2l8.7 5v10L12 22l-8.7-5V7L12 2zm0 2.3L5.3 8.1v7.8L12 19.7l6.7-3.8V8.1L12 4.3zm0 3.2a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zm-1 3.5h2v2h-2v-2z" />
    </svg>
  ),
  cloudflare: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#F38020" d="M18.6 10.1c-.5-2.6-2.8-4.6-5.5-4.6-2.3 0-4.3 1.4-5.2 3.4-1.9.2-3.4 1.8-3.4 3.7 0 2.1 1.7 3.8 3.8 3.8h10.2c1.9 0 3.5-1.6 3.5-3.5 0-1.7-1.3-3.2-2.9-3.4-.1.2-.3.4-.5.6z" />
      <path fill="#FAAE40" d="M19.8 12.9c0-1.7-1.3-3.2-2.9-3.4-.5-2.6-2.8-4.6-5.5-4.6-1.5 0-2.9.6-3.9 1.6 1.4-.4 2.9-.3 4.2.4 1.2.7 2.1 1.8 2.4 3.2.7.2 1.3.6 1.8 1.1 1.2.1 2.3.9 2.7 2.1.8-.1 1.2-.3 1.2-.4z" />
    </svg>
  ),

  // 6. Databases & Storage
  postgresql: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#336791" d="M17.5 8.7c-.4-.7-1-1.3-1.8-1.7-.8-.4-1.8-.6-2.8-.5-.8.1-1.6.4-2.2.9-.6.5-1.1 1.2-1.3 2-.3.8-.3 1.7-.1 2.5.2.8.6 1.5 1.2 2.1.6.6 1.4 1 2.2 1.2.8.2 1.7.1 2.5-.2.8-.3 1.5-.9 2-1.6.5-.7.8-1.6.8-2.5 0-.8-.2-1.6-.5-2.2zm-4.7 5c-.4 0-.8-.2-1.1-.4-.3-.3-.5-.7-.5-1.1s.2-.8.5-1.1c.3-.3.7-.4 1.1-.4s.8.2 1.1.4c.3.3.5.7.5 1.1s-.2.8-.5 1.1c-.3.2-.7.4-1.1.4z" />
      <path fill="#336791" d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm7 13.5c-.7 1.7-2 3.1-3.6 3.9-1.7.8-3.6 1-5.4.5-1.8-.5-3.4-1.6-4.5-3.1-1.1-1.5-1.6-3.4-1.4-5.3.2-1.8 1.1-3.5 2.5-4.8 1.4-1.2 3.2-1.9 5.1-1.9 1.4 0 2.7.4 3.9 1.1 1.2.7 2.1 1.8 2.7 3.1.6 1.3.8 2.7.5 4.1-.3 1.4-1 2.7-2 3.7.8.2 1.5.7 2 1.3.1.2.2.3.2.4z" />
    </svg>
  ),
  mysql: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#00758F" d="M12.5 4.2C8.3 4.2 4.8 7 3.7 11c1.2-1.6 3.1-2.7 5.2-2.7 1.8 0 3.5.8 4.6 2.2 1.2 1.5 1.7 3.4 1.4 5.3-.3 1.9-1.5 3.5-3.2 4.4 2.8.2 5.5-.8 7.4-2.8 2.1-2.2 3-5.3 2.4-8.3-.6-3-2.8-5.4-5.7-6.2-.9-.2-1.8-.3-2.8-.3-.5 0-1 .1-1.5.2 1.5-.7 3.1-1 4.8-.9-2.3-1.3-4.6-1.9-7-1.8z" />
      <path fill="#F29111" d="M9 13.5c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5 1.5-.7 1.5-1.5-.7-1.5-1.5-1.5z" />
    </svg>
  ),
  redis: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#DC382D" d="M21.5 8.2l-9-4.8c-.3-.2-.7-.2-1 0l-9 4.8c-.3.2-.5.5-.5.8v7.6c0 .3.2.6.5.8l9 4.8c.2.1.3.1.5.1s.3 0 .5-.1l9-4.8c.3-.2.5-.5.5-.8V9c0-.3-.2-.6-.5-.8zm-9.5-3.1l7.1 3.8-2.6 1.4-7.1-3.8 2.6-1.4zm-7.6 4.7l7.1 3.8v3.4l-7.1-3.8V9.8zm8.6 10.6l-7.1-3.8v-3.4l7.1 3.8v3.4zm1-3.4l7.1-3.8v3.4l-7.1 3.8v-3.4zm0-5.1l-2.6-1.4 7.1-3.8 2.6 1.4-7.1 3.8z" />
    </svg>
  ),
  mongodb: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#47A248" d="M12 1.5s-5.8 4.8-5.8 11.2c0 4.8 3.5 8.8 5.8 9.8 2.3-1 5.8-5 5.8-9.8C17.8 6.3 12 1.5 12 1.5zm.2 18.2c-.1 0-.1 0 0 0-.8-.4-4.2-3.3-4.2-7.9 0-4.2 3.1-7.7 4.2-8.8v16.7zm1.6-.9V4.6c1.1 1.2 4.2 4.7 4.2 8.8 0 4.4-3.1 7.2-4.2 7.7z" />
    </svg>
  ),

  // 7. Cyber Defense
  owasp: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#00A8E8" strokeWidth="1.8" className="w-4 h-4">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  pentest: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#EF4444" strokeWidth="1.8" className="w-4 h-4">
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M7 9l3 3-3 3M13 15h4" />
    </svg>
  ),
  oauth: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#3B82F6" strokeWidth="1.8" className="w-4 h-4">
      <circle cx="8" cy="12" r="4" />
      <path d="M12 12h9M18 9v6M15 12v3" />
    </svg>
  ),
  encryption: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#10B981" strokeWidth="1.8" className="w-4 h-4">
      <rect x="4" y="10" width="16" height="11" rx="2.5" />
      <path d="M8 10V7a4 4 0 018 0v3M12 14v3" />
    </svg>
  ),

  // 8. DevOps & Automation
  cicd: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#6366F1" strokeWidth="1.8" className="w-4 h-4">
      <path d="M12 12c-2-3-4.5-4.5-7-4.5A4.5 4.5 0 00.5 12 4.5 4.5 0 005 16.5c2.5 0 5-1.5 7-4.5zm0 0c2 3 4.5 4.5 7 4.5a4.5 4.5 0 004.5-4.5A4.5 4.5 0 0019 7.5c-2.5 0-5 1.5-7 4.5z" />
    </svg>
  ),
  terraform: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#844FBA" d="M1.5 4.2l6.2 3.6v7.2L1.5 11.4V4.2zm7.2 4.2l6.2-3.6v7.2l-6.2 3.6V8.4zm7.2-4.2l6.2 3.6v7.2l-6.2-3.6V4.2zm-7.2 11.4l6.2 3.6v7.2l-6.2-3.6v-7.2z" />
    </svg>
  ),
  workflow: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#F59E0B" strokeWidth="1.8" className="w-4 h-4">
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="18" r="3" />
      <circle cx="18" cy="6" r="3" />
      <path d="M6 9v6a3 3 0 003 3h6M9 6h6" />
    </svg>
  ),
  gitops: (
    <svg viewBox="0 0 24 24" width="16" height="16" className="w-4 h-4">
      <path fill="#F05032" d="M21.7 10.6l-8.3-8.3a1.9 1.9 0 00-2.7 0L8.4 4.6l3.5 3.5a2.3 2.3 0 012.8 2.8l3.4 3.4a2.2 2.2 0 11-1.4 1.4l-3.2-3.2v4.8a2.3 2.3 0 11-2 0V9.8a2.3 2.3 0 01-1.2-3L6.8 3.3 2.3 7.8a1.9 1.9 0 000 2.7l8.3 8.3c.7.7 2 .7 2.7 0l8.4-8.2a1.9 1.9 0 000-2.7z" />
    </svg>
  )
};

/* ========================================================================= */
/* CENTRALIZED TECHNICAL DEFINITION DATA (All 32 Technologies)               */
/* ========================================================================= */

const TECH_DEFINITIONS: Record<string, TechDefinition> = {
  // 1. Frontend & Web
  "React 19": {
    name: "React 19",
    category: "Frontend Library",
    description: "A declarative JavaScript library for building interactive user interfaces and component-driven web applications.",
    language: "JavaScript / JSX"
  },
  "TypeScript": {
    name: "TypeScript",
    category: "Typed Superset",
    description: "A strongly typed programming language that builds on JavaScript, providing early compile-time validation and scalable tooling.",
    language: "TypeScript (.ts / .tsx)"
  },
  "Next.js": {
    name: "Next.js",
    category: "Fullstack React Framework",
    description: "Production framework offering server-side rendering (SSR), static generation, and edge API routes.",
    language: "React / Node.js"
  },
  "Vite": {
    name: "Vite",
    category: "Next-Gen Build Tool",
    description: "High-speed frontend build tool and dev server powered by native ES modules and Rollup/Rolldown bundling.",
    language: "ES Modules / Rust"
  },
  "Tailwind CSS": {
    name: "Tailwind CSS",
    category: "Utility-First CSS",
    description: "Modern utility-first CSS framework for rapid UI styling, design tokens, and highly optimized bundle output.",
    language: "CSS / PostCSS"
  },

  // 2. Backend & APIs
  "Node.js": {
    name: "Node.js",
    category: "JavaScript Runtime",
    description: "Asynchronous, event-driven runtime built on Chrome's V8 engine for building high-concurrency network services.",
    language: "JavaScript / C++"
  },
  "Go Services": {
    name: "Go Services",
    category: "Compiled Microservices",
    description: "High-throughput, concurrent backend services compiled with Go for low latency and high system efficiency.",
    language: "Go (Golang)"
  },
  "Python": {
    name: "Python",
    category: "General & Scripting Language",
    description: "High-level, expressive language used widely across backend systems, automation, data engineering, and AI pipelines.",
    language: "Python 3"
  },
  "REST APIs": {
    name: "REST APIs",
    category: "Architectural Pattern",
    description: "Standardized stateless HTTP API architecture for robust client-server communications and data exchange.",
    language: "JSON / OpenAPI"
  },
  "C# / Java": {
    name: "C# / Java",
    category: "Enterprise OOP Languages",
    description: "Robust, object-oriented enterprise languages powering resilient microservices, high-traffic APIs, and enterprise systems.",
    language: "C# / Java (JVM)"
  },

  // 3. Mobile Engineering
  "Flutter": {
    name: "Flutter",
    category: "Cross-Platform UI Toolkit",
    description: "Google's open-source framework for building natively compiled, multi-platform applications from a single codebase.",
    language: "Dart"
  },
  "React Native": {
    name: "React Native",
    category: "Cross-Platform Framework",
    description: "Framework for building native mobile apps for iOS and Android using React and native platform APIs.",
    language: "JavaScript / TypeScript"
  },
  "iOS (Swift)": {
    name: "iOS (Swift)",
    category: "Native Apple Platform",
    description: "Powerful, intuitive language developed by Apple for creating high-performance iOS and macOS software.",
    language: "Swift"
  },
  "Android (Kotlin)": {
    name: "Android (Kotlin)",
    category: "Native Android Platform",
    description: "Modern, concise programming language fully endorsed by Google for reliable native Android app development.",
    language: "Kotlin / JVM"
  },

  // 4. AI & Intelligence
  "LLM Pipelines": {
    name: "LLM Pipelines",
    category: "Generative AI Systems",
    description: "End-to-end orchestration workflows connecting foundation language models with structured prompt chains and tool execution.",
    language: "Python / AI Orchestration"
  },
  "RAG Systems": {
    name: "RAG Systems",
    category: "Retrieval-Augmented Generation",
    description: "Architecture combining information retrieval with generative models to ground AI outputs in proprietary factual knowledge.",
    language: "Vector Search / Embeddings"
  },
  "Vector Search": {
    name: "Vector Search",
    category: "Semantic Indexing",
    description: "High-dimensional vector embedding indexing for ultra-fast semantic similarity search across unstructured data.",
    language: "HNSW / Embedding Math"
  },
  "Python / ML": {
    name: "Python / ML",
    category: "Machine Learning Ecosystem",
    description: "Comprehensive ecosystem of machine learning libraries (PyTorch, TensorFlow, Scikit-learn) for model training and inference.",
    language: "Python / Cuda"
  },

  // 5. Cloud & Edge
  "AWS Services": {
    name: "AWS Services",
    category: "Cloud Infrastructure",
    description: "Comprehensive on-demand cloud computing platform providing compute, storage, serverless, and global distribution.",
    language: "Cloud Architecture / IAM"
  },
  "Docker": {
    name: "Docker",
    category: "Containerization Engine",
    description: "Platform for developing, shipping, and running applications inside lightweight, isolated container environments.",
    language: "OCI Containers / Linux"
  },
  "Kubernetes": {
    name: "Kubernetes",
    category: "Container Orchestration",
    description: "Open-source system for automating deployment, scaling, and operational management of containerized workloads.",
    language: "YAML / Go"
  },
  "Cloudflare WAF": {
    name: "Cloudflare WAF",
    category: "Edge & Web Security",
    description: "Global edge network delivering DDoS mitigation, Web Application Firewall (WAF) filtering, and edge caching.",
    language: "Edge Rules / V8 Workers"
  },

  // 6. Databases & Storage
  "PostgreSQL": {
    name: "PostgreSQL",
    category: "Relational Database (RDBMS)",
    description: "Advanced, open-source object-relational database renowned for reliability, ACID compliance, and rich extension support.",
    language: "SQL / PL/pgSQL"
  },
  "MySQL (PDO)": {
    name: "MySQL (PDO)",
    category: "Relational Database",
    description: "Widely deployed relational database management system optimized for high-speed transaction processing and queries.",
    language: "SQL"
  },
  "Redis Cache": {
    name: "Redis Cache",
    category: "In-Memory Data Store",
    description: "Ultra-low-latency in-memory data structure store used as a distributed database, cache, and message broker.",
    language: "C / In-Memory KV"
  },
  "MongoDB": {
    name: "MongoDB",
    category: "Document Database (NoSQL)",
    description: "Flexible, JSON-like document database engineered for horizontal scaling, rapid schema evolution, and high developer velocity.",
    language: "BSON / NoSQL"
  },

  // 7. Cyber Defense
  "OWASP Hardening": {
    name: "OWASP Hardening",
    category: "Security Standards",
    description: "Systematic implementation of Open Web Application Security Project guidelines to neutralize Top 10 web vulnerabilities.",
    language: "Security Policies / Auth"
  },
  "Pen-testing": {
    name: "Pen-testing",
    category: "Vulnerability Assessment",
    description: "Methodological simulated cyberattacks to identify and remediate security weaknesses across infrastructure and code.",
    language: "Auditing & Exploits"
  },
  "OAuth Locks": {
    name: "OAuth Locks",
    category: "Identity & Access Control",
    description: "Standardized authorization protocols (OAuth 2.0 / OIDC) enabling secure token-based access without sharing user credentials.",
    language: "OAuth 2.0 / JWT / PKCE"
  },
  "Data Encryption": {
    name: "Data Encryption",
    category: "Cryptographic Protection",
    description: "State-of-the-art cryptographic safeguards securing data both in-transit (TLS 1.3) and at-rest (AES-256 / KMS).",
    language: "AES-256 / TLS 1.3"
  },

  // 8. DevOps & Automation
  "CI/CD Pipelines": {
    name: "CI/CD Pipelines",
    category: "Automation Workflow",
    description: "Continuous integration and continuous deployment pipelines automating testing, building, and zero-downtime releases.",
    language: "GitHub Actions / GitLab CI"
  },
  "Terraform": {
    name: "Terraform",
    category: "Infrastructure as Code (IaC)",
    description: "Declarative coding tool by HashiCorp to provision, configure, and manage cloud infrastructure across any provider.",
    language: "HCL (HashiCorp Config)"
  },
  "Workflow Engines": {
    name: "Workflow Engines",
    category: "Process Automation",
    description: "Deterministic orchestration engines for managing stateful, distributed microservice tasks and event-driven pipelines.",
    language: "Event Streams / Cron"
  },
  "GitOps": {
    name: "GitOps",
    category: "Operational Model",
    description: "Declarative infrastructure and application lifecycle management using Git repositories as the single source of truth.",
    language: "Git / Declarative Sync"
  }
};

/**
 * 8 Categories Configuration
 */
const CATEGORIES: TechCategory[] = [
  {
    id: "frontend",
    name: "Frontend & Web",
    role: "High-performance reactive interfaces",
    icon: <Layers size={18} className="text-[#00A8E8]" />,
    techs: [
      { name: "React 19", logo: TechLogos.react },
      { name: "TypeScript", logo: TechLogos.typescript },
      { name: "Next.js", logo: TechLogos.nextjs },
      { name: "Vite", logo: TechLogos.vite },
      { name: "Tailwind CSS", logo: TechLogos.tailwind }
    ]
  },
  {
    id: "backend",
    name: "Backend & APIs",
    role: "Scalable microservice architectures",
    icon: <Server size={18} className="text-[#00A8E8]" />,
    techs: [
      { name: "Node.js", logo: TechLogos.nodejs },
      { name: "Go Services", logo: TechLogos.golang },
      { name: "Python", logo: TechLogos.python },
      { name: "REST APIs", logo: TechLogos.restApi },
      { name: "C# / Java", logo: TechLogos.csharpJava }
    ]
  },
  {
    id: "mobile",
    name: "Mobile Engineering",
    role: "Native & cross-platform applications",
    icon: <Smartphone size={18} className="text-[#00A8E8]" />,
    techs: [
      { name: "Flutter", logo: TechLogos.flutter },
      { name: "React Native", logo: TechLogos.react },
      { name: "iOS (Swift)", logo: TechLogos.swift },
      { name: "Android (Kotlin)", logo: TechLogos.kotlin }
    ]
  },
  {
    id: "ai",
    name: "AI & Intelligence",
    role: "Neural engines & language models",
    icon: <BrainCircuit size={18} className="text-[#00A8E8]" />,
    techs: [
      { name: "LLM Pipelines", logo: TechLogos.llm },
      { name: "RAG Systems", logo: TechLogos.rag },
      { name: "Vector Search", logo: TechLogos.vector },
      { name: "Python / ML", logo: TechLogos.python }
    ]
  },
  {
    id: "cloud",
    name: "Cloud & Edge",
    role: "Multi-tenant cloud infrastructure",
    icon: <Cloud size={18} className="text-[#00A8E8]" />,
    techs: [
      { name: "AWS Services", logo: TechLogos.aws },
      { name: "Docker", logo: TechLogos.docker },
      { name: "Kubernetes", logo: TechLogos.kubernetes },
      { name: "Cloudflare WAF", logo: TechLogos.cloudflare }
    ]
  },
  {
    id: "databases",
    name: "Databases & Storage",
    role: "High-throughput data storage",
    icon: <Database size={18} className="text-[#00A8E8]" />,
    techs: [
      { name: "PostgreSQL", logo: TechLogos.postgresql },
      { name: "MySQL (PDO)", logo: TechLogos.mysql },
      { name: "Redis Cache", logo: TechLogos.redis },
      { name: "MongoDB", logo: TechLogos.mongodb }
    ]
  },
  {
    id: "security",
    name: "Cyber Defense",
    role: "Hardened security & compliance",
    icon: <ShieldCheck size={18} className="text-[#00A8E8]" />,
    techs: [
      { name: "OWASP Hardening", logo: TechLogos.owasp },
      { name: "Pen-testing", logo: TechLogos.pentest },
      { name: "OAuth Locks", logo: TechLogos.oauth },
      { name: "Data Encryption", logo: TechLogos.encryption }
    ]
  },
  {
    id: "devops",
    name: "DevOps & Automation",
    role: "Continuous delivery & sync pipelines",
    icon: <Workflow size={18} className="text-[#00A8E8]" />,
    techs: [
      { name: "CI/CD Pipelines", logo: TechLogos.cicd },
      { name: "Terraform", logo: TechLogos.terraform },
      { name: "Workflow Engines", logo: TechLogos.workflow },
      { name: "GitOps", logo: TechLogos.gitops }
    ]
  }
];

/**
 * Premium Enterprise "Technologies We Build With" Ecosystem Grid
 * Automatically plays the "Master Play Card -> Split into 8 Cards" animation when entering the viewport,
 * replays every time the section enters the viewport, and features interactive mini-definition consoles.
 */
export function TechStack() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const consoleRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [isRevealed, setIsRevealed] = useState(false);
  const [isAnimationComplete, setIsAnimationComplete] = useState(false);
  const [cols, setCols] = useState(4);

  // Active definition console state
  const [activeTech, setActiveTech] = useState<{
    tech: TechItem;
    def: TechDefinition;
    coords?: { top?: number; bottom?: number; left: number };
  } | null>(null);

  // Compute responsive column count dynamically
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setCols(1);
      } else if (w < 1024) {
        setCols(2);
      } else {
        setCols(4);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // IntersectionObserver to automatically trigger animation on entry & reset on exit (REPLAY ON EVERY ENTRY)
  useEffect(() => {
    if (shouldReduceMotion) {
      setIsRevealed(true);
      setIsAnimationComplete(true);
      return;
    }

    const element = sectionRef.current;
    if (!element) return;

    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // ENTERING VIEWPORT -> Trigger automatic split animation
          setIsRevealed(true);
          if (timeoutId) clearTimeout(timeoutId);
          timeoutId = setTimeout(() => {
            setIsAnimationComplete(true);
          }, 1200);
        } else {
          // LEAVING VIEWPORT -> Reset back to Master Card initial state
          if (timeoutId) clearTimeout(timeoutId);
          setIsRevealed(false);
          setIsAnimationComplete(false);
          setActiveTech(null);
        }
      },
      { threshold: 0.22 }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [shouldReduceMotion]);

  // Click / touch outside handling for interactive definition console
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (consoleRef.current && !consoleRef.current.contains(e.target as Node)) {
        const target = e.target as HTMLElement;
        if (!target.closest('[data-tech-chip]')) {
          setActiveTech(null);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  // Handler for selecting / hovering a technology chip
  const handleTechSelect = useCallback((tech: TechItem, el: HTMLElement) => {
    const def = TECH_DEFINITIONS[tech.name] || {
      name: tech.name,
      category: "Engineering Technology",
      description: "Standard enterprise technology powering modern digital platforms and services.",
      language: "Standard Stack"
    };

    const rect = el.getBoundingClientRect();
    const tooltipWidth = 310;
    const isMobile = window.innerWidth < 640;

    if (isMobile) {
      // On mobile, position floating at bottom of screen
      setActiveTech({ tech, def });
    } else {
      // On desktop/tablet, position above or below the hovered chip with viewport boundary clamping
      const spaceAbove = rect.top;
      const left = Math.max(16, Math.min(window.innerWidth - tooltipWidth - 16, rect.left + rect.width / 2 - tooltipWidth / 2));

      if (spaceAbove > 240) {
        setActiveTech({
          tech,
          def,
          coords: {
            bottom: window.innerHeight - rect.top + 8,
            left
          }
        });
      } else {
        setActiveTech({
          tech,
          def,
          coords: {
            top: rect.bottom + 8,
            left
          }
        });
      }
    }
  }, []);

  // Reduced motion: immediate static display with interactive chips
  if (shouldReduceMotion) {
    return (
      <section 
        id="tech-stack" 
        className="relative py-20 sm:py-24 md:py-28 px-4 sm:px-6 bg-[#f8fafc] dark:bg-[#060e1a] overflow-hidden border-t border-slate-200/80 dark:border-white/10"
      >
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl text-left mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00A8E8]/30 bg-[#00A8E8]/10 text-[#00A8E8] text-xs font-extrabold font-orbitron tracking-widest uppercase mb-3.5">
              <Sparkles size={12} className="text-[#00A8E8]" />
              <span>Technology Ecosystem</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B2545] dark:text-white mb-3.5 leading-tight">
              Technologies We Build With
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-2xl">
              We use proven technologies across web, mobile, AI, cloud, and enterprise engineering to build secure, scalable digital products.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {CATEGORIES.map((cat) => (
              <div key={cat.id} className="w-full flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#07111e] border border-slate-200/90 dark:border-white/10 shadow-xs">
                <div>
                  <div className="flex items-center gap-3 mb-3.5">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center shrink-0">
                      {cat.icon}
                    </div>
                    <div>
                      <h3 className="font-orbitron font-bold text-xs sm:text-[13px] tracking-wider text-[#0B2545] dark:text-white uppercase">{cat.name}</h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium line-clamp-1">{cat.role}</p>
                    </div>
                  </div>
                  <div className="h-px bg-slate-100 dark:bg-white/10 w-full my-3.5" />
                  <div className="flex flex-wrap gap-2 pt-1">
                    {cat.techs.map((tech, j) => (
                      <button
                        key={j}
                        type="button"
                        data-tech-chip={tech.name}
                        onClick={(e) => handleTechSelect(tech, e.currentTarget)}
                        className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-50/90 dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-700/80 text-[11px] sm:text-[11.5px] font-semibold text-slate-700 dark:text-slate-200 cursor-pointer hover:border-[#00A8E8]/50"
                      >
                        <span className="shrink-0 flex items-center justify-center w-4 h-4" aria-hidden="true">{tech.logo}</span>
                        <span className="truncate">{tech.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100/80 dark:border-white/5 flex items-center justify-between text-[10px] font-orbitron font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  <span>Verified Stack</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Calculate starting trajectory offset from grid center
  const totalRows = Math.ceil(CATEGORIES.length / cols);
  const centerCol = (cols - 1) / 2;
  const centerRow = (totalRows - 1) / 2;

  return (
    <section 
      ref={sectionRef}
      id="tech-stack" 
      className="relative py-20 sm:py-24 md:py-28 px-4 sm:px-6 bg-[#f8fafc] dark:bg-[#060e1a] overflow-hidden border-t border-slate-200/80 dark:border-white/10 transition-colors duration-300"
    >
      {/* ========================================================================= */}
      {/* ATMOSPHERIC BACKGROUND LAYERS                                             */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 -left-28 w-[450px] sm:w-[600px] h-[450px] sm:h-[600px] rounded-full bg-[#00A8E8]/5 dark:bg-[#00A8E8]/8 blur-[140px]" />
        <div className="absolute top-1/3 -right-28 w-[450px] sm:w-[600px] h-[450px] sm:h-[600px] rounded-full bg-indigo-500/5 dark:bg-indigo-500/7 blur-[140px]" />
        <div 
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
            backgroundSize: '36px 36px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl text-left mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00A8E8]/30 bg-[#00A8E8]/10 text-[#00A8E8] text-xs font-extrabold font-orbitron tracking-widest uppercase mb-3.5">
            <Sparkles size={12} className="text-[#00A8E8]" />
            <span>Technology Ecosystem</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B2545] dark:text-white mb-3.5 leading-tight font-montserrat">
            Technologies We Build With
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-2xl">
            We use proven technologies across web, mobile, AI, cloud, and enterprise engineering to build secure, scalable digital products.
          </p>
        </motion.div>

        {/* ========================================================================= */}
        {/* CARD CONTAINER: MASTER CARD -> SPLIT TO 8 CARDS                           */}
        {/* ========================================================================= */}
        <div className="relative w-full">
          
          {/* Master Play Card (Visible initially and resets when leaving viewport) */}
          {!isAnimationComplete && (
            <motion.div
              initial={{ opacity: 1, scale: 1, y: 0 }}
              animate={isRevealed ? { opacity: 0, scale: 1.06, y: -15, pointerEvents: 'none' } : { opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none px-4"
            >
              <div className="w-full max-w-[540px] p-7 sm:p-9 rounded-3xl bg-white/95 dark:bg-[#07111e]/95 backdrop-blur-2xl border border-slate-200/90 dark:border-white/15 shadow-[0_25px_60px_-15px_rgba(0,168,232,0.25),0_0_35px_rgba(0,168,232,0.15)] text-center relative overflow-hidden flex flex-col items-center pointer-events-auto">
                
                {/* Top ambient glow inside master card */}
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full bg-[#00A8E8]/25 blur-[60px] pointer-events-none" />

                {/* Floating Orbiting Tech Pills */}
                <div className="flex flex-wrap justify-center gap-2 mb-5">
                  {[
                    { name: "React 19", logo: TechLogos.react },
                    { name: "Python", logo: TechLogos.python },
                    { name: "AWS", logo: TechLogos.aws },
                    { name: "TypeScript", logo: TechLogos.typescript },
                    { name: "Flutter", logo: TechLogos.flutter },
                    { name: "Docker", logo: TechLogos.docker }
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/80 dark:border-white/10 text-[10.5px] font-semibold text-slate-700 dark:text-slate-300 shadow-xs"
                    >
                      <span className="w-3.5 h-3.5 flex items-center justify-center shrink-0">
                        {item.logo}
                      </span>
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>

                {/* Central Title */}
                <div className="mb-2.5">
                  <span className="text-[11px] font-orbitron font-extrabold tracking-widest text-[#00A8E8] uppercase block mb-1">
                    CORE PLATFORMS
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-black font-orbitron tracking-tight bg-gradient-to-r from-[#0B2545] via-[#00A8E8] to-[#0B2545] dark:from-white dark:via-[#38bdf8] dark:to-white bg-clip-text text-transparent uppercase">
                    TECHNOLOGIES
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-md mb-5">
                  Explore the technologies we build with across web, mobile, AI, cloud and enterprise engineering.
                </p>

                {/* Bottom Visual Indicator */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00A8E8]/10 border border-[#00A8E8]/30 text-[#00A8E8] text-[10.5px] font-orbitron font-extrabold tracking-wider uppercase">
                  <span>DEPLOYED STACK</span>
                  <ArrowRight size={13} className="text-[#00A8E8]" />
                </div>
              </div>
            </motion.div>
          )}

          {/* ========================================================================= */}
          {/* 8-CATEGORY NATURAL CSS GRID (Final Destination Positions)                 */}
          {/* ========================================================================= */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 w-full relative z-20">
            {CATEGORIES.map((cat, i) => {
              const colIndex = i % cols;
              const rowIndex = Math.floor(i / cols);

              // Dynamic starting trajectory offsets from center
              const startX = cols === 1 ? 0 : `${(centerCol - colIndex) * 105}%`;
              const startY = cols === 1 ? `${(centerRow - rowIndex) * 45}%` : `${(centerRow - rowIndex) * 115}%`;
              const startRotate = cols === 1 ? 0 : (colIndex - centerCol) * 2.5;

              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, x: startX, y: startY, scale: 0.82, rotate: startRotate }}
                  animate={
                    isRevealed
                      ? { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }
                      : { opacity: 0, x: startX, y: startY, scale: 0.82, rotate: startRotate }
                  }
                  transition={{
                    duration: 0.75,
                    delay: isRevealed ? i * 0.045 : 0,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="w-full flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#07111e] border border-slate-200/90 dark:border-white/10 shadow-xs hover:shadow-lg hover:border-[#00A8E8]/40 transition-shadow duration-200 group"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3.5">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center shrink-0 group-hover:border-[#00A8E8]/40 group-hover:bg-[#00A8E8]/5 transition-colors">
                        {cat.icon}
                      </div>
                      <div>
                        <h3 className="font-orbitron font-bold text-xs sm:text-[13px] tracking-wider text-[#0B2545] dark:text-white uppercase">
                          {cat.name}
                        </h3>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium line-clamp-1">
                          {cat.role}
                        </p>
                      </div>
                    </div>

                    <div className="h-px bg-slate-100 dark:bg-white/10 w-full my-3.5" />

                    {/* Interactive Technology Chips */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {cat.techs.map((tech, j) => {
                        const isSelected = activeTech?.def.name === tech.name;
                        return (
                          <button
                            key={j}
                            type="button"
                            data-tech-chip={tech.name}
                            onMouseEnter={(e) => {
                              if (window.innerWidth >= 768) {
                                handleTechSelect(tech, e.currentTarget);
                              }
                            }}
                            onMouseLeave={() => {
                              if (window.innerWidth >= 768) {
                                setActiveTech(null);
                              }
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (isSelected) {
                                setActiveTech(null);
                              } else {
                                handleTechSelect(tech, e.currentTarget);
                              }
                            }}
                            className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-[11px] sm:text-[11.5px] font-semibold transition-all duration-150 cursor-pointer text-left ${
                              isSelected
                                ? 'bg-[#00A8E8]/15 border border-[#00A8E8] text-[#00A8E8] shadow-xs'
                                : 'bg-slate-50/90 dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 hover:border-[#00A8E8]/50 hover:bg-[#00A8E8]/5'
                            }`}
                          >
                            <span className="shrink-0 flex items-center justify-center w-4 h-4" aria-hidden="true">
                              {tech.logo}
                            </span>
                            <span className="truncate">{tech.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100/80 dark:border-white/5 flex items-center justify-between text-[10px] font-orbitron font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    <span>Verified Stack</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80 animate-pulse" />
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>

      {/* ========================================================================= */}
      {/* FLOATING TECHNOLOGY DEFINITION MINI-CONSOLE                               */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {activeTech && (
          <motion.div
            ref={consoleRef}
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            style={
              activeTech.coords
                ? {
                    top: activeTech.coords.top !== undefined ? `${activeTech.coords.top}px` : undefined,
                    bottom: activeTech.coords.bottom !== undefined ? `${activeTech.coords.bottom}px` : undefined,
                    left: `${activeTech.coords.left}px`
                  }
                : undefined
            }
            className={`fixed z-50 rounded-2xl bg-white/98 dark:bg-[#07111e]/98 backdrop-blur-2xl border border-slate-200/90 dark:border-white/20 shadow-[0_20px_50px_-10px_rgba(0,168,232,0.3),0_0_25px_rgba(0,0,0,0.15)] p-4 text-left pointer-events-auto ${
              !activeTech.coords
                ? 'bottom-5 left-4 right-4 max-w-[calc(100vw-32px)] mx-auto'
                : 'w-[290px] sm:w-[310px]'
            }`}
            onMouseEnter={() => {
              // Keep open if mouse enters console on desktop
            }}
            onMouseLeave={() => {
              if (window.innerWidth >= 768) {
                setActiveTech(null);
              }
            }}
          >
            {/* Header: Logo + Name + Close Button */}
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100 dark:border-white/10">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-6 h-6 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center shrink-0">
                  {activeTech.tech.logo}
                </div>
                <span className="font-orbitron font-bold text-xs sm:text-[13px] tracking-wide text-[#0B2545] dark:text-white uppercase truncate">
                  {activeTech.def.name}
                </span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveTech(null);
                }}
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ml-2 shrink-0 cursor-pointer"
                aria-label="Close definition"
              >
                <X size={14} />
              </button>
            </div>

            {/* Category Pill */}
            <div className="mb-2">
              <span className="inline-block text-[10px] font-extrabold font-orbitron tracking-wider text-[#00A8E8] uppercase bg-[#00A8E8]/10 px-2 py-0.5 rounded-md border border-[#00A8E8]/20">
                {activeTech.def.category}
              </span>
            </div>

            {/* Description */}
            <p className="text-[11.5px] leading-relaxed text-slate-600 dark:text-slate-300 font-medium mb-3">
              {activeTech.def.description}
            </p>

            {/* Language / Type Footer */}
            <div className="pt-2 border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-[10px]">
              <span className="font-orbitron font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                TYPE / RUNTIME
              </span>
              <span className="font-semibold text-slate-700 dark:text-slate-200 truncate ml-2">
                {activeTech.def.language}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default TechStack;
