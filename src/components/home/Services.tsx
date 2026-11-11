import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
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
import turnkeyImg from '../../assets/collaboration/turnkey.jpg';
import intrusionImg from '../../assets/collaboration/intrusion.jpg';
import accessControlImg from '../../assets/collaboration/access-control.jpg';
import switchesStorageImg from '../../assets/collaboration/switches-storage.jpg';
import logisticsImg from '../../assets/collaboration/logistics.jpg';
import electricalImg from '../../assets/collaboration/electrical.jpg';
import fireFightingImg from '../../assets/collaboration/fire-fighting.jpg';
import wirelessImg from '../../assets/collaboration/wireless.jpg';
import hardwareToolsImg from '../../assets/collaboration/hardware-tools.jpg';
import cctvImg from '../../assets/collaboration/cctv.jpg';
import networkInfraImg from '../../assets/collaboration/network-infra.jpg';
import networkingImg from '../../assets/collaboration/networking.jpg';

/**
 * Centralized Service Visual Mapping
 * Dedicated animated GIF visuals for all 24 SHM Technologies engineering & digital services.
 */
const serviceVisuals: Record<string, string> = {
  // Services 01–12: Software, Web, Mobile, AI & Digital
  enterprise_software: '/images/services/enterprise_software.gif',
  custom_web: '/images/services/custom_web.gif',
  mobile_apps: '/images/services/mobile_apps.gif',
  ai_solutions: '/images/services/ai_solutions.gif',
  cyber_security: '/images/services/cyber_security.gif',
  cloud_devops: '/images/services/cloud_devops.gif',
  business_automation: '/images/services/business_automation.gif',
  digital_transformation: '/images/services/digital_transformation.gif',
  it_consulting: '/images/services/it_consulting.gif',
  ecommerce_solutions: '/images/services/ecommerce_solutions.gif',
  ui_ux_design: '/images/services/ui_ux_design.gif',
  technical_seo: '/images/services/technical_seo.gif',

  // Services 13–14: Surveillance & Telephony
  cctv_surveillance: '/images/services/cctv_surveillance.gif',
  networking: '/images/services/networking.gif',

  // Services 15–24: Infrastructure, Hardware & Systems
  turnkey_projects: '/images/services/turnkey_projects.gif',
  intrusion_detection: '/images/services/intrusion_detection.gif',
  access_control: '/images/services/access_control.gif',
  switches_storage: '/images/services/switches_storage.gif',
  logistics: '/images/services/logistics.gif',
  electrical_electronics: '/images/services/electrical.gif',
  fire_fighting: '/images/services/fire_fighting.gif',
  wireless_technology: '/images/services/wireless.gif',
  hardware_tools: '/images/services/hardware_tools.gif',
  network_infrastructure: '/images/services/network_infrastructure.gif',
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
 * 6 Logical Service Domain Categories (4 Services Each = 24 Total Services)
 */
const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "software-web",
    number: "01",
    name: "Software & Web Engineering",
    shortDesc: "Custom web applications, enterprise platforms, mobile apps, and digital storefronts.",
    icon: <Code2 size={18} className="text-[#00A8E8]" />,
    serviceIds: ["enterprise_software", "custom_web", "mobile_apps", "ecommerce_solutions"]
  },
  {
    id: "ai-automation",
    number: "02",
    name: "AI, Automation & Advisory",
    shortDesc: "Neural intelligence, automated workflow pipelines, modernization, and IT consulting.",
    icon: <BrainCircuit size={18} className="text-[#00A8E8]" />,
    serviceIds: ["ai_solutions", "business_automation", "digital_transformation", "it_consulting"]
  },
  {
    id: "security-surveillance",
    number: "03",
    name: "Security, Access & Surveillance",
    shortDesc: "Full-spectrum cyber defense, AI optical surveillance, and perimeter access controls.",
    icon: <ShieldAlert size={18} className="text-[#00A8E8]" />,
    serviceIds: ["cyber_security", "cctv_surveillance", "intrusion_detection", "access_control"]
  },
  {
    id: "cloud-networks",
    number: "04",
    name: "Cloud, Networks & Data Infrastructure",
    shortDesc: "Multi-cloud architecture, structured fiber backbones, switching fabrics, and VoIP.",
    icon: <CloudFog size={18} className="text-[#00A8E8]" />,
    serviceIds: ["cloud_devops", "networking", "switches_storage", "network_infrastructure"]
  },
  {
    id: "wireless-safety",
    number: "05",
    name: "Wireless, Power & Safety Systems",
    shortDesc: "Campus Wi-Fi 6/7 mesh, critical power redundancy, fire safety, and diagnostic tooling.",
    icon: <Wifi size={18} className="text-[#00A8E8]" />,
    serviceIds: ["wireless_technology", "electrical_electronics", "fire_fighting", "hardware_tools"]
  },
  {
    id: "design-turnkey",
    number: "06",
    name: "Design, Growth & Turnkey Solutions",
    shortDesc: "Human-centric UI/UX, SEO performance telemetry, supply chain tech, and turnkey delivery.",
    icon: <Sparkles size={18} className="text-[#00A8E8]" />,
    serviceIds: ["ui_ux_design", "technical_seo", "logistics", "turnkey_projects"]
  }
];

// All 24 Services Master Catalogue (Normalized Map)
const SERVICES_MAP: Record<string, ServiceItemData> = {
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
    desc: "Custom large language models (LLMs), automated chatbot integrations, intelligence analytics, and neural data processing engines to replace manual processes.",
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
      description: "Enterprise-grade IP video surveillance architectures integrating high-resolution digital cameras, centralized NVR storage arrays, and real-time AI object detection.",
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
    title: "Access Control & Biometrics",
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
    bg: 'bg-[#00A8E8]/10 dark:bg-[#00A8E8]/15',
    border: 'border-[#00A8E8]/25 dark:border-[#00A8E8]/30',
    text: 'text-[#0B2545] dark:text-[#38bdf8]',
    dot: 'bg-[#00A8E8]'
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
      className="group w-full text-left p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-white dark:bg-[#07111e] border border-slate-200/80 dark:border-white/10 hover:border-[#00A8E8]/60 dark:hover:border-[#00A8E8]/60 shadow-xs hover:shadow-lg hover:shadow-[#00A8E8]/10 transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8]"
      aria-label={`View details for ${service.title}`}
    >
      <div className="flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
        {/* Number Badge */}
        <div className="shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-100 dark:bg-slate-800/90 group-hover:bg-[#00A8E8]/15 border border-slate-200/90 dark:border-slate-700/80 group-hover:border-[#00A8E8]/40 transition-colors flex items-center justify-center">
          <span className="font-orbitron text-[11px] sm:text-xs font-black text-[#0B2545] dark:text-white group-hover:text-[#00A8E8] transition-colors">
            {service.originalNumber}
          </span>
        </div>

        {/* Icon & Title / Short Subtitle */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-[#00A8E8] shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
              {service.icon}
            </span>
            <h4 className="font-montserrat font-bold text-sm sm:text-base text-[#0B2545] dark:text-white group-hover:text-[#00A8E8] dark:group-hover:text-[#38bdf8] transition-colors truncate">
              {service.title}
            </h4>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-normal truncate hidden sm:block">
            {service.desc}
          </p>
        </div>
      </div>

      {/* Action Indicator Pill */}
      <div className="shrink-0 flex items-center gap-1 text-[11px] font-orbitron font-bold text-slate-400 dark:text-slate-500 group-hover:text-[#00A8E8] transition-colors pl-2">
        <span className="hidden md:inline uppercase tracking-wider text-[10px]">Details</span>
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-[#00A8E8] text-slate-600 dark:text-slate-300 group-hover:text-white transition-all flex items-center justify-center shadow-xs group-hover:scale-105">
          <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5" />
        </div>
      </div>
    </button>
  );
}

export function Services() {
  const navigate = useNavigate();
  const [activeCategoryId, setActiveCategoryId] = useState<string>(SERVICE_CATEGORIES[0].id);
  const [mobileExpandedCatId, setMobileExpandedCatId] = useState<string | null>(SERVICE_CATEGORIES[0].id);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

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
      className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 bg-[#f8fafc] dark:bg-[#060e1a] overflow-hidden border-t border-slate-200/80 dark:border-white/10 transition-colors duration-300"
    >
      {/* Background Lighting Layers with Atmospheric Depth */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#e3edf7]/80 dark:from-[#040f1e]/90 via-[#f0f5fa]/40 dark:via-[#060e1a]/50 to-transparent" />
        <div className="absolute -top-10 -left-32 sm:-left-48 w-[450px] sm:w-[750px] h-[450px] sm:h-[750px] rounded-full bg-[#00A8E8]/7 dark:bg-[#00A8E8]/10 blur-[130px] sm:blur-[160px]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[700px] h-[400px] sm:h-[700px] rounded-full bg-[#0284c7]/5 dark:bg-[#0284c7]/8 blur-[140px] sm:blur-[170px]" />
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[500px] sm:w-[1000px] h-[350px] rounded-full bg-[#0B2545]/4 dark:bg-[#00A8E8]/6 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06]"
          style={{
            backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
            backgroundSize: '36px 36px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">

        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl text-left"
          >
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#00A8E8]" />
              <span className="font-orbitron font-extrabold text-xs tracking-widest text-[#00A8E8] uppercase">
                Our Services
              </span>
              <span className="text-slate-300 dark:text-slate-700">/</span>
              <span className="font-mono text-xs text-slate-500 uppercase">24 Enterprise Solutions</span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0B2545] dark:text-white mb-3 leading-tight font-montserrat">
              Technology Solutions Built Around Your Business
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
              Explore our unified engineering, cloud, security, and digital ecosystem across 6 core domains. Select any category to view specialized services and technical capabilities.
            </p>
          </motion.div>
        </div>

        {/* ========================================================================= */}
        {/* 1. DESKTOP & TABLET SERVICE EXPLORER (Two-Column Interactive Experience)  */}
        {/* ========================================================================= */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start">

          {/* LEFT COLUMN: Compact Category Navigation (6 Domain Cards) */}
          <div className="lg:col-span-5 flex flex-col space-y-3">
            {SERVICE_CATEGORIES.map((cat) => {
              const isSelected = activeCategoryId === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategoryId(cat.id)}
                  aria-expanded={isSelected}
                  aria-controls={`service-category-panel-${cat.id}`}
                  className={`group relative text-left p-4 sm:p-5 rounded-2xl transition-all duration-300 cursor-pointer border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] ${
                    isSelected
                      ? 'bg-white dark:bg-[#07111e] border-[#00A8E8] shadow-lg shadow-[#00A8E8]/10 -translate-y-0.5'
                      : 'bg-white/70 dark:bg-[#07111e]/60 border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 hover:bg-white dark:hover:bg-[#07111e]'
                  }`}
                >
                  {/* Left Active Accent Bar */}
                  {isSelected && (
                    <motion.div
                      layoutId="activeCategoryIndicator"
                      className="absolute left-0 top-3 bottom-3 w-1.5 bg-[#00A8E8] rounded-r-full"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}

                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2.5">
                      <span className={`font-orbitron font-extrabold text-xs px-2 py-0.5 rounded-md border ${
                        isSelected
                          ? 'bg-[#00A8E8]/15 text-[#00A8E8] border-[#00A8E8]/30'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200/80 dark:border-slate-700'
                      }`}>
                        {cat.number}
                      </span>
                      <h3 className={`font-montserrat font-extrabold text-base transition-colors leading-snug ${
                        isSelected
                          ? 'text-[#00A8E8] dark:text-[#38bdf8]'
                          : 'text-[#0B2545] dark:text-white group-hover:text-[#00A8E8]'
                      }`}>
                        {cat.name}
                      </h3>
                    </div>

                    <span className={`shrink-0 font-orbitron text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      isSelected
                        ? 'bg-[#0B2545] text-white dark:bg-sky-950 dark:text-sky-300'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}>
                      {cat.serviceIds.length.toString().padStart(2, '0')} Services
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 font-normal leading-relaxed pl-8 line-clamp-2">
                    {cat.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* RIGHT COLUMN: Active Category Services Panel (Compact, Easy-to-Scan Rows) */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              id={`service-category-panel-${activeCategory.id}`}
              className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-white/90 via-white to-slate-50/90 dark:from-[#07111e] dark:via-[#060e1a] dark:to-[#050b14] border border-slate-200/90 dark:border-white/10 shadow-xl shadow-slate-200/50 dark:shadow-none min-h-[460px] flex flex-col justify-between"
            >
              <div>
                {/* Active Category Header Bar */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200/80 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#00A8E8]/10 border border-[#00A8E8]/30 flex items-center justify-center">
                      {activeCategory.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-orbitron text-xs font-bold text-[#00A8E8]">
                          Domain {activeCategory.number}
                        </span>
                        <span className="text-slate-300 dark:text-slate-700">•</span>
                        <span className="text-xs font-mono text-slate-500 uppercase">
                          {activeCategory.serviceIds.length} Available Services
                        </span>
                      </div>
                      <h3 className="font-montserrat font-extrabold text-xl text-[#0B2545] dark:text-white">
                        {activeCategory.name}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Instantaneously Transitioning Services Stack */}
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={activeCategory.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.14, ease: "easeOut" }}
                    className="space-y-3"
                  >
                    {activeCategory.serviceIds.map((sId) => {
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
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Quick Help Prompt */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                <span>Click any service to view architectural specifications and demonstration.</span>
                <span className="font-orbitron font-bold text-[11px] text-[#00A8E8]">
                  SHM Solutions
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* ========================================================================= */}
        {/* 2. MOBILE INTERACTIVE ACCORDION (100% Touch-Optimized, No Overflows)      */}
        {/* ========================================================================= */}
        <div className="lg:hidden flex flex-col space-y-3.5">
          {SERVICE_CATEGORIES.map((cat) => {
            const isExpanded = mobileExpandedCatId === cat.id;

            return (
              <div
                key={cat.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isExpanded
                    ? 'bg-white dark:bg-[#07111e] border-[#00A8E8]/70 shadow-md shadow-[#00A8E8]/10'
                    : 'bg-white/80 dark:bg-[#07111e]/70 border-slate-200/90 dark:border-white/10'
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
                  className="w-full text-left p-4 sm:p-4.5 flex items-center justify-between gap-3 min-h-[56px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8]"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <span className={`font-orbitron font-black text-xs px-2 py-0.5 rounded-md border shrink-0 ${
                      isExpanded
                        ? 'bg-[#00A8E8]/15 text-[#00A8E8] border-[#00A8E8]/30'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
                    }`}>
                      {cat.number}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className={`font-montserrat font-extrabold text-sm sm:text-base leading-snug truncate ${
                        isExpanded ? 'text-[#00A8E8] dark:text-[#38bdf8]' : 'text-[#0B2545] dark:text-white'
                      }`}>
                        {cat.name}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-400 uppercase">
                        {cat.serviceIds.length} Services
                      </span>
                    </div>
                  </div>

                  {/* Expand / Collapse Icon Pill */}
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                    isExpanded
                      ? 'bg-[#00A8E8] text-white border-[#00A8E8]'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}>
                    {isExpanded ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>

                {/* Accordion Content Panel (Single-Active-Only) */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`mobile-panel-${cat.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="p-3.5 sm:p-4 pt-1 sm:pt-1 space-y-2.5 border-t border-slate-100 dark:border-white/5">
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
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>

      {/* ========================================================================= */}
      {/* UNIFIED SERVICE DETAIL MODAL (CLEAN 3-TIER ARCHITECTURE VIA PORTAL)       */}
      {/* ========================================================================= */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {activeService !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              data-lenis-prevent="true"
              data-lenis-prevent-wheel="true"
              data-lenis-prevent-touch="true"
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
              className="modal-overlay fixed inset-0 z-[99999] flex items-center justify-center p-2.5 sm:p-5 md:p-6 bg-[#051223]/80 backdrop-blur-[8px] overflow-hidden"
              onClick={() => setSelectedServiceId(null)}
            >
              {/* Modal Shell Container - Content-driven natural height with viewport max bounds */}
              <motion.div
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
                className="modal-shell relative z-10 my-auto flex h-auto max-h-[92dvh] sm:max-h-[860px] w-full max-w-[1140px] min-h-0 flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 dark:border-white/12 bg-white dark:bg-[#07111e] text-left shadow-[0_25px_70px_-15px_rgba(0,0,0,0.6),0_0_45px_rgba(0,168,232,0.14)]"
              >
                {/* 1. FIXED MODAL HEADER */}
                <header className="modal-header flex-none shrink-0 flex items-center justify-between px-4 sm:px-7 md:px-8 py-3.5 sm:py-4 border-b border-slate-200/80 dark:border-white/10 bg-white/95 dark:bg-[#07111e]/95 backdrop-blur-md z-20">
                  <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap pr-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0B2545] text-white text-[10px] font-orbitron font-bold shadow-xs border border-white/15">
                      {activeService.originalNumber}
                    </span>
                    <span className="font-orbitron font-extrabold text-[11px] sm:text-xs tracking-widest text-[#00A8E8] uppercase">
                      {activeService.eyebrow}
                    </span>
                    <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">/</span>
                    <span className="text-[10px] font-mono text-slate-400 uppercase hidden sm:inline">
                      SHM Engineering Service
                    </span>
                  </div>

                  {/* Clean Accessible Close Button */}
                  <button
                    onClick={() => setSelectedServiceId(null)}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100/90 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-200 cursor-pointer flex items-center justify-center shadow-xs shrink-0"
                    aria-label="Close service detail dialog"
                  >
                    <X size={18} />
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
                      <h3 className="text-2xl sm:text-3xl lg:text-[30px] font-extrabold font-montserrat text-[#0B2545] dark:text-white leading-tight mb-1.5">
                        {activeService.title}
                      </h3>

                      <p className="text-xs sm:text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-3.5">
                        {activeService.modalDetails.description}
                      </p>

                      {/* Technology / Architecture Stack */}
                      <div className="mb-3.5">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <Layers size={13} className="text-[#00A8E8]" />
                          <h4 className="font-orbitron font-extrabold text-[10px] sm:text-[10.5px] tracking-wider text-[#0B2545] dark:text-slate-300 uppercase">
                            Technologies &amp; Architecture
                          </h4>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {activeService.tags.map((tag, tIdx) => {
                            const badgeStyle = getTechBadgeStyle(tag);
                            return (
                              <span
                                key={tIdx}
                                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] font-orbitron font-extrabold tracking-wider border uppercase transition-colors shadow-2xs ${badgeStyle.bg} ${badgeStyle.border} ${badgeStyle.text}`}
                              >
                                <span className={`w-1.5 h-1.5 rounded-full ${badgeStyle.dot}`} />
                                {tag}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      {/* MOBILE VISUAL PREVIEW */}
                      <div className="lg:hidden mb-4">
                        <div className="w-full rounded-[18px] bg-gradient-to-br from-[#071322] via-slate-950 to-[#040911] border border-white/15 dark:border-white/10 shadow-[0_0_20px_rgba(0,168,232,0.1)] overflow-hidden flex flex-col p-3">
                          <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-white/10 mb-2">
                            <div className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#00A8E8] animate-ping" />
                              <span className="text-[10px] sm:text-[11px] font-orbitron font-extrabold tracking-wider text-[#00A8E8] uppercase">
                                Live Visual
                              </span>
                            </div>
                            <span className="text-[11px] sm:text-xs font-montserrat font-medium text-slate-400 truncate max-w-[160px] text-right">
                              {activeService.title}
                            </span>
                          </div>
                          <div className="relative w-full h-[190px] sm:h-[220px] rounded-xl overflow-hidden bg-slate-950 border border-white/10 flex items-center justify-center">
                            <img
                              key={`mobile-modal-visual-${activeService.id}`}
                              src={activeService.gif}
                              alt={`${activeService.title} live demonstration`}
                              className="w-full h-full object-cover object-center select-none"
                              loading="eager"
                              decoding="async"
                            />
                          </div>
                        </div>
                      </div>

                      {/* WHAT WE BUILD Section */}
                      <div className="mb-3.5">
                        <div className="flex items-center gap-1.5 mb-2">
                          <CheckCircle2 size={14} className="text-[#00A8E8]" />
                          <h4 className="font-orbitron font-extrabold text-[10.5px] sm:text-[11px] tracking-wider text-[#0B2545] dark:text-slate-100 uppercase">
                            What We Build &amp; Deploy
                          </h4>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
                          {activeService.modalDetails.whatWeBuild.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-2 py-1.5 px-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 text-xs sm:text-[12px] text-slate-700 dark:text-slate-200 leading-snug"
                            >
                              <Check size={13} className="text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* KEY CAPABILITIES Section */}
                      <div className="mb-1">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <Sparkles size={13} className="text-[#00A8E8]" />
                          <h4 className="font-orbitron font-extrabold text-[10px] sm:text-[10.5px] tracking-wider text-[#0B2545] dark:text-slate-300 uppercase">
                            Key Capabilities &amp; Standards
                          </h4>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {activeService.modalDetails.keyCapabilities.map((cap, cIdx) => (
                            <span
                              key={cIdx}
                              className="px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 text-[9.5px] font-mono font-bold uppercase border border-slate-200/90 dark:border-slate-700"
                            >
                              {cap}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* DESKTOP RIGHT COLUMN: Live Animated Visual Screen */}
                    <div className="hidden lg:flex lg:col-span-5 flex-col items-center justify-center w-full px-2 py-1">
                      <div className="w-full max-w-[400px] rounded-[22px] bg-gradient-to-br from-[#071322] via-slate-950 to-[#040911] border border-slate-200/80 dark:border-white/15 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5),0_0_35px_rgba(0,168,232,0.12)] overflow-hidden flex flex-col p-3.5 relative">
                        <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-white/10 mb-2.5">
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00A8E8] animate-ping" />
                            <span className="text-[10px] sm:text-[11px] font-orbitron font-extrabold tracking-wider text-white uppercase">
                              Live Demonstration
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-[#38bdf8]">
                            SHM Engineering Lab
                          </span>
                        </div>

                        <div className="relative w-full h-[240px] lg:h-[270px] rounded-xl overflow-hidden bg-slate-950 border border-white/10 flex items-center justify-center">
                          <img
                            key={`desktop-modal-visual-${activeService.id}`}
                            src={activeService.gif}
                            alt={`${activeService.title} live demonstration`}
                            className="w-full h-full object-cover object-center select-none"
                            loading="eager"
                            decoding="async"
                          />
                        </div>
                      </div>
                    </div>

                  </div>
                </main>

                {/* 3. FIXED CTA FOOTER */}
                <footer className="modal-footer flex-none shrink-0 px-4 sm:px-7 md:px-8 py-3.5 sm:py-4.5 bg-slate-50/95 dark:bg-[#050e18]/95 border-t border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 z-20">
                  <div className="flex flex-col">
                    <h4 className="text-[13.5px] sm:text-[15px] font-extrabold font-montserrat text-[#0B2545] dark:text-white">
                      Ready to discuss your project?
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400">
                      Let's understand your requirement and explore the right technology approach.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedServiceId(null);
                      navigate('/contact');
                    }}
                    className="group cursor-pointer px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-[13px] font-extrabold font-orbitron uppercase tracking-wider text-white bg-gradient-to-r from-[#0B2545] via-[#092c57] to-[#00A8E8] hover:from-[#081d37] hover:to-[#00b4f0] border border-[#0B2545]/20 shadow-[0_2px_10px_rgba(11,37,69,0.18)] hover:shadow-[0_4px_16px_rgba(0,168,232,0.28)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 shrink-0 w-full sm:w-auto"
                  >
                    <span>Get Free Consultation</span>
                    <ChevronRight size={15} className="text-[#00A8E8] group-hover:text-white transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </footer>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

    </section>
  );
}

export default Services;
