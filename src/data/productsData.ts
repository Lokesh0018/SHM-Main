import digitalTransformationVid from '../assets/services/digital_transformation.webm';
import enterpriseSoftwareVid from '../assets/services/enterprise_software.webm';
export interface ProductData {
  id: string;
  slug: string;
  number: string;
  name: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  iconName: 'cctv' | 'hrms' | 'school' | 'hospital';
  badge: string;
  heroSubbadge?: string;
  idealFor?: string;
  cardTheme?: 'dark' | 'light';
  themeColor: string;
  heroImage: string;
  /** Intrinsic size of heroImage (reserves layout space before it loads) */
  heroImageWidth?: number;
  heroImageHeight?: number;
  visualGif?: string;
  keyCapabilities: {
    title: string;
    description: string;
  }[];
  howItWorks: {
    step: string;
    title: string;
    description: string;
  }[];
  targetAudience: string[];
  techHighlights: string[];
}

export const productsData: ProductData[] = [
  {
    id: 'ai-cctv-attendance',
    slug: 'ai-cctv-attendance',
    number: '01',
    name: 'AI Smart CCTV Attendance System',
    tagline: 'Attendance That Marks Itself — From the Cameras You Already Have',
    shortDescription: 'Attendance system that runs on CCTV cameras instead of fingerprint scanners or register books.',
    fullDescription: 'An attendance system that uses existing IP/CCTV cameras to recognise employees, record attendance automatically, and provide timestamped proof.',
    iconName: 'cctv',
    badge: 'AI VISION',
    heroSubbadge: 'On-Premises Computer Vision',
    idealFor: 'Offices, Workplaces, Factories & Commercial Facilities',
    cardTheme: 'dark',
    themeColor: '#00A8E8',
    heroImage: '/images/products/ai-cctv-attendance.webp',
    heroImageWidth: 941,
    heroImageHeight: 1672,
    keyCapabilities: [
      {
        title: 'Touch-Free Face Recognition',
        description: 'Staff simply walk in naturally. The entrance camera recognises the face and identifies them in a fraction of a second.'
      },
      {
        title: 'Automatic Entry & Exit Tracking',
        description: 'Standard IP/CCTV cameras watch the entrance and exit, recording who arrived and at what time.'
      },
      {
        title: 'Working-Hours Calculation',
        description: 'Calculates arrival, departure, and full-day working hours classified according to your custom office timing rules.'
      },
      {
        title: 'Live Dashboard & Photo Proof',
        description: 'Real-time telemetry showing who is in right now, who is late, and who has not arrived, with a proof photo attached to every record.'
      },
      {
        title: 'Existing IP/CCTV Camera Compatibility',
        description: 'Runs on the standard IP/CCTV cameras you already have on your network with nothing special mounted on the wall.'
      },
      {
        title: 'Attendance Reports',
        description: 'Pick any date range and download a spreadsheet, formatted and ready for payroll.'
      },
      {
        title: 'Custom Timing Rules',
        description: 'Set your own rules for what counts as on time, late, and absent, along with full-day required working hours.'
      },
      {
        title: 'Email Notifications & Telegram Alerts',
        description: 'Immediate confirmation emails to employees when marked present, with security alerts and end-of-shift summaries pushed via Telegram.'
      }
    ],
    howItWorks: [
      {
        step: '01',
        title: 'Register Once',
        description: 'An admin adds each employee and captures a few photos of their face from the dashboard in about a minute.'
      },
      {
        step: '02',
        title: 'Cameras Watch Entrance & Exit',
        description: 'Standard IP/CCTV cameras, connected over your existing network, monitor movement with nothing worn by staff.'
      },
      {
        step: '03',
        title: 'AI Recognises Faces in Real Time',
        description: 'When someone walks past, the AI compares the face against registered employees and identifies them in a fraction of a second.'
      },
      {
        step: '04',
        title: 'Attendance Recorded Automatically',
        description: 'Arrival is stamped with exact time, tagged on-time, late or absent according to office rules, and a photo is saved as proof.'
      },
      {
        step: '05',
        title: 'Everyone Sees It Immediately',
        description: 'Live dashboard updates, employee receives email confirmation, and records are instantly ready for payroll.'
      }
    ],
    targetAudience: [
      'Corporate & Commercial Offices',
      'Manufacturing & Industrial Facilities',
      'Commercial Campuses & Workplaces',
      'Educational & Training Institutions',
      'Multi-Branch Enterprise Environments'
    ],
    techHighlights: [
      '100% On-Premises Local Processing',
      'NVIDIA GPU Hardware Acceleration',
      'Compatible with Standard IP / RTSP Cameras',
      'Self-Deleting Photo Retention Policies',
      'Zero Cloud Accounts & Zero Monthly Fees',
      'Single Installer Package Setup'
    ]
  },
  {
    id: 'hrms',
    slug: 'hrms',
    number: '02',
    name: 'SHM HRMS',
    tagline: 'Manage People. Simplify Work. Build a Stronger Tomorrow.',
    shortDescription: 'Workforce management for attendance, employee operations and HR workflows.',
    fullDescription: 'A modern HRMS platform built around employee operations, attendance, workforce workflows and organizational management.',
    iconName: 'hrms',
    badge: 'WORKFORCE OS',
    heroSubbadge: 'People & Productivity',
    idealFor: 'Growing Organizations & Enterprises',
    cardTheme: 'light',
    themeColor: '#3fa9dd',
    heroImage: '/images/products/hrms-poster.webp',
    heroImageWidth: 682,
    heroImageHeight: 1024,
    keyCapabilities: [
      {
        title: 'Employee Management',
        description: 'Centralized employee profiles, documentation vault, designations, and organizational lifecycle management.'
      },
      {
        title: 'Face Recognition Attendance',
        description: 'Instant punch-in and punch-out verification with high-accuracy touch-free face recognition.'
      },
      {
        title: 'Geo-Fenced Attendance',
        description: 'Location-verified attendance tracking confirming presence within authorized office premises.'
      },
      {
        title: 'Leave & Shift Management',
        description: 'Automated leave request approvals, balance tracking, and multi-shift roster scheduling.'
      },
      {
        title: 'Payroll & Payslips',
        description: 'Automated salary calculation, deductions, allowances, and secure digital payslip generation.'
      },
      {
        title: 'Tasks & Workflows',
        description: 'Task assignments, activity pipelines, employee requests, and departmental approval workflows.'
      },
      {
        title: 'Performance & Appraisals',
        description: 'Objective tracking, structured appraisal cycles, feedback management, and employee progress reviews.'
      },
      {
        title: 'Recruitment & Onboarding',
        description: 'Job posting coordination, candidate pipeline management, and paperless new-hire onboarding.'
      }
    ],
    howItWorks: [
      {
        step: '01',
        title: 'Employee Onboarding & Access',
        description: 'Employees access self-service dashboards and profile records on secure web or mobile environments.'
      },
      {
        step: '02',
        title: 'Attendance & Face Verification',
        description: 'Quick punch-in and punch-out authenticated via touch-free AI face recognition.'
      },
      {
        step: '03',
        title: 'Location & Geo-Fence Verification',
        description: 'Geo-fenced coordinates confirm physical presence within designated office and campus boundaries.'
      },
      {
        step: '04',
        title: 'HR Workflows & Approvals',
        description: 'Leave applications, shift changes, and administrative requests route through structured approval flows.'
      },
      {
        step: '05',
        title: 'Payroll, Payslips & Performance',
        description: 'Verified logs compile automatically into monthly payroll, digital payslips, and appraisal reports.'
      }
    ],
    targetAudience: [
      'Enterprises & Corporate Offices',
      'IT & Software Development Firms',
      'Manufacturing & Production Plants',
      'Healthcare Institutions & Clinics',
      'Multi-Branch & Distributed Teams'
    ],
    techHighlights: [
      'Role-Based Access (Admin / HR / Staff / Intern)',
      'Geo-Fencing Boundary Verification',
      'Encrypted Biometric & Credential Storage',
      'Automated Payslip & Salary Computation',
      'Secure Multi-Tenant Cloud Architecture',
      'Audit Logs & Activity Timestamps'
    ]
  },
  {
    id: 'school-management',
    slug: 'school-management',
    number: '03',
    name: 'School Management System',
    tagline: 'Connected Digital Academic & Institutional Administration',
    shortDescription: 'A digital platform for managing school operations and connected workflows.',
    fullDescription: 'A unified cloud platform built for modern educational institutions, coordinating admissions, student information, automated grading, fee collection, timetables, and parent communication portals.',
    iconName: 'school',
    badge: 'EDUTECH SUITE',
    heroSubbadge: 'Education Management',
    idealFor: 'Schools, Colleges & Educational Institutions',
    cardTheme: 'dark',
    themeColor: '#8b5cf6',
    heroImage: '/images/stock/product-edutech.webp',
    heroImageWidth: 1600,
    heroImageHeight: 900,
    visualGif: digitalTransformationVid, // WebM (was a 1.25 MB GIF)
    keyCapabilities: [
      {
        title: 'Student Information & Admissions Vault',
        description: 'Digital inquiry management, online registration, cumulative student academic records, and document verification.'
      },
      {
        title: 'Dynamic Timetable & Classroom Allocation',
        description: 'Automated scheduling algorithms preventing teacher conflicts and optimizing classroom capacity distribution.'
      },
      {
        title: 'Automated Fee Billing & Payment Gateway',
        description: 'Online tuition payment links, instant digital receipts, installment scheduling, and automated overdue reminders.'
      },
      {
        title: 'Examinations, Grading & Report Cards',
        description: 'Customizable grading rubrics, automated CGPA/marks tabulation, and digital report card generation with instant portal access.'
      }
    ],
    howItWorks: [
      {
        step: '01',
        title: 'Academic Structure Configuration',
        description: 'Setup academic calendar, grades, sections, course curricula, grading schemes, and fee fee structures.'
      },
      {
        step: '02',
        title: 'Stakeholder Portal Onboarding',
        description: 'Role-customized logins for administrators, teachers, students, and parents with push notification alerts.'
      },
      {
        step: '03',
        title: 'Daily Operations Automation',
        description: 'Teachers record class attendance and test marks; systems automate parent SMS/email updates in real time.'
      },
      {
        step: '04',
        title: 'Term Analysis & Certification',
        description: 'Generate institutional performance reports, regulatory compliance sheets, and graduation certifications.'
      }
    ],
    targetAudience: [
      'K-12 Private & Public Schools',
      'Colleges & Higher Education Institutes',
      'Multi-Campus Educational Trusts',
      'Vocational Training Centers',
      'International & IB Academies'
    ],
    techHighlights: [
      'Parent Mobile App (iOS & Android)',
      'Integrated SMS & WhatsApp Gateways',
      'Automated Report Card PDF Generator',
      'Secure Multi-Currency Payment APIs',
      'Library & RFID Asset Tracking',
      'Cloud Backup & Zero-Downtime Architecture'
    ]
  },
  {
    id: 'hospital-management',
    slug: 'hospital-management',
    number: '04',
    name: 'Hospital Management System',
    tagline: 'Unified Healthcare Clinical & Operational Information Platform',
    shortDescription: 'A digital platform for managing hospital operations and connected workflows.',
    fullDescription: 'An enterprise healthcare management ecosystem streamlining inpatient/outpatient admissions, electronic health records (EHR), doctor appointment scheduling, pharmacy inventory, and medical insurance billing.',
    iconName: 'hospital',
    badge: 'HEALTHCARE OS',
    heroSubbadge: 'Clinical Operations',
    idealFor: 'Hospitals, Clinics & Diagnostic Centers',
    cardTheme: 'light',
    themeColor: '#10B981',
    heroImage: '/images/stock/product-healthcare.webp',
    heroImageWidth: 1600,
    heroImageHeight: 1089,
    visualGif: enterpriseSoftwareVid, // WebM (was a 16.5 MB GIF)
    keyCapabilities: [
      {
        title: 'OPD & IPD Patient Flow Management',
        description: 'Rapid patient registration, doctor token queueing, bed/ward allocation, and transfer tracking.'
      },
      {
        title: 'Electronic Medical Records (EMR / EHR)',
        description: 'Encrypted clinical notes, prescription history, diagnostic lab results, and imaging scans accessible across departments.'
      },
      {
        title: 'Laboratory & Radiology Telemetry',
        description: 'Sample barcode tracking, automated lab test reports, equipment integration, and doctor sign-off workflows.'
      },
      {
        title: 'Pharmacy & Medical Inventory Control',
        description: 'Stock batch tracking, expiry date alerts, automated purchase orders, and direct point-of-sale dispensary integration.'
      }
    ],
    howItWorks: [
      {
        step: '01',
        title: 'Patient Intake & Triage',
        description: 'Instant UHID creation, appointment booking, vital sign logging, and doctor triage assignment.'
      },
      {
        step: '02',
        title: 'Clinical Consultation & Orders',
        description: 'Doctors input digital prescriptions, request lab investigations, and place surgical or admission orders.'
      },
      {
        step: '03',
        title: 'Diagnostics & Ward Coordination',
        description: 'Labs process samples and upload findings directly into the patient profile; nursing stations log shift care notes.'
      },
      {
        step: '04',
        title: 'Discharge & Insurance Settlement',
        description: 'Itemized billing consolidation, TPA insurance claim generation, and structured discharge summary issuance.'
      }
    ],
    targetAudience: [
      'Multi-Specialty & General Hospitals',
      'Diagnostic Centers & Pathology Labs',
      'Specialist Clinics & Polyclinics',
      'Healthcare Trusts & Hospital Chains',
      'Daycare Surgery Centers'
    ],
    techHighlights: [
      'HIPAA / HL7 FHIR Standard Compliance',
      'Encrypted Digital Health Records',
      'DICOM Medical Imaging Viewers',
      'Doctor Mobile Consultation App',
      'TPA & Medical Insurance Integration',
      'Real-Time Bed Occupancy Dashboard'
    ]
  }
];

