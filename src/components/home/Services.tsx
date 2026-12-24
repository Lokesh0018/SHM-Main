import { solutions } from '../../data/solutions';
import { matchesCatalog } from '../../data/catalogSearch';
import { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { m, AnimatePresence } from 'framer-motion';
import {
  Code2, Laptop, Smartphone, BrainCircuit,
  ShieldAlert, CloudFog, Video, Workflow,
  Network, GitMerge, UserCheck, X, ShoppingCart, PenTool, Globe,
  ArrowRight, CheckCircle2, ChevronRight, Sparkles, Layers,
  BellRing, KeyRound, HardDrive, Truck, Zap, Flame, Wifi, Wrench,
  Building2, Cable, Check, Plus, Minus
} from 'lucide-react';
import { ControlledServiceGif } from '../ui/ControlledServiceGif';

// Local High-Resolution Photography Assets
import turnkeyImg from '../../assets/collaboration/turnkey.webp';
import intrusionImg from '../../assets/collaboration/intrusion.webp';
import accessControlImg from '../../assets/collaboration/access-control.webp';
import switchesStorageImg from '../../assets/collaboration/switches-storage.webp';
import logisticsImg from '../../assets/collaboration/logistics.webp';
import electricalImg from '../../assets/collaboration/electrical.webp';
import fireFightingImg from '../../assets/collaboration/fire-fighting.webp';
import wirelessImg from '../../assets/collaboration/wireless.webp';
import hardwareToolsImg from '../../assets/collaboration/hardware-tools.webp';
import cctvImg from '../../assets/collaboration/cctv.webp';
import networkInfraImg from '../../assets/collaboration/network-infra.webp';
import networkingImg from '../../assets/collaboration/networking.webp';

/**
 * Centralized Service Visual Mapping
 * Dedicated animated GIF visuals for SHM Technologies engineering & digital services.
 */
// WebM Video Assets — 5-second trimmed clips
import enterpriseSoftwareVid from '../../assets/services/enterprise_software.webm';
import customWebVid from '../../assets/services/custom_web.webm';
import mobileAppsVid from '../../assets/services/mobile_apps.webm';
import aiSolutionsVid from '../../assets/services/ai_solutions.webm';
import cyberSecurityVid from '../../assets/services/cyber_security.webm';
import cloudDevopsVid from '../../assets/services/cloud_devops.webm';
import businessAutomationVid from '../../assets/services/business_automation.webm';
import digitalTransformationVid from '../../assets/services/digital_transformation.webm';
import itConsultingVid from '../../assets/services/it_consulting.webm';
import ecommerceSolutionsVid from '../../assets/services/ecommerce_solutions.webm';
import uiUxDesignVid from '../../assets/services/ui_ux_design.webm';
import technicalSeoVid from '../../assets/services/technical_seo.webm';
import cctvSurveillanceVid from '../../assets/services/cctv_surveillance.webm';
import networkingVid from '../../assets/services/networking.webm';
import turnkeyProjectsVid from '../../assets/services/turnkey_projects.webm';
import intrusionDetectionVid from '../../assets/services/intrusion_detection.webm';
import accessControlVid from '../../assets/services/access_control.webm';
import switchesStorageVid from '../../assets/services/switches_storage.webm';
import logisticsVid from '../../assets/services/logistics.webm';
import electricalVid from '../../assets/services/electrical.webm';
import fireFightingVid from '../../assets/services/fire_fighting.webm';
import wirelessVid from '../../assets/services/wireless.webm';
import hardwareToolsVid from '../../assets/services/hardware_tools.webm';
import networkInfrastructureVid from '../../assets/services/network_infrastructure.webm';

const serviceVisuals: Record<string, string> = {
  enterprise_software: enterpriseSoftwareVid,
  custom_web: customWebVid,
  mobile_apps: mobileAppsVid,
  ai_solutions: aiSolutionsVid,
  cyber_security: cyberSecurityVid,
  cloud_devops: cloudDevopsVid,
  business_automation: businessAutomationVid,
  digital_transformation: digitalTransformationVid,
  it_consulting: itConsultingVid,
  ecommerce_solutions: ecommerceSolutionsVid,
  ui_ux_design: uiUxDesignVid,
  technical_seo: technicalSeoVid,
  cctv_surveillance: cctvSurveillanceVid,
  networking: networkingVid,
  turnkey_projects: turnkeyProjectsVid,
  intrusion_detection: intrusionDetectionVid,
  access_control: accessControlVid,
  switches_storage: switchesStorageVid,
  logistics: logisticsVid,
  electrical_electronics: electricalVid,
  fire_fighting: fireFightingVid,
  wireless_technology: wirelessVid,
  hardware_tools: hardwareToolsVid,
  network_infrastructure: networkInfrastructureVid,
};

export interface ServiceItemData {
  id: string;
  originalNumber: string;
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  desc: string;
  tags: string[];
  themeColor: string;
  gif: string;
  image?: string;
  modalDetails: {
    description: string;
    whatWeBuild: string[];
    keyCapabilities: string[];
  };
}

interface ServiceCategory {
  id: string;
  number: string;
  name: string;
  shortDesc: string;
  icon: React.ReactNode;
  serviceIds: string[];
}

/**
 * 6 Logical Service Domain Categories
 */
const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "software-web",
    number: "01",
    name: "Software & Web Engineering",
    shortDesc: "Custom web applications, enterprise platforms, mobile apps, and digital storefronts.",
    icon: <Code2 size={18} className="text-brand" />,
    serviceIds: ["enterprise_software", "custom_web", "mobile_apps", "ecommerce_solutions", "canteen-management"]
  },
  {
    id: "ai-automation",
    number: "02",
    name: "AI, Automation & Advisory",
    shortDesc: "Neural intelligence, automated workflow pipelines, modernization, and IT consulting.",
    icon: <BrainCircuit size={18} className="text-brand" />,
    serviceIds: ["ai_solutions", "business_automation", "digital_transformation", "it_consulting", "ai-agents", "voice-bots", "translator"]
  },
  {
    id: "security-surveillance",
    number: "03",
    name: "Security, Access & Surveillance",
    shortDesc: "Full-spectrum cyber defense, AI optical surveillance, and perimeter access controls.",
    icon: <ShieldAlert size={18} className="text-brand" />,
    serviceIds: ["cyber_security", "cctv_surveillance", "intrusion_detection", "access_control", "soc-monitoring"]
  },
  {
    id: "cloud-networks",
    number: "04",
    name: "Cloud, Networks & Data Infrastructure",
    shortDesc: "Multi-cloud architecture, structured fiber backbones, switching fabrics, and VoIP.",
    icon: <CloudFog size={18} className="text-brand" />,
    serviceIds: ["cloud_devops", "networking", "switches_storage", "network_infrastructure"]
  },
  {
    id: "wireless-safety",
    number: "05",
    name: "Wireless, Power & Safety Systems",
    shortDesc: "Campus Wi-Fi 6/7 mesh, critical power redundancy, fire safety, and diagnostic tooling.",
    icon: <Wifi size={18} className="text-brand" />,
    serviceIds: ["wireless_technology", "electrical_electronics", "fire_fighting", "hardware_tools"]
  },
  {
    id: "design-turnkey",
    number: "06",
    name: "Design, Growth & Turnkey Solutions",
    shortDesc: "Human-centric UI/UX, SEO performance telemetry, supply chain tech, and turnkey delivery.",
    icon: <Sparkles size={18} className="text-brand" />,
    serviceIds: ["ui_ux_design", "technical_seo", "logistics", "turnkey_projects"]
  }
];

const customServices: Record<string, ServiceItemData> = {};
for (const [i, id] of ['ai-agents', 'voice-bots', 'translator', 'soc-monitoring', 'canteen-management'].entries()) {
  const solution = solutions.find(item => item.id === id)!;
  const security = id === 'soc-monitoring';
  const software = id === 'canteen-management';
  customServices[id] = {
    id, originalNumber: String(25 + i),
    title: solution.name, desc: solution.summary,
    icon: security ? <ShieldAlert size={20} /> : software ? <Code2 size={20} /> : <BrainCircuit size={20} />,
    eyebrow: 'CUSTOM IMPLEMENTATION', themeColor: '#00a8e8',
    tags: solution.capabilities,
    gif: security ? serviceVisuals.cyber_security : software ? serviceVisuals.enterprise_software : serviceVisuals.ai_solutions,
    modalDetails: {
      description: solution.summary + ' Discuss installation, integration and availability for ' + solution.audience.join(' or ').toLowerCase() + '.',
      whatWeBuild: solution.steps,
      keyCapabilities: solution.capabilities
    }
  };
}

const SERVICES_MAP: Record<string, ServiceItemData> = {
  ...customServices,
  // 01. Enterprise Software Development
  enterprise_software: {
    id: "enterprise_software",
    originalNumber: "01",
    icon: <Code2 size={20} strokeWidth={1.75} />,
    eyebrow: "ENTERPRISE ENGINEERING",
    title: "Enterprise Software Development",
    desc: "Custom centralized and microservice software platforms engineered to automate complex workflows and handle extreme data volumes with absolute safety.",
    tags: ["C# / JAVA", "PYTHON", "GO SERVICES", "REST APIS"],
    themeColor: '#00a8e8',
    gif: serviceVisuals.enterprise_software,
    modalDetails: {
      description: "We build secure, scalable enterprise platforms that automate complex workflows and integrate seamlessly with existing business systems.",
      whatWeBuild: [
        "Enterprise management platforms",
        "Workflow automation systems",
        "Internal business portals",
        "Microservice architectures"
      ],
      keyCapabilities: [
        "C# / Java",
        "Python",
        "Go Services",
        "REST APIs",
        "Database Systems",
        "Cloud Integration"
      ]
    }
  },
  // 02. Custom Web Applications
  custom_web: {
    id: "custom_web",
    originalNumber: "02",
    icon: <Laptop size={20} strokeWidth={1.75} />,
    eyebrow: "WEB APPLICATION ENGINEERING",
    title: "Custom Web Applications",
    desc: "Fast, premium cloud web portals and SaaS applications. Built with React, TypeScript, and Vite, prioritizing accessibility, sub-second speeds, and Lighthouse scores.",
    tags: ["REACT 19", "TYPESCRIPT", "VITE EDGE", "TAILWIND CSS"],
    themeColor: '#3fa9dd',
    gif: serviceVisuals.custom_web,
    modalDetails: {
      description: "We create fast, responsive web applications and SaaS platforms designed around your business requirements and users.",
      whatWeBuild: [
        "SaaS platforms",
        "Customer portals",
        "Admin dashboards",
        "Business web applications"
      ],
      keyCapabilities: [
        "React",
        "TypeScript",
        "Vite",
        "REST APIs",
        "Cloud Deployment",
        "Responsive UI"
      ]
    }
  },
  // 03. Mobile Applications
  mobile_apps: {
    id: "mobile_apps",
    originalNumber: "03",
    icon: <Smartphone size={20} strokeWidth={1.75} />,
    eyebrow: "MOBILE ENGINEERING",
    title: "Mobile Applications",
    desc: "High-performance native and cross-platform mobile apps for iOS and Android. Built with fluid layouts, offline capabilities, and biometric login parameters.",
    tags: ["REACT NATIVE", "FLUTTER", "IOS & ANDROID", "OAUTH LOCKS"],
    themeColor: '#8b5cf6',
    gif: serviceVisuals.mobile_apps,
    modalDetails: {
      description: "We develop high-performance mobile applications with fluid interfaces, reliable APIs, and scalable backend architecture.",
      whatWeBuild: [
        "Customer mobile applications",
        "Business applications",
        "Cross-platform applications",
        "Mobile dashboards"
      ],
      keyCapabilities: [
        "React Native",
        "Flutter",
        "iOS",
        "Android",
        "Push Notifications",
        "API Integration"
      ]
    }
  },
  // 04. AI Solutions
  ai_solutions: {
    id: "ai_solutions",
    originalNumber: "04",
    icon: <BrainCircuit size={20} strokeWidth={1.75} />,
    eyebrow: "ARTIFICIAL INTELLIGENCE",
    title: "AI Solutions",
    desc: "Custom large language models (LLMs), document processing, intelligence analytics, and neural data processing engines to replace manual processes.",
    tags: ["LLM INTEGRATION", "RAG PIPELINES", "VECTOR SEARCH", "AI AUTOMATION"],
    themeColor: '#00a8e8',
    gif: serviceVisuals.ai_solutions,
    modalDetails: {
      description: "We integrate practical AI capabilities into business applications to automate processes, analyze information, and improve decision-making.",
      whatWeBuild: [
        "AI assistants",
        "Intelligent automation",
        "Data intelligence systems",
        "Custom AI integrations"
      ],
      keyCapabilities: [
        "LLM Integration",
        "RAG",
        "Vector Search",
        "ML Pipelines",
        "AI Automation",
        "Data Analytics"
      ]
    }
  },
  // 05. Cyber Security
  cyber_security: {
    id: "cyber_security",
    originalNumber: "05",
    icon: <ShieldAlert size={20} strokeWidth={1.75} />,
    eyebrow: "CYBER DEFENSE & COMPLIANCE",
    title: "Cyber Security",
    desc: "Advanced vulnerability auditing, mock pen-testing, and compliance readiness (GDPR/HIPAA). We block injections, secure SQL structures, and harden codebases.",
    tags: ["VULNERABILITY AUDITS", "PENETRATION TESTS", "OWASP HARDENING"],
    themeColor: '#3fa9dd',
    gif: serviceVisuals.cyber_security,
    modalDetails: {
      description: "We provide comprehensive security audits, vulnerability assessments, and threat mitigation to protect your core digital assets.",
      whatWeBuild: [
        "Vulnerability audit pipelines",
        "Encrypted auth gateways",
        "Penetration testing suites",
        "Security compliance dashboards"
      ],
      keyCapabilities: [
        "OWASP Hardening",
        "Penetration Testing",
        "Vulnerability Audits",
        "Data Encryption",
        "Access Controls",
        "Threat Mitigation"
      ]
    }
  },
  // 06. Cloud Infrastructure
  cloud_devops: {
    id: "cloud_devops",
    originalNumber: "06",
    icon: <CloudFog size={20} strokeWidth={1.75} />,
    eyebrow: "CLOUD & INFRASTRUCTURE",
    title: "Cloud Infrastructure",
    desc: "Secure multi-tenant AWS/GCP cloud environments. Fully integrated Cloudflare CDN edges, caching policies, and load balancers to support high traffic volume.",
    tags: ["AWS VPC", "DOCKER NODES", "CLOUDFLARE WAF", "CI/CD SPRINTS"],
    themeColor: '#8b5cf6',
    gif: serviceVisuals.cloud_devops,
    modalDetails: {
      description: "We architect resilient, multi-tenant cloud ecosystems on AWS/GCP with automated CI/CD deployment pipelines and edge caching.",
      whatWeBuild: [
        "Automated CI/CD pipelines",
        "Multi-tenant cloud infrastructure",
        "Docker & Kubernetes clusters",
        "Global CDN edge networks"
      ],
      keyCapabilities: [
        "AWS VPC",
        "Docker Nodes",
        "Kubernetes",
        "Cloudflare WAF",
        "Terraform",
        "CI/CD Sprints"
      ]
    }
  },
  // 07. Business Automation
  business_automation: {
    id: "business_automation",
    originalNumber: "07",
    icon: <Workflow size={20} strokeWidth={1.75} />,
    eyebrow: "WORKFLOW AUTOMATION",
    title: "Business Automation",
    desc: "Streamlining operations through custom automation scripts, legacy system integrations, and automated digital ledger workflows to reduce overhead.",
    tags: ["PROCESS PIPELINES", "LEGACY LINKERS", "CRON ENGINES", "API AUTOMATION"],
    themeColor: '#00a8e8',
    gif: serviceVisuals.business_automation,
    modalDetails: {
      description: "We streamline business operations through automated data synchronization, legacy linkers, and cron-driven transactional workflows.",
      whatWeBuild: [
        "Process automation pipelines",
        "Legacy database linkers",
        "Automated invoice & billing systems",
        "Real-time sync engines"
      ],
      keyCapabilities: [
        "Process Pipelines",
        "Legacy Linkers",
        "Cron Engines",
        "API Automation",
        "Data Validation",
        "Error Fallbacks"
      ]
    }
  },
  // 08. Digital Transformation
  digital_transformation: {
    id: "digital_transformation",
    originalNumber: "08",
    icon: <GitMerge size={20} strokeWidth={1.75} />,
    eyebrow: "DIGITAL MODERNIZATION",
    title: "Digital Transformation",
    desc: "Consulting and migration plans to transition paper or legacy software processes to secure, modern, highly accessible cloud web ecosystems.",
    tags: ["MIGRATION PLANS", "MODERNIZATION", "SYSTEMS AUDITS"],
    themeColor: '#00a8e8',
    gif: serviceVisuals.digital_transformation,
    modalDetails: {
      description: "We guide enterprises through modernizing paper-based and legacy software workflows into accessible, cloud-native digital ecosystems.",
      whatWeBuild: [
        "Legacy-to-cloud migrations",
        "Digital workflow platforms",
        "Centralized data lakes",
        "Modern employee & client portals"
      ],
      keyCapabilities: [
        "Migration Plans",
        "Modernization",
        "Systems Audits",
        "Data Architecture",
        "Cloud Strategy",
        "Change Management"
      ]
    }
  },
  // 09. IT Consulting
  it_consulting: {
    id: "it_consulting",
    originalNumber: "09",
    icon: <UserCheck size={20} strokeWidth={1.75} />,
    eyebrow: "STRATEGIC ADVISORY",
    title: "IT Consulting",
    desc: "Direct strategic guidance on custom codebase health, security vulnerabilities, cloud scalability margins, and long-term architectural pathways.",
    tags: ["SECURITY AUDITS", "SCALABILITY MAPS", "TECH APPRAISALS"],
    themeColor: '#3fa9dd',
    gif: serviceVisuals.it_consulting,
    modalDetails: {
      description: "We deliver strategic technical guidance on architecture health, scalability margins, security audits, and long-term software roadmaps.",
      whatWeBuild: [
        "Technical architecture blueprints",
        "Scalability & growth roadmaps",
        "Software licensing audits",
        "Infrastructure optimization plans"
      ],
      keyCapabilities: [
        "Security Audits",
        "Scalability Maps",
        "Tech Appraisals",
        "Code Auditing",
        "Vendor Evaluation",
        "Cost Optimization"
      ]
    }
  },
  // 10. E-Commerce Solutions
  ecommerce_solutions: {
    id: "ecommerce_solutions",
    originalNumber: "10",
    icon: <ShoppingCart size={20} strokeWidth={1.75} />,
    eyebrow: "COMMERCE & RETAIL TECH",
    title: "E-Commerce Solutions",
    desc: "Scalable digital storefronts with integrated payment gateways, dynamic inventory management, and high-conversion user journeys.",
    tags: ["SHOPIFY PLUS", "WOOCOMMERCE", "PAYMENT APIS"],
    themeColor: '#8b5cf6',
    gif: serviceVisuals.ecommerce_solutions,
    modalDetails: {
      description: "We engineer high-conversion digital storefronts with secure payment gateways, dynamic inventory management, and zero-downtime scalability.",
      whatWeBuild: [
        "Custom digital storefronts",
        "Multi-currency checkout engines",
        "Inventory sync systems",
        "Cart abandonment recovery flows"
      ],
      keyCapabilities: [
        "Shopify Plus",
        "WooCommerce",
        "Payment APIs",
        "Inventory Sync",
        "Order Automation",
        "Checkout UX"
      ]
    }
  },
  // 11. UI/UX & Interactive Design
  ui_ux_design: {
    id: "ui_ux_design",
    originalNumber: "11",
    icon: <PenTool size={20} strokeWidth={1.75} />,
    eyebrow: "PRODUCT & EXPERIENCE DESIGN",
    title: "UI/UX & Interactive Design",
    desc: "Stunning, human-centric interface designs and micro-animations that elevate your brand identity and ensure frictionless user experiences.",
    tags: ["FIGMA PROTOTYPES", "WIREFRAMING", "INTERACTION DESIGN"],
    themeColor: '#00a8e8',
    gif: serviceVisuals.ui_ux_design,
    modalDetails: {
      description: "We craft human-centric interface designs, interactive prototypes, and design systems that elevate brand identity and user satisfaction.",
      whatWeBuild: [
        "High-fidelity Figma prototypes",
        "Design systems & component libraries",
        "Interactive user journeys",
        "Micro-animation specifications"
      ],
      keyCapabilities: [
        "Figma Prototypes",
        "Wireframing",
        "Interaction Design",
        "Design Systems",
        "Usability Testing",
        "Brand Systems"
      ]
    }
  },
  // 12. Technical SEO & Web Analytics
  technical_seo: {
    id: "technical_seo",
    originalNumber: "12",
    icon: <Globe size={20} strokeWidth={1.75} />,
    eyebrow: "SEARCH PERFORMANCE & TELEMETRY",
    title: "Technical SEO & Web Analytics",
    desc: "Deep search engine optimization, Core Web Vitals enhancements, and custom analytics dashboards to track your digital footprint.",
    tags: ["CORE WEB VITALS", "SCHEMA MARKUP", "ANALYTICS"],
    themeColor: '#3fa9dd',
    gif: serviceVisuals.technical_seo,
    modalDetails: {
      description: "We optimize website performance, Core Web Vitals, and search crawlability while setting up real-time analytics telemetry.",
      whatWeBuild: [
        "Core Web Vitals optimizations",
        "Structured schema markup implementations",
        "Real-time analytics dashboards",
        "Search conversion tracking funnels"
      ],
      keyCapabilities: [
        "Core Web Vitals",
        "Schema Markup",
        "Analytics Telemetry",
        "Lighthouse 100",
        "Conversion Tracking",
        "Index Optimization"
      ]
    }
  },
  // 13. CCTV & Video Surveillance
  cctv_surveillance: {
    id: "cctv_surveillance",
    originalNumber: "13",
    icon: <Video size={20} strokeWidth={1.75} />,
    eyebrow: "INTELLIGENT SURVEILLANCE",
    title: "CCTV & Video Surveillance",
    desc: "Enterprise IP camera networks, AI-powered motion analytics, optical tracking, and remote multi-site video feeds.",
    tags: ["AI COMPUTER VISION", "NVR STORAGE", "4K IP CAMERAS", "REMOTE MONITORING"],
    themeColor: '#00a8e8',
    image: cctvImg,
    gif: serviceVisuals.cctv_surveillance,
    modalDetails: {
      description: "Plan coverage for entrances, reception, parking, loading bays, boundaries, work areas, warehouses, corridors, lifts, staircases and emergency exits. Ask about ANPR, occupancy, PPE, fire and smoke alerts, and incident review. Exclude private spaces, notify staff and define access and retention rules.",
      whatWeBuild: [
        "AI Computer Vision & Motion Detection",
        "Centralized NVR & SAN Storage Arrays",
        "Multi-Site Cloud Remote Telemetry",
        "Thermal & Perimeter Optical Sensors"
      ],
      keyCapabilities: [
        "4K IP Cameras",
        "H.265+ Compression",
        "Optical Tracking",
        "VMS Management",
        "Cloud Backup",
        "Edge AI Analytics"
      ]
    }
  },
  // 14. Networking & Telephony Solutions
  networking: {
    id: "networking",
    originalNumber: "14",
    icon: <Network size={20} strokeWidth={1.75} />,
    eyebrow: "COMMUNICATIONS & ROUTING",
    title: "Networking & Telephony Solutions",
    desc: "Enterprise routing, multi-site VPN tunnels, VoIP telecommunications, and real-time packet telemetry dashboards.",
    tags: ["CORE ROUTING", "VOIP TELEPHONY", "IPSEC VPN", "NETWORK TELEMETRY"],
    themeColor: '#3fa9dd',
    image: networkingImg,
    gif: serviceVisuals.networking,
    modalDetails: {
      description: "Corporate VPN gateways, multi-site routing, VoIP telecommunications, and network management platforms to unify enterprise communication.",
      whatWeBuild: [
        "Enterprise Core Routing & Firewalls",
        "Site-to-Site IPsec & SSL VPN Gateways",
        "VoIP Telephony & SIP Trunk Systems",
        "Network Telemetry & Latency Monitoring"
      ],
      keyCapabilities: [
        "Enterprise Routing",
        "VPN Tunnels",
        "VoIP Systems",
        "QoS Traffic Shaping",
        "Bandwidth Monitoring",
        "Multi-WAN Failover"
      ]
    }
  },
  // 15. Turnkey Projects
  turnkey_projects: {
    id: "turnkey_projects",
    originalNumber: "15",
    icon: <Building2 size={20} strokeWidth={1.75} />,
    eyebrow: "END-TO-END IMPLEMENTATION",
    title: "Turnkey Projects",
    desc: "End-to-end technology and infrastructure implementation coordinated from planning through deployment.",
    tags: ["PROJECT DELIVERY", "END-TO-END EXECUTION", "SITE PLANNING"],
    themeColor: '#00a8e8',
    image: turnkeyImg,
    gif: serviceVisuals.turnkey_projects,
    modalDetails: {
      description: "Full-lifecycle physical and technical installations, overseeing site readiness, hardware procurement, systems integration, and on-site delivery for enterprise facilities.",
      whatWeBuild: [
        "Site readiness assessment and architectural infrastructure planning",
        "Hardware procurement, staging, and vendor coordination",
        "Physical system installation, testing, and commissioning",
        "Project delivery scheduling and handover documentation"
      ],
      keyCapabilities: [
        "Project Delivery",
        "Infrastructure Planning",
        "Technology Deployment",
        "Facility Staging",
        "Site Commissioning",
        "Lifecycle Management"
      ]
    }
  },
  // 16. Intrusion Detection Systems
  intrusion_detection: {
    id: "intrusion_detection",
    originalNumber: "16",
    icon: <BellRing size={20} strokeWidth={1.75} />,
    eyebrow: "PERIMETER SECURITY",
    title: "Intrusion Detection Systems",
    desc: "Advanced perimeter security, vibration sensors, laser tripwires, and immediate multi-channel intrusion alerts.",
    tags: ["PERIMETER SENSORS", "ZONE MONITORING", "ALARM SYSTEMS"],
    themeColor: '#3fa9dd',
    image: intrusionImg,
    gif: serviceVisuals.intrusion_detection,
    modalDetails: {
      description: "Multi-layered perimeter defense incorporating physical fence sensors, beam detectors, vibration pickups, and automated notification gateways.",
      whatWeBuild: [
        "Laser and infrared perimeter tripwires",
        "Vibration sensors for fence lines and vaults",
        "Centralized alarm panel integration",
        "Automated SMS and central monitoring telemetry"
      ],
      keyCapabilities: [
        "Zone Monitoring",
        "Perimeter Sensors",
        "Alarm Integration",
        "Telemetry Relays",
        "Tamper Detection",
        "24/7 Monitoring"
      ]
    }
  },
  // 17. Access Control & Biometrics
  access_control: {
    id: "access_control",
    originalNumber: "17",
    icon: <KeyRound size={20} strokeWidth={1.75} />,
    eyebrow: "IDENTITY & ACCESS",
    title: "RFID Systems, Access Control & Biometrics",
    desc: "Biometric readers, smart badge authentication, RFID turnstiles, and role-based physical access management.",
    tags: ["BIOMETRIC READERS", "RFID ENTRY", "SMART BARRIERS"],
    themeColor: '#8b5cf6',
    image: accessControlImg,
    gif: serviceVisuals.access_control,
    modalDetails: {
      description: "Secure facility entrance management integrating biometric facial/fingerprint terminals, RFID card scanners, electromagnetic locks, and turnstiles.",
      whatWeBuild: [
        "Biometric facial recognition & fingerprint terminals",
        "Smart RFID card and contactless reader panels",
        "Automated turnstiles, boom barriers, and magnetic strikes",
        "Time & attendance software synchronization"
      ],
      keyCapabilities: [
        "Biometric Scanners",
        "RFID Gateways",
        "Door Interlocks",
        "Access Policies",
        "Attendance Sync",
        "Audit Logging"
      ]
    }
  },
  // 18. Enterprise Switches & Storage
  switches_storage: {
    id: "switches_storage",
    originalNumber: "18",
    icon: <HardDrive size={20} strokeWidth={1.75} />,
    eyebrow: "DATA INFRASTRUCTURE",
    title: "Enterprise Switches & Storage",
    desc: "Layer 2/3 managed switches, SAN/NAS storage arrays, server racks, and high-throughput data backbones.",
    tags: ["SAN/NAS STORAGE", "MANAGED SWITCHES", "SERVER RACKS"],
    themeColor: '#00a8e8',
    image: switchesStorageImg,
    gif: serviceVisuals.switches_storage,
    modalDetails: {
      description: "High-capacity network distribution and data persistence engineering utilizing managed enterprise switching fabrics and clustered SAN/NAS arrays.",
      whatWeBuild: [
        "Managed Layer 2/3 core and edge network switches",
        "High-throughput SAN/NAS enterprise storage nodes",
        "Server rack cabling, PDU power distribution, and cable management",
        "RAID array configurations and redundancy testing"
      ],
      keyCapabilities: [
        "L2/L3 Switching",
        "SAN Storage",
        "NAS Arrays",
        "VLAN Segmentation",
        "10GbE SFP+",
        "Redundant Power"
      ]
    }
  },
  // 19. Logistics & Supply Chain Systems
  logistics: {
    id: "logistics",
    originalNumber: "19",
    icon: <Truck size={20} strokeWidth={1.75} />,
    eyebrow: "SUPPLY CHAIN TECH",
    title: "Logistics & Supply Chain Systems",
    desc: "Warehouse automation equipment, material handling logistics, and barcode/RFID fleet tracking setups.",
    tags: ["WAREHOUSE FLEET", "MATERIAL HANDLING", "SUPPLY TRACKING"],
    themeColor: '#3fa9dd',
    image: logisticsImg,
    gif: serviceVisuals.logistics,
    modalDetails: {
      description: "Technical setup of physical warehouse distribution chains, automated sorting conveyors, barcode/RFID scanners, and equipment maintenance.",
      whatWeBuild: [
        "Barcode scanner guns and fixed RFID reader docks",
        "Warehouse routing layouts and parcel tracking infrastructure",
        "Conveyor system sensor integration",
        "Vehicle telematics and staging hardware"
      ],
      keyCapabilities: [
        "RFID Tracking",
        "Warehouse Tech",
        "Conveyor Sensors",
        "Fleet Staging",
        "Material Flow",
        "Inventory Scanning"
      ]
    }
  },
  // 20. Electrical & Electronic Systems
  electrical_electronics: {
    id: "electrical_electronics",
    originalNumber: "20",
    icon: <Zap size={20} strokeWidth={1.75} />,
    eyebrow: "POWER & CIRCUITS",
    title: "Electrical & Electronic Systems",
    desc: "Commercial electrical wiring, uninterrupted power supply (UPS) banks, generator linkers, and surge panels.",
    tags: ["POWER DISTRIBUTION", "UPS SYSTEMS", "CIRCUIT SAFETY"],
    themeColor: '#8b5cf6',
    image: electricalImg,
    gif: serviceVisuals.electrical_electronics,
    modalDetails: {
      description: "Clean power provisioning and critical energy redundancy for server rooms, industrial machinery, and office facilities.",
      whatWeBuild: [
        "High-capacity online UPS systems with battery banks",
        "Automated transfer switches (ATS) for backup generators",
        "Dedicated server room power distribution units (PDU)",
        "Surge protection and electrical earthing grids"
      ],
      keyCapabilities: [
        "Online UPS",
        "Generator Sync",
        "PDU Wiring",
        "Surge Protection",
        "Earthing Systems",
        "Load Balancing"
      ]
    }
  },
  // 21. Fire Safety & Suppression Systems
  fire_fighting: {
    id: "fire_fighting",
    originalNumber: "21",
    icon: <Flame size={20} strokeWidth={1.75} />,
    eyebrow: "FIRE & SAFETY TECH",
    title: "Fire Safety & Suppression Systems",
    desc: "Addressable fire alarm panels, clean-agent gas suppression systems, and thermal smoke sensor networks.",
    tags: ["SMOKE DETECTORS", "GAS SUPPRESSION", "FIRE ALARMS"],
    themeColor: '#00a8e8',
    image: fireFightingImg,
    gif: serviceVisuals.fire_fighting,
    modalDetails: {
      description: "Life-safety compliance and mission-critical server room fire defense using addressable smoke sensors and waterless gas flooding systems.",
      whatWeBuild: [
        "Addressable multi-zone fire alarm control panels",
        "FM200 / Novec 1230 gas flooding for server rooms",
        "Optical smoke and rate-of-rise heat detectors",
        "Emergency strobes, hooters, and evacuation audio"
      ],
      keyCapabilities: [
        "Gas Suppression",
        "Smoke Detection",
        "Alarm Panels",
        "Thermal Sensors",
        "Evacuation Audio",
        "Compliance Certs"
      ]
    }
  },
  // 22. Wireless & RF Communications
  wireless_technology: {
    id: "wireless_technology",
    originalNumber: "22",
    icon: <Wifi size={20} strokeWidth={1.75} />,
    eyebrow: "WIRELESS NETWORKING",
    title: "Wireless & RF Communications",
    desc: "Long-range point-to-point wireless bridges, high-density enterprise Wi-Fi 6/7 mesh, and RF signal propagation.",
    tags: ["WIFI 6/7 MESH", "POINT-TO-POINT RF", "LONG-RANGE LINKS"],
    themeColor: '#3fa9dd',
    image: wirelessImg,
    gif: serviceVisuals.wireless_technology,
    modalDetails: {
      description: "Campus-wide wireless connectivity, multi-gigabit point-to-point wireless bridges, and zero-dead-zone mesh coverage for large facilities.",
      whatWeBuild: [
        "High-density enterprise Wi-Fi 6/7 access points",
        "Point-to-point and point-to-multipoint microwave bridges",
        "RF site surveys and spectrum interference analysis",
        "Outdoor weatherized wireless masts and directional antennas"
      ],
      keyCapabilities: [
        "Wi-Fi 6/7 Mesh",
        "PTP Bridges",
        "RF Spectrum Analysis",
        "Antenna Arrays",
        "Guest Portals",
        "Roaming Handover"
      ]
    }
  },
  // 23. Industrial Hardware & Tools
  hardware_tools: {
    id: "hardware_tools",
    originalNumber: "23",
    icon: <Wrench size={20} strokeWidth={1.75} />,
    eyebrow: "INDUSTRIAL EQUIPMENT",
    title: "Industrial Hardware & Tools",
    desc: "Industrial calibration meters, fiber fusion splicers, server rack equipment, and heavy tooling solutions.",
    tags: ["TESTING METERS", "RACK TOOLING", "INSTALL HARDWARE"],
    themeColor: '#8b5cf6',
    image: hardwareToolsImg,
    gif: serviceVisuals.hardware_tools,
    modalDetails: {
      description: "Professional-grade diagnostic, calibration, and installation hardware equipment supplied and maintained for technical deployments.",
      whatWeBuild: [
        "Optical fiber fusion splicers and OTDR testing kits",
        "Ethernet cable certifiers and network multimeters",
        "Server rack mounting tooling and torque-controlled fastening gear",
        "Industrial toolkits for field technicians"
      ],
      keyCapabilities: [
        "Fiber Splicing",
        "OTDR Testing",
        "Cable Certifiers",
        "Rack Hardware",
        "Field Tooling",
        "Diagnostic Meters"
      ]
    }
  },
  // 24. Network & Cabling Infrastructure
  network_infrastructure: {
    id: "network_infrastructure",
    originalNumber: "24",
    icon: <Cable size={20} strokeWidth={1.75} />,
    eyebrow: "STRUCTURED CABLING",
    title: "Network & Cabling Infrastructure",
    desc: "Structured Cat6A/Cat7 copper cabling, single/multi-mode fiber backbones, certified cable testing, and rack patch panels.",
    tags: ["CAT6A / CAT7 CABLING", "FIBER OPTIC BACKBONES", "PATCH PANELS", "RACK DRESSING"],
    themeColor: '#00a8e8',
    image: networkInfraImg,
    gif: serviceVisuals.network_infrastructure,
    modalDetails: {
      description: "Enterprise physical structured cabling networks adhering to ANSI/TIA/EIA standards for server rooms, data centers, and multi-floor commercial buildings.",
      whatWeBuild: [
        "Cat6A and Cat7 shielded structured copper cabling runs",
        "Single-mode and multi-mode armored fiber optic backbones",
        "High-density patch panel termination and laser certification",
        "Cable tray routing, raceways, and rack cable dressing"
      ],
      keyCapabilities: [
        "Cat6A / Cat7 Cabling",
        "Fiber Optic Backbones",
        "Patch Panels",
        "Fluke Certification",
        "Cable Dressing",
        "ANSI/TIA Standards"
      ]
    }
  }
};

/**
 * Helper to assign refined, technology-specific subtle accent colors
 */
function getTechBadgeStyle(tag: string) {
  const t = tag.toUpperCase();
  if (t.includes('REACT')) {
    return {
      bg: 'bg-cyan-500/10 dark:bg-cyan-500/15',
      border: 'border-cyan-500/30 dark:border-cyan-400/35',
      text: 'text-cyan-700 dark:text-cyan-300',
      dot: 'bg-cyan-400'
    };
  }
  if (t.includes('TYPESCRIPT') || t.includes('TS')) {
    return {
      bg: 'bg-blue-500/10 dark:bg-blue-500/15',
      border: 'border-blue-500/30 dark:border-blue-400/35',
      text: 'text-blue-700 dark:text-blue-300',
      dot: 'bg-blue-400'
    };
  }
  if (t.includes('PYTHON')) {
    return {
      bg: 'bg-amber-500/10 dark:bg-amber-500/15',
      border: 'border-amber-500/30 dark:border-amber-400/35',
      text: 'text-amber-700 dark:text-amber-300',
      dot: 'bg-amber-400'
    };
  }
  if (t.includes('AI') || t.includes('LLM') || t.includes('RAG') || t.includes('VECTOR') || t.includes('ML')) {
    return {
      bg: 'bg-violet-500/10 dark:bg-violet-500/15',
      border: 'border-violet-500/30 dark:border-violet-400/35',
      text: 'text-violet-700 dark:text-violet-300',
      dot: 'bg-violet-400'
    };
  }
  if (t.includes('SECURITY') || t.includes('AUDIT') || t.includes('OWASP') || t.includes('PENETRATION')) {
    return {
      bg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
      border: 'border-emerald-500/30 dark:border-emerald-400/35',
      text: 'text-emerald-700 dark:text-emerald-300',
      dot: 'bg-emerald-400'
    };
  }
  return {
    bg: 'bg-brand/10 dark:bg-brand/15',
    border: 'border-brand/25 dark:border-brand/30',
    text: 'text-navy dark:text-brand-light',
    dot: 'bg-brand'
  };
}

/**
 * Compact, Touch-Friendly Interactive Service Row Component
 */
function CompactServiceRow({
  service,
  onOpenDetails
}: {
  service: ServiceItemData;
  onOpenDetails: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpenDetails}
      className="group w-full text-left p-4 sm:p-5 rounded-2xl bg-white/80 dark:bg-white/[0.02] border border-slate-200/50 dark:border-white/[0.04] hover:bg-white hover:border-brand/35 dark:hover:bg-white/[0.04] dark:hover:border-brand/25 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_28px_-8px_rgba(0,168,232,0.15)] dark:hover:shadow-[0_8px_28px_-8px_rgba(0,168,232,0.1)] transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 hover:-translate-y-[2px]"
      aria-label={`View details for ${service.title}`}
    >
      <div className="flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
        <div className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100/60 dark:from-slate-800/60 dark:to-slate-800/30 group-hover:from-brand/[0.08] group-hover:to-brand/[0.15] border border-slate-200/60 dark:border-slate-700/40 group-hover:border-brand/30 transition-all duration-300 flex items-center justify-center">
          <span className="font-orbitron text-xs sm:text-[13px] font-black text-slate-500 dark:text-slate-400 group-hover:text-brand transition-colors">
            {service.originalNumber}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2.5 mb-1">
            <span className="text-brand shrink-0 opacity-60 group-hover:opacity-100 transition-opacity">
              {service.icon}
            </span>
            <h4 className="font-montserrat font-bold text-sm sm:text-[15px] text-navy dark:text-white group-hover:text-brand dark:group-hover:text-brand-light transition-colors truncate leading-snug">
              {service.title}
            </h4>
          </div>
          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400/70 font-normal line-clamp-1 hidden sm:block pl-[30px]">
            {service.desc}
          </p>
        </div>
      </div>

      <div className="shrink-0 flex items-center gap-2 pl-2">
        <span className="hidden lg:inline font-orbitron text-[10px] font-bold uppercase tracking-widest text-slate-300 dark:text-slate-600 group-hover:text-brand transition-colors">Details</span>
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-50 dark:bg-slate-800/40 group-hover:bg-gradient-to-br group-hover:from-brand group-hover:to-brand-deep text-slate-400 dark:text-slate-500 group-hover:text-white transition-all duration-300 flex items-center justify-center group-hover:shadow-[0_4px_14px_-3px_rgba(0,168,232,0.35)]">
          <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
        </div>
      </div>
    </button>
  );
}

export const serviceCount = Object.keys(SERVICES_MAP).length;

export function Services() {
  const [search, setSearch] = useState('');
  const [domain, setDomain] = useState('');
  const results = SERVICE_CATEGORIES.filter(cat => !domain || cat.id === domain)
    .flatMap(cat => cat.serviceIds.map(id => SERVICES_MAP[id]))
    .filter(item => matchesCatalog(search, [item.title, item.desc, ...item.tags, item.modalDetails.description,
      ...item.modalDetails.whatWeBuild, ...item.modalDetails.keyCapabilities]));
  const navigate = useNavigate();
  const [activeCategoryId, setActiveCategoryId] = useState<string>(SERVICE_CATEGORIES[0].id);
  const [mobileExpandedCatId, setMobileExpandedCatId] = useState<string | null>(SERVICE_CATEGORIES[0].id);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);

  const handleCategoryChange = useCallback((catId: string) => {
    setActiveCategoryId(catId);
    requestAnimationFrame(() => {
      if (rightPanelRef.current) {
        rightPanelRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        const rect = rightPanelRef.current.getBoundingClientRect();
        if (rect.top < 80 || rect.top > window.innerHeight * 0.4) {
          window.scrollTo({
            top: window.scrollY + rect.top - 96,
            behavior: 'smooth',
          });
        }
      }
    });
  }, []);

  // Close modals on Escape key and lock body/html scroll without layout shift
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedServiceId(null);
      }
    };
    if (selectedServiceId !== null) {
      window.addEventListener('keydown', handleKeyDown);
      const originalBodyOverflow = document.body.style.overflow;
      const originalHtmlOverflow = document.documentElement.style.overflow;
      const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;

      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      if (scrollBarWidth > 0) {
        document.body.style.paddingRight = `${scrollBarWidth}px`;
      }

      // Stop Lenis smooth scrolling while modal is open so touch/wheel events on the modal are not hijacked
      if ((window as any).__lenis) {
        (window as any).__lenis.stop();
      }

      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = originalBodyOverflow;
        document.documentElement.style.overflow = originalHtmlOverflow;
        document.body.style.paddingRight = '';

        if ((window as any).__lenis) {
          (window as any).__lenis.start();
        }
      };
    }
  }, [selectedServiceId]);

  const activeCategory = SERVICE_CATEGORIES.find(c => c.id === activeCategoryId) || SERVICE_CATEGORIES[0];
  const activeService = selectedServiceId ? SERVICES_MAP[selectedServiceId] : null;

  return (
    <section
      id="services"
      className="relative py-24 sm:py-28 lg:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#f0f5fa] via-slate-50 to-[#f0f5fa] dark:from-[#040a14] dark:via-ink-800 dark:to-[#040a14] overflow-hidden border-t border-slate-200/60 dark:border-white/[0.06] transition-colors duration-300"
    >
      {/* Background Lighting Layers with Atmospheric Depth */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#e3edf7]/60 dark:from-[#040f1e]/80 via-transparent to-transparent" />
        <div className="absolute -top-20 -left-40 sm:-left-56 w-[500px] sm:w-[800px] h-[500px] sm:h-[800px] rounded-full bg-brand/[0.06] dark:bg-brand/[0.08] blur-[150px] sm:blur-[180px]" />
        <div className="absolute top-1/4 right-0 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] rounded-full bg-brand-deep/[0.04] dark:bg-brand-deep/[0.06] blur-[140px] sm:blur-[170px]" />
        <div className="absolute -bottom-20 left-1/3 w-[500px] sm:w-[900px] h-[350px] rounded-full bg-navy/[0.03] dark:bg-brand/[0.05] blur-[160px]" />
        <div
          className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(currentColor 0.8px, transparent 0.8px)`,
            backgroundSize: '32px 32px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">

        {/* Section Header */}
        <div className="mb-14 sm:mb-16 lg:mb-14">
          <m.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-12"
          >
            <div className="max-w-3xl text-left">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-brand/[0.08] to-brand-deep/[0.05] dark:from-brand/[0.12] dark:to-brand-deep/[0.08] border border-brand/[0.12] dark:border-brand/[0.15] shadow-[0_1px_6px_-2px_rgba(0,168,232,0.1)]">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-50" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand" />
                  </span>
                  <span className="font-orbitron font-bold text-[11px] tracking-[0.16em] text-brand uppercase">
                    Our Services
                  </span>
                </div>
                <div className="h-5 w-px bg-gradient-to-b from-transparent via-slate-300/60 to-transparent dark:via-slate-700/60" />
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest">{serviceCount} Enterprise Solutions</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[46px] font-extrabold tracking-tight text-navy dark:text-white mb-5 leading-[1.06] font-montserrat">
                Technology Solutions Built{' '}
                <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-[#0ea5e9] to-brand-deep">
                  Around Your Business
                </span>
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300/90 leading-[1.7] max-w-2xl">
                Explore our unified engineering, cloud, security, and digital ecosystem across 6 core domains. Select any category to view specialized services and technical capabilities.
              </p>
            </div>

            {/* Stats Capsules — desktop only */}
            <div className="hidden lg:flex items-center gap-4 shrink-0 pb-2">
              {[
                { value: '6', label: 'Core Domains', icon: <Layers size={14} /> },
                { value: String(serviceCount), label: 'Services', icon: <Sparkles size={14} /> },
                { value: '100%', label: 'In-House', icon: <Building2 size={14} /> },
              ].map((stat) => (
                <div key={stat.label} className="group flex flex-col items-center px-6 py-3.5 rounded-2xl bg-gradient-to-b from-white to-slate-50/80 dark:from-[#0A1424] dark:to-[#0A1424]/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/50 shadow-[0_4px_16px_-4px_rgba(0,20,60,0.08)] dark:shadow-[0_4px_16px_-4px_rgba(0,168,232,0.06)] hover:shadow-[0_8px_24px_-6px_rgba(0,168,232,0.15)] transition-shadow duration-300">
                  <span className="font-orbitron font-extrabold text-xl text-brand leading-none">{stat.value}</span>
                  <div className="flex items-center gap-1 mt-1.5">
                    <span className="text-slate-400 dark:text-slate-500">{stat.icon}</span>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </m.div>
        </div>

        {/* ========================================================================= */}
        {/* 1. DESKTOP & TABLET SERVICE EXPLORER (Two-Column Interactive Experience)  */}
        {/* ========================================================================= */}
        <div className="mb-6 flex flex-wrap items-center gap-3 text-slate-900 dark:text-white">
          <input type="search" aria-label="Search services" placeholder="Search services or capabilities"
            value={search} onChange={e => setSearch(e.target.value)}
            className="min-w-0 flex-1 basis-64 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900" />
          <select aria-label="Service category" value={domain} onChange={e => setDomain(e.target.value)}
            className="max-w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900">
            <option value="">All service categories</option>
            {SERVICE_CATEGORIES.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
          </select>
          {(search || domain) && <button type="button" className="p-2 text-sm underline" onClick={() => { setDomain(''); setSearch(''); }}>Clear filters</button>}
        </div>
        {search || domain ? (
          <div>
            <p role="status" className="mb-4 text-sm dark:text-white">{results.length ? results.length + (results.length === 1 ? ' service' : ' services') : 'No matching services'}</p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {results.map(item => <button type="button" key={item.id} onClick={() => setSelectedServiceId(item.id)}
                className="rounded-2xl border border-slate-200 bg-white p-5 text-left text-slate-900 hover:border-sky-500">
                <strong className="flex items-center gap-2">{item.icon}{item.title}</strong>
                <span className="mt-2 block text-sm text-slate-600">{item.desc}</span>
              </button>)}
            </div>
          </div>
        ) : <>
        <div className="hidden lg:grid lg:grid-cols-12 gap-6 xl:gap-8 items-start">

          {/* LEFT COLUMN: Compact Category Navigation (6 Domain Cards) */}
          <div className="lg:col-span-5 flex flex-col space-y-2 p-3 pt-[88px] rounded-3xl bg-slate-50/60 dark:bg-ink-800/40 border border-slate-100 dark:border-white/[0.03]">
            {SERVICE_CATEGORIES.map((cat) => {
              const isSelected = activeCategoryId === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  aria-expanded={isSelected}
                  aria-controls={`service-category-panel-${cat.id}`}
                  className={`group relative text-left p-4 rounded-2xl transition-all duration-300 cursor-pointer border focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 ${
                    isSelected
                      ? 'bg-gradient-to-br from-white to-[#f8fbff] dark:from-[#0a1628] dark:to-[#0c1a30] border-brand/60 shadow-[0_8px_32px_-8px_rgba(0,168,232,0.2)] dark:shadow-[0_8px_32px_-8px_rgba(0,168,232,0.12)]'
                      : 'bg-white/80 dark:bg-ink-700/50 border-slate-200/60 dark:border-white/[0.06] hover:border-brand/35 dark:hover:border-brand/20 hover:bg-white dark:hover:bg-[#0a1628]/60 hover:shadow-[0_4px_20px_-6px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_4px_20px_-6px_rgba(0,168,232,0.08)]'
                  }`}
                >
                  {isSelected && (
                    <m.div
                      layoutId="activeCategoryIndicator"
                      className="absolute left-0 top-3 bottom-3 w-[3px] bg-gradient-to-b from-brand to-brand-deep rounded-r-full"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}

                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isSelected
                        ? 'bg-gradient-to-br from-brand to-brand-deep text-white [&_svg]:text-white shadow-md shadow-brand/25'
                        : 'bg-slate-100 dark:bg-slate-800/70 text-slate-400 dark:text-slate-500 group-hover:text-brand'
                    }`}>
                      {cat.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className={`font-montserrat font-extrabold text-[14px] transition-colors leading-snug truncate ${
                          isSelected
                            ? 'text-navy dark:text-white'
                            : 'text-navy dark:text-white group-hover:text-brand dark:group-hover:text-brand-light'
                        }`}>
                          {cat.name}
                        </h3>
                        <span className={`shrink-0 font-orbitron text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider transition-all duration-300 ${
                          isSelected
                            ? 'bg-gradient-to-r from-navy to-[#0a3060] text-white dark:from-navy/90 dark:to-[#0a3060]/90 dark:text-sky-200'
                            : 'bg-slate-50 dark:bg-slate-800/50 text-slate-400 dark:text-slate-500'
                        }`}>
                          {cat.serviceIds.length.toString().padStart(2, '0')}
                        </span>
                      </div>
                      <p className={`text-[11px] leading-relaxed line-clamp-1 mt-0.5 transition-colors ${
                        isSelected ? 'text-slate-500 dark:text-slate-400' : 'text-slate-400 dark:text-slate-500'
                      }`}>
                        {cat.shortDesc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT COLUMN: Active Category Services Panel — 2-Column Card Grid with GIF Thumbnails */}
          <div ref={rightPanelRef} className="lg:col-span-7 flex flex-col lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
            <div
              id={`service-category-panel-${activeCategory.id}`}
              className="relative overflow-hidden"
            >
              {/* Active Category Header Bar */}
              <div className="flex items-center justify-between p-4 mb-5 rounded-2xl bg-gradient-to-r from-slate-50 to-white dark:from-[#0a1628] dark:to-[#0c1a30] border border-slate-100 dark:border-white/[0.05]">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand to-brand-deep text-white [&_svg]:text-white flex items-center justify-center shadow-[0_4px_16px_-4px_rgba(0,168,232,0.4)]">
                    {activeCategory.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 mb-1">
                      <span className="font-orbitron text-[11px] font-bold text-brand tracking-wide">
                        Domain {activeCategory.number}
                      </span>
                      <div className="h-3.5 w-px bg-gradient-to-b from-transparent via-slate-300/50 to-transparent dark:via-slate-700/50" />
                      <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                        {activeCategory.serviceIds.length} Available Services
                      </span>
                    </div>
                    <h3 className="font-montserrat font-extrabold text-xl sm:text-[22px] text-navy dark:text-white leading-tight">
                      {activeCategory.name}
                    </h3>
                  </div>
                </div>
                <div className="hidden xl:flex items-center gap-1.5 text-[10px] font-orbitron font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                  <Check size={12} className="text-emerald-500" />
                  Active Domain
                </div>
              </div>

              {/* 2-Column Service Card Grid */}
              <AnimatePresence mode="popLayout" initial={false}>
                <m.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.14, ease: "easeOut" }}
                  className="grid grid-cols-2 gap-4"
                >
                  {activeCategory.serviceIds.map((sId) => {
                    const service = SERVICES_MAP[sId];
                    if (!service) return null;

                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => setSelectedServiceId(service.id)}
                        className="group relative text-left rounded-2xl bg-white dark:bg-[#0b1729] border border-slate-200/60 dark:border-white/[0.06] hover:border-brand/40 dark:hover:border-brand/25 shadow-sm hover:shadow-[0_12px_36px_-10px_rgba(0,168,232,0.18)] dark:hover:shadow-[0_12px_36px_-10px_rgba(0,168,232,0.1)] transition-all duration-300 cursor-pointer overflow-hidden hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 flex flex-col"
                        aria-label={`View details for ${service.title}`}
                      >
                        {/* GIF Thumbnail */}
                        <div className="relative h-36 xl:h-40 overflow-hidden bg-slate-100 dark:bg-slate-800/60">
                          <ControlledServiceGif
                            src={service.gif}
                            alt={service.title}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                          <span className="absolute top-3 left-3 font-orbitron text-[10px] font-bold text-white bg-gradient-to-r from-brand to-brand-deep px-2.5 py-1 rounded-lg shadow-md shadow-brand/30">
                            {service.originalNumber}
                          </span>
                          <div className="absolute bottom-3 right-3 w-9 h-9 rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md text-brand flex items-center justify-center opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 shadow-lg">
                            <ArrowRight size={15} />
                          </div>
                        </div>

                        {/* Card Content */}
                        <div className="flex-1 px-4 py-3.5 border-t border-slate-100 dark:border-white/[0.04]">
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="text-brand shrink-0">
                              {service.icon}
                            </span>
                            <h4 className="font-montserrat font-bold text-[13px] text-navy dark:text-white group-hover:text-brand dark:group-hover:text-brand-light transition-colors leading-snug truncate">
                              {service.title}
                            </h4>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400/70 leading-relaxed line-clamp-2 pl-7">
                            {service.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </m.div>
              </AnimatePresence>
            </div>
          </div>

        </div>

        {/* ========================================================================= */}
        {/* 2. MOBILE INTERACTIVE ACCORDION (100% Touch-Optimized, No Overflows)      */}
        {/* ========================================================================= */}
        <div className="lg:hidden flex flex-col space-y-3">
          {SERVICE_CATEGORIES.map((cat) => {
            const isExpanded = mobileExpandedCatId === cat.id;

            return (
              <div
                key={cat.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isExpanded
                    ? 'bg-white dark:bg-[#08111f] border-brand/60 shadow-[0_4px_20px_-6px_rgba(0,168,232,0.14)] dark:shadow-[0_4px_20px_-6px_rgba(0,168,232,0.08)]'
                    : 'bg-white/80 dark:bg-ink-700/60 border-slate-200/70 dark:border-white/[0.06]'
                }`}
              >
                {/* Touch-Friendly Category Header Button */}
                <button
                  type="button"
                  onClick={() => {
                    setMobileExpandedCatId(isExpanded ? null : cat.id);
                  }}
                  aria-expanded={isExpanded}
                  aria-controls={`mobile-panel-${cat.id}`}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-3 min-h-[60px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <span className={`font-orbitron font-black text-xs px-2 py-0.5 rounded-md border shrink-0 ${
                      isExpanded
                        ? 'bg-brand/15 text-brand border-brand/30'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
                    }`}>
                      {cat.number}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className={`font-montserrat font-extrabold text-sm sm:text-base leading-snug truncate ${
                        isExpanded ? 'text-brand dark:text-brand-light' : 'text-navy dark:text-white'
                      }`}>
                        {cat.name}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-400 uppercase">
                        {cat.serviceIds.length} Services
                      </span>
                    </div>
                  </div>

                  {/* Expand / Collapse Icon Pill */}
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border transition-all duration-300 ${
                    isExpanded
                      ? 'bg-brand text-white border-brand shadow-[0_2px_8px_-2px_rgba(0,168,232,0.4)]'
                      : 'bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 border-slate-200/80 dark:border-slate-700/60'
                  }`}>
                    {isExpanded ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>

                {/* Accordion Content Panel (Single-Active-Only) */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <m.div
                      id={`mobile-panel-${cat.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="p-3.5 sm:p-4 pt-2 sm:pt-2 space-y-2.5 border-t border-slate-100/80 dark:border-white/[0.04]">
                        <p className="text-xs text-slate-600 dark:text-slate-400 mb-2 px-1">
                          {cat.shortDesc}
                        </p>

                        {cat.serviceIds.map((sId) => {
                          const service = SERVICES_MAP[sId];
                          if (!service) return null;

                          return (
                            <CompactServiceRow
                              key={service.id}
                              service={service}
                              onOpenDetails={() => setSelectedServiceId(service.id)}
                            />
                          );
                        })}
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        </>}
      </div>

      {/* ========================================================================= */}
      {/* UNIFIED SERVICE DETAIL MODAL (CLEAN 3-TIER ARCHITECTURE VIA PORTAL)       */}
      {/* ========================================================================= */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {activeService !== null && (
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              data-lenis-prevent="true"
              data-lenis-prevent-wheel="true"
              data-lenis-prevent-touch="true"
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
              className="modal-overlay fixed inset-0 z-[99999] flex items-center justify-center p-2.5 sm:p-5 md:p-6 bg-[#030a14]/75 backdrop-blur-sm overflow-hidden"
              onClick={() => setSelectedServiceId(null)}
            >
              {/* Modal Shell Container - Content-driven natural height with viewport max bounds */}
              <m.div
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onClick={e => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={`${activeService.title} details`}
                data-lenis-prevent="true"
                data-lenis-prevent-wheel="true"
                data-lenis-prevent-touch="true"
                onWheel={(e) => e.stopPropagation()}
                onTouchMove={(e) => e.stopPropagation()}
                className="modal-shell relative z-10 my-auto flex h-auto max-h-[92dvh] sm:max-h-[860px] w-full max-w-[1140px] min-h-0 flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/60 dark:border-white/[0.08] bg-white dark:bg-[#0a1628] text-left shadow-[0_32px_80px_-16px_rgba(0,0,0,0.5),0_0_50px_rgba(0,168,232,0.1)]"
              >
                {/* 1. FIXED MODAL HEADER */}
                <header className="modal-header flex-none shrink-0 flex items-center justify-between px-4 sm:px-7 md:px-8 py-3 sm:py-3.5 border-b border-slate-200/60 dark:border-white/[0.06] bg-white/98 dark:bg-[#0a1628]/98 backdrop-blur-xl z-20">
                  <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap pr-4">
                    <span className="px-2.5 py-1 rounded-lg bg-gradient-to-br from-navy to-[#0a3060] text-white text-[10px] font-orbitron font-bold shadow-md shadow-navy/30 border border-white/10">
                      {activeService.originalNumber}
                    </span>
                    <span className="font-orbitron font-bold text-[10px] sm:text-[11px] tracking-[0.15em] text-brand uppercase">
                      {activeService.eyebrow}
                    </span>
                    <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">/</span>
                    <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase hidden sm:inline tracking-wide">
                      SHM Engineering
                    </span>
                  </div>

                  <button
                    onClick={() => setSelectedServiceId(null)}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.04] hover:bg-red-50 dark:hover:bg-red-500/10 hover:border-red-200 dark:hover:border-red-500/20 hover:text-red-500 transition-all text-slate-500 dark:text-slate-400 cursor-pointer flex items-center justify-center shrink-0"
                    aria-label="Close service detail dialog"
                  >
                    <X size={17} />
                  </button>
                </header>

                {/* 2. DEDICATED SCROLLABLE MODAL BODY */}
                <main
                  data-lenis-prevent="true"
                  data-lenis-prevent-wheel="true"
                  data-lenis-prevent-touch="true"
                  onWheel={(e) => e.stopPropagation()}
                  className="modal-body flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:px-7 md:py-4.5 custom-modal-scrollbar"
                  style={{
                    WebkitOverflowScrolling: 'touch',
                    touchAction: 'pan-y',
                    overscrollBehavior: 'contain',
                  }}
                >
                  <div className="flex flex-col lg:grid lg:grid-cols-12 gap-5 lg:gap-7 items-start pb-2 sm:pb-1">

                    {/* LEFT COLUMN: Service Info, Tech Stack, Capabilities */}
                    <div className="lg:col-span-7 flex flex-col w-full">
                      <h3 className="text-xl sm:text-2xl lg:text-[28px] font-extrabold font-montserrat text-navy dark:text-white leading-tight mb-2">
                        {activeService.title}
                      </h3>

                      <p className="text-[13px] sm:text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed mb-4">
                        {activeService.modalDetails.description}
                      </p>

                      {/* Technology / Architecture Stack */}
                      <div className="mb-4 p-3 sm:p-3.5 rounded-xl bg-slate-50/80 dark:bg-white/[0.02] border border-slate-200/50 dark:border-white/[0.04]">
                        <div className="flex items-center gap-1.5 mb-2">
                          <Layers size={13} className="text-brand" />
                          <h4 className="font-orbitron font-bold text-[10px] tracking-[0.14em] text-navy/70 dark:text-slate-400 uppercase">
                            Technologies &amp; Architecture
                          </h4>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {activeService.tags.map((tag, tIdx) => {
                            const badgeStyle = getTechBadgeStyle(tag);
                            return (
                              <span
                                key={tIdx}
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-orbitron font-bold tracking-wider border uppercase ${badgeStyle.bg} ${badgeStyle.border} ${badgeStyle.text}`}
                              >
                                <span className={`w-1 h-1 rounded-full ${badgeStyle.dot}`} />
                                {tag}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      {/* MOBILE VISUAL PREVIEW */}
                      <div className="lg:hidden mb-4">
                        <div className="w-full rounded-2xl bg-gradient-to-br from-[#0a1a2e] via-[#071322] to-[#040c18] border border-white/[0.08] shadow-lg overflow-hidden flex flex-col p-2.5">
                          <div className="flex items-center justify-between px-2 py-1 border-b border-white/[0.06] mb-2">
                            <div className="flex items-center gap-2">
                              <span className="relative flex h-1.5 w-1.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                              </span>
                              <span className="text-[10px] font-orbitron font-bold tracking-[0.12em] text-white/70 uppercase">
                                Preview
                              </span>
                            </div>
                            <span className="text-[10px] font-mono text-white/30 truncate max-w-[140px] text-right">
                              {activeService.title}
                            </span>
                          </div>
                          <div className="relative w-full h-[190px] sm:h-[220px] rounded-xl overflow-hidden bg-slate-950/80 border border-white/[0.05] flex items-center justify-center">
                            <video
                              key={`mobile-modal-visual-${activeService.id}`}
                              src={activeService.gif}
                              autoPlay
                              muted
                              loop
                              playsInline
                              className="w-full h-full object-cover object-center select-none"
                            />
                          </div>
                        </div>
                      </div>

                      {/* WHAT WE BUILD Section */}
                      <div className="mb-4">
                        <div className="flex items-center gap-1.5 mb-2.5">
                          <CheckCircle2 size={14} className="text-emerald-500" />
                          <h4 className="font-orbitron font-bold text-[10px] tracking-[0.14em] text-navy/70 dark:text-slate-400 uppercase">
                            What We Build &amp; Deploy
                          </h4>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {activeService.modalDetails.whatWeBuild.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-2.5 py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-50/50 to-transparent dark:from-emerald-500/[0.04] dark:to-transparent border border-emerald-200/40 dark:border-emerald-500/[0.08] text-[12.5px] text-slate-700 dark:text-slate-200 leading-snug"
                            >
                              <div className="shrink-0 w-4.5 h-4.5 rounded-md bg-emerald-500/10 dark:bg-emerald-500/15 flex items-center justify-center mt-0.5">
                                <Check size={11} className="text-emerald-600 dark:text-emerald-400" />
                              </div>
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* KEY CAPABILITIES Section */}
                      <div className="mb-1">
                        <div className="flex items-center gap-1.5 mb-2">
                          <Sparkles size={13} className="text-brand" />
                          <h4 className="font-orbitron font-bold text-[10px] tracking-[0.14em] text-navy/70 dark:text-slate-400 uppercase">
                            Key Capabilities
                          </h4>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {activeService.modalDetails.keyCapabilities.map((cap, cIdx) => (
                            <span
                              key={cIdx}
                              className="px-2.5 py-1 rounded-lg bg-slate-100/80 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 text-[10px] font-mono font-semibold uppercase border border-slate-200/60 dark:border-white/[0.06] tracking-wide"
                            >
                              {cap}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* DESKTOP RIGHT COLUMN: Live Animated Visual Screen */}
                    <div className="hidden lg:flex lg:col-span-5 flex-col items-center justify-start w-full pt-1">
                      <div className="w-full rounded-2xl bg-gradient-to-br from-[#0a1a2e] via-[#071322] to-[#040c18] border border-white/[0.08] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.4)] overflow-hidden flex flex-col p-3 relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-brand/[0.03] to-transparent pointer-events-none" />
                        <div className="relative flex items-center justify-between px-2 py-1.5 border-b border-white/[0.06] mb-2">
                          <div className="flex items-center gap-2">
                            <span className="relative flex h-1.5 w-1.5">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                            </span>
                            <span className="text-[10px] font-orbitron font-bold tracking-[0.12em] text-white/70 uppercase">
                              Preview
                            </span>
                          </div>
                          <span className="text-[10px] font-mono text-white/30 tracking-wide">
                            SHM Lab
                          </span>
                        </div>

                        <div className="relative w-full h-[260px] lg:h-[280px] rounded-xl overflow-hidden bg-slate-950/80 border border-white/[0.05] flex items-center justify-center">
                          <video
                            key={`desktop-modal-visual-${activeService.id}`}
                            src={activeService.gif}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover object-center select-none"
                          />
                        </div>
                      </div>
                    </div>

                  </div>
                </main>

                {/* 3. FIXED CTA FOOTER */}
                <footer className="modal-footer flex-none shrink-0 px-4 sm:px-7 md:px-8 py-3.5 sm:py-4 bg-slate-50/80 dark:bg-ink-800/80 backdrop-blur-sm border-t border-slate-200/50 dark:border-white/[0.05] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 z-20">
                  <div className="flex flex-col">
                    <h4 className="text-sm sm:text-[15px] font-bold font-montserrat text-navy dark:text-white">
                      Ready to discuss your project?
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-500">
                      Let's explore the right technology approach together.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedServiceId(null);
                      navigate('/contact');
                    }}
                    className="group cursor-pointer px-6 py-2.5 sm:py-2.5 rounded-xl text-xs sm:text-[12px] font-bold font-orbitron uppercase tracking-wider text-white bg-gradient-to-r from-brand to-brand-deep hover:from-[#00b4f0] hover:to-[#0294d8] shadow-[0_2px_12px_rgba(0,168,232,0.25)] hover:shadow-brand-glow transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 shrink-0 w-full sm:w-auto"
                  >
                    <span>Get Free Consultation</span>
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </footer>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>,
        document.body
      )}

    </section>
  );
}

export default Services;
