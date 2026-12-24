import { additionalProducts } from './solutions';
import digitalTransformationVid from '../assets/services/digital_transformation.webm';
import enterpriseSoftwareVid from '../assets/services/enterprise_software.webm';
export type ProductGroupId = 'ai-vision' | 'business-software' | 'web' | 'mobile' | 'workforce' | 'vehicles' | 'analytics' | 'safety' | 'automation' | 'cyber';

export interface ProductData {
  id: string;
  slug: string;
  group: ProductGroupId;
  /** Display number; assigned automatically from the group order below */
  number: string;
  name: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  iconName:
    | 'cctv' | 'hrms' | 'school' | 'hospital'
    | 'web' | 'portfolio' | '3d' | 'mobile' | 'billing' | 'restaurant' | 'maintenance' | 'scanner'
    | 'detection';
  badge: string;
  heroSubbadge?: string;
  idealFor?: string;
  cardTheme?: 'dark' | 'light';
  /** Short status chip shown over the card image */
  cardTag?: string;
  themeColor: string;
  heroImage: string;
  /** Intrinsic size of heroImage (reserves layout space before it loads) */
  heroImageWidth?: number;
  heroImageHeight?: number;
  visualGif?: string;
  /** Responsible-use / limitation note shown on the detail page */
  note?: string;
  keyCapabilities: {
    title: string;
    description?: string;
  }[];
  howItWorks: {
    step: string;
    title: string;
    description: string;
  }[];
  targetAudience: string[];
  techHighlights: string[];
}

const allProducts: ProductData[] = [
  {
    id: 'ai-cctv-attendance',
    slug: 'ai-cctv-attendance',
    group: 'workforce',
    number: '',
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
    heroImageWidth: 756,
    heroImageHeight: 504,
    keyCapabilities: [
      { title: 'Review late arrivals and early departures against shift rules' },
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
    id: 'desk-tracker',
    slug: 'desk-tracker',
    group: 'workforce',
    number: '',
    name: 'Employee Desk Detection',
    tagline: 'Monitor desk occupancy and attendance patterns in suitable office environments.',
    shortDescription: 'Monitor desk occupancy and attendance patterns in suitable office environments.',
    fullDescription: 'Property management offices and control rooms rely on manual registers to know who is on duty. Attendance disputes and uncovered shifts are discovered late. Desk Tracker runs on compatible CCTV cameras and NVRs you already have, and is configured per camera: which zones, which thresholds, which hours and who gets alerted.',
    iconName: 'detection',
    badge: 'DESK TRACKER',
    heroSubbadge: 'AI Video Analytics',
    idealFor: 'Property management office, Security control room desks, Facility helpdesk counters',
    cardTheme: 'dark',
    themeColor: '#00A8E8',
    heroImage: '/images/products/ai/desk-tracker.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    note: 'Employee monitoring is subject to consent, notice, camera placement and data-retention rules under applicable law and company policy. SHM configures retention periods and access roles per deployment; the client remains responsible for lawful use.',
    keyCapabilities: [
      { title: 'Desk availability and occupancy duration reports' },
      { title: 'Shows who is at their desk and who is away' },
      { title: 'Records arrival time, breaks and total hours each day' },
      { title: 'Displays live desk occupancy status' },
      { title: 'Shows daily activity summaries' }
    ],
    howItWorks: [
      { step: '01', title: 'Camera Watches Assigned Desks', description: 'A configured desk camera observes assigned desk positions.' },
      { step: '02', title: 'Desk Status Logged', description: 'The dashboard marks each desk as occupied or away and logs transitions.' },
      { step: '03', title: 'Supervisor Reviews the Day', description: 'Supervisors review the daily summary of arrival, breaks and hours.' },
      { step: '04', title: 'Tune Over the First Weeks', description: 'Zones and thresholds are tuned against real events at your site so alerts stay useful.' }
    ],
    targetAudience: [
      'Property management office',
      'Security control room desks',
      'Facility helpdesk counters'
    ],
    techHighlights: [
      'Works With Compatible CCTV Cameras & NVRs',
      'Alerts With Image, Camera ID & Timestamp',
      'Configurable Zones, Thresholds & Schedules',
      'Centralised Multi-Camera Dashboard',
      'Searchable Event History & Daily Reports',
      'Role-Based Access & Defined Retention'
    ]
  },
  {
    id: 'loiter-alert',
    slug: 'loiter-alert',
    group: 'ai-vision',
    number: '',
    name: 'Loitering Detection',
    tagline: 'Detect when a person remains in a configured area longer than the set threshold.',
    shortDescription: 'Detect when a person remains in a configured area longer than the set threshold.',
    fullDescription: 'People lingering at gates, basement access points or staircases are easy to miss on a wall of live feeds. By the time a guard notices, the moment to intervene has often passed. Loiter Alert runs on compatible CCTV cameras and NVRs you already have, and is configured per camera: which zones, which thresholds, which hours and who gets alerted.',
    iconName: 'detection',
    badge: 'LOITER ALERT',
    heroSubbadge: 'AI Video Analytics',
    idealFor: 'Main entrance, Basement access, Staircases',
    cardTheme: 'light',
    themeColor: '#00A8E8',
    heroImage: '/images/products/ai/loiter-alert.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    note: 'Zones should cover only areas where monitoring is expected. Captured images are retained for the configured period and access is role-based.',
    keyCapabilities: [
      { title: 'Zone-specific dwell-time analysis' },
      { title: 'Configurable monitored zones' },
      { title: 'Configurable loitering duration' },
      { title: 'Alert with a captured image' },
      { title: 'Live elapsed-time indicator' },
      { title: 'Event history' }
    ],
    howItWorks: [
      { step: '01', title: 'Person Enters a Zone', description: 'A person enters a monitored zone and a timer starts.' },
      { step: '02', title: 'Threshold Passed, Alert Raised', description: 'If the timer passes the configured threshold, an alert with a captured image is raised.' },
      { step: '03', title: 'Operator Acknowledges', description: 'The operator reviews, acknowledges and records the outcome.' },
      { step: '04', title: 'Tune Over the First Weeks', description: 'Zones and thresholds are tuned against real events at your site so alerts stay useful.' }
    ],
    targetAudience: [
      'Main entrance',
      'Basement access',
      'Staircases',
      'Designated sensitive areas'
    ],
    techHighlights: [
      'Works With Compatible CCTV Cameras & NVRs',
      'Alerts With Image, Camera ID & Timestamp',
      'Configurable Zones, Thresholds & Schedules',
      'Centralised Multi-Camera Dashboard',
      'Searchable Event History & Daily Reports',
      'Role-Based Access & Defined Retention'
    ]
  },
  {
    id: 'restricted-area',
    slug: 'restricted-area',
    group: 'ai-vision',
    number: '',
    name: 'Restricted Area Detection',
    tagline: 'Alert when a person enters a designated no-entry zone.',
    shortDescription: 'Alert when a person enters a designated no-entry zone.',
    fullDescription: 'Electrical rooms, generator areas, rooftops and maintenance zones are hazardous and often unmanned. Physical locks fail quietly; nobody knows until something goes wrong. Restricted Area runs on compatible CCTV cameras and NVRs you already have, and is configured per camera: which zones, which thresholds, which hours and who gets alerted.',
    iconName: 'detection',
    badge: 'RESTRICTED AREA',
    heroSubbadge: 'AI Video Analytics',
    idealFor: 'Electrical rooms, Generator rooms, Rooftops',
    cardTheme: 'dark',
    themeColor: '#00A8E8',
    heroImage: '/images/products/ai/restricted-area.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    note: 'Schedules let authorised maintenance windows pass without alerts. Events are logged for audit and retained per policy.',
    keyCapabilities: [
      { title: 'Sensitive areas, server rooms and hazard zones' },
      { title: 'Configurable restricted zones' },
      { title: 'Event image' },
      { title: 'Immediate event notification' },
      { title: 'Optional monitoring schedules for selected hours' },
      { title: 'Historical incident records' }
    ],
    howItWorks: [
      { step: '01', title: 'Draw the No-Entry Zone', description: 'A restricted polygon is drawn on the camera view with an optional active schedule.' },
      { step: '02', title: 'Entry Triggers an Alert', description: 'A person entering the polygon triggers an immediate alert with an event image.' },
      { step: '03', title: 'Security Verifies & Responds', description: 'Security verifies on the live view and dispatches or resolves.' },
      { step: '04', title: 'Tune Over the First Weeks', description: 'Zones and thresholds are tuned against real events at your site so alerts stay useful.' }
    ],
    targetAudience: [
      'Electrical rooms',
      'Generator rooms',
      'Rooftops',
      'Maintenance zones',
      'Construction areas'
    ],
    techHighlights: [
      'Works With Compatible CCTV Cameras & NVRs',
      'Alerts With Image, Camera ID & Timestamp',
      'Configurable Zones, Thresholds & Schedules',
      'Centralised Multi-Camera Dashboard',
      'Searchable Event History & Daily Reports',
      'Role-Based Access & Defined Retention'
    ]
  },
  {
    id: 'line-guard',
    slug: 'line-guard',
    group: 'ai-vision',
    number: '',
    name: 'Line Crossing Detection',
    tagline: 'Monitor people crossing a configured virtual line.',
    shortDescription: 'Monitor people crossing a configured virtual line.',
    fullDescription: 'Gate registers rarely match reality. Managers lack a dependable picture of pedestrian flow through entrances and exits across the day. Line Guard runs on compatible CCTV cameras and NVRs you already have, and is configured per camera: which zones, which thresholds, which hours and who gets alerted.',
    iconName: 'detection',
    badge: 'LINE GUARD',
    heroSubbadge: 'AI Video Analytics',
    idealFor: 'Main entrance gates, Pedestrian access points, Designated entry and exit areas',
    cardTheme: 'light',
    themeColor: '#00A8E8',
    heroImage: '/images/products/ai/line-guard.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    note: 'Counting does not require identifying individuals. Event images are optional and configurable.',
    keyCapabilities: [
      { title: 'Directional entry and exit totals' },
      { title: 'Counts people entering and exiting' },
      { title: 'Configurable crossing lines' },
      { title: 'Optional alerts for each crossing' },
      { title: 'Directional count visualisation' },
      { title: 'Historical event summaries' }
    ],
    howItWorks: [
      { step: '01', title: 'Draw a Virtual Line', description: 'A virtual line with a direction is drawn across the entrance.' },
      { step: '02', title: 'Crossings Counted by Direction', description: 'Each crossing increments the inbound or outbound counter; alerts are optional.' },
      { step: '03', title: 'Daily Flow Summaries', description: 'Daily summaries show flow by hour and by camera.' },
      { step: '04', title: 'Tune Over the First Weeks', description: 'Zones and thresholds are tuned against real events at your site so alerts stay useful.' }
    ],
    targetAudience: [
      'Main entrance gates',
      'Pedestrian access points',
      'Designated entry and exit areas'
    ],
    techHighlights: [
      'Works With Compatible CCTV Cameras & NVRs',
      'Alerts With Image, Camera ID & Timestamp',
      'Configurable Zones, Thresholds & Schedules',
      'Centralised Multi-Camera Dashboard',
      'Searchable Event History & Daily Reports',
      'Role-Based Access & Defined Retention'
    ]
  },
  {
    id: 'fall-alert',
    slug: 'fall-alert',
    group: 'safety',
    number: '',
    name: 'Fall Detection',
    tagline: 'Detect a person falling or lying on the floor and raise an alert for review.',
    shortDescription: 'Detect a person falling or lying on the floor and raise an alert for review.',
    fullDescription: 'A resident or worker who falls in a corridor or stairwell may wait a long time before anyone passes by. Minutes matter. Fall Alert runs on compatible CCTV cameras and NVRs you already have, and is configured per camera: which zones, which thresholds, which hours and who gets alerted.',
    iconName: 'detection',
    badge: 'FALL ALERT',
    heroSubbadge: 'AI Video Analytics',
    idealFor: 'Common corridors, Accessible public areas, Selected clubhouse spaces',
    cardTheme: 'dark',
    themeColor: '#00A8E8',
    heroImage: '/images/products/ai/fall-alert.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    note: 'The system flags a possible fall for human review. It does not diagnose medical conditions and will not detect every fall. Demonstrations are non-graphic.',
    keyCapabilities: [
      { title: 'Slip and fall alerts for emergency escalation' },
      { title: 'Event notification' },
      { title: 'Before-and-after event images, when available' },
      { title: 'Incident timestamp' },
      { title: 'Response-time display' },
      { title: 'Event history' }
    ],
    howItWorks: [
      { step: '01', title: 'Fall Posture Detected', description: 'Posture classified as a fall or a person lying down raises an alert for review.' },
      { step: '02', title: 'Operator Checks the Frames', description: 'The operator checks the before/after frames and dispatches assistance.' },
      { step: '03', title: 'Response Time Recorded', description: 'Response time is recorded from alert to resolution.' },
      { step: '04', title: 'Tune Over the First Weeks', description: 'Zones and thresholds are tuned against real events at your site so alerts stay useful.' }
    ],
    targetAudience: [
      'Common corridors',
      'Accessible public areas',
      'Selected clubhouse spaces'
    ],
    techHighlights: [
      'Works With Compatible CCTV Cameras & NVRs',
      'Alerts With Image, Camera ID & Timestamp',
      'Configurable Zones, Thresholds & Schedules',
      'Centralised Multi-Camera Dashboard',
      'Searchable Event History & Daily Reports',
      'Role-Based Access & Defined Retention'
    ]
  },
  {
    id: 'fight-alert',
    slug: 'fight-alert',
    group: 'ai-vision',
    number: '',
    name: 'Fight Detection',
    tagline: 'Detect movements classified as potential fighting or violent incidents.',
    shortDescription: 'Detect movements classified as potential fighting or violent incidents.',
    fullDescription: 'Altercations in parking areas or shared facilities escalate quickly. Guards need an early signal and a clip they can review rather than a complaint hours later. Fight Alert runs on compatible CCTV cameras and NVRs you already have, and is configured per camera: which zones, which thresholds, which hours and who gets alerted.',
    iconName: 'detection',
    badge: 'FIGHT ALERT',
    heroSubbadge: 'AI Video Analytics',
    idealFor: 'Parking areas, Shared facilities, Monitored public spaces',
    cardTheme: 'light',
    themeColor: '#00A8E8',
    heroImage: '/images/products/ai/fight-alert.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    note: 'This is AI-assisted incident detection. A detection is a prompt for human review, not evidence that any person committed violence.',
    keyCapabilities: [
      { title: 'Alert within the configured detection workflow' },
      { title: 'Incident timestamp' },
      { title: 'Short incident video clip, where supported' },
      { title: 'Captured event image' },
      { title: 'Historical incident review' }
    ],
    howItWorks: [
      { step: '01', title: 'Altercation Pattern Detected', description: 'Motion patterns classified as a possible altercation raise an alert.' },
      { step: '02', title: 'Operator Reviews the Clip', description: 'The operator reviews the clip and image to decide whether to respond.' },
      { step: '03', title: 'Outcome Recorded', description: 'Outcome is recorded against the event for later review.' },
      { step: '04', title: 'Tune Over the First Weeks', description: 'Zones and thresholds are tuned against real events at your site so alerts stay useful.' }
    ],
    targetAudience: [
      'Parking areas',
      'Shared facilities',
      'Monitored public spaces'
    ],
    techHighlights: [
      'Works With Compatible CCTV Cameras & NVRs',
      'Alerts With Image, Camera ID & Timestamp',
      'Configurable Zones, Thresholds & Schedules',
      'Centralised Multi-Camera Dashboard',
      'Searchable Event History & Daily Reports',
      'Role-Based Access & Defined Retention'
    ]
  },
  {
    id: 'left-object',
    slug: 'left-object',
    group: 'ai-vision',
    number: '',
    name: 'Abandoned Object Detection',
    tagline: 'Detect an object left unattended beyond a configured threshold and track when it is picked up again.',
    shortDescription: 'Detect an object left unattended beyond a configured threshold and track when it is picked up again.',
    fullDescription: 'Bags and parcels left in lobbies and waiting areas are either ignored or cause unnecessary alarm. Staff need a consistent, timed rule. Left Object runs on compatible CCTV cameras and NVRs you already have, and is configured per camera: which zones, which thresholds, which hours and who gets alerted.',
    iconName: 'detection',
    badge: 'LEFT OBJECT',
    heroSubbadge: 'AI Video Analytics',
    idealFor: 'Reception areas, Lobbies, Clubhouse entrances',
    cardTheme: 'dark',
    themeColor: '#00A8E8',
    heroImage: '/images/products/ai/left-object.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    note: 'Only the object region is tracked. Retention of event images follows the configured policy.',
    keyCapabilities: [
      { title: 'Configurable unattended duration' },
      { title: 'Event image' },
      { title: 'Object status' },
      { title: 'Alerts when configured conditions are met' },
      { title: 'Event history' }
    ],
    howItWorks: [
      { step: '01', title: 'Unattended Timer Starts', description: 'A stationary object without a nearby person starts an unattended timer.' },
      { step: '02', title: 'Alert After the Threshold', description: 'When the threshold passes, an alert with an image is raised.' },
      { step: '03', title: 'Marked Collected When Picked Up', description: 'The status flips to "collected" when the object is picked up.' },
      { step: '04', title: 'Tune Over the First Weeks', description: 'Zones and thresholds are tuned against real events at your site so alerts stay useful.' }
    ],
    targetAudience: [
      'Reception areas',
      'Lobbies',
      'Clubhouse entrances',
      'Common waiting areas'
    ],
    techHighlights: [
      'Works With Compatible CCTV Cameras & NVRs',
      'Alerts With Image, Camera ID & Timestamp',
      'Configurable Zones, Thresholds & Schedules',
      'Centralised Multi-Camera Dashboard',
      'Searchable Event History & Daily Reports',
      'Role-Based Access & Defined Retention'
    ]
  },
  {
    id: 'theft-guard',
    slug: 'theft-guard',
    group: 'ai-vision',
    number: '',
    name: 'Theft Detection',
    tagline: 'Monitor configured objects and alert when one is detected as removed from its designated position.',
    shortDescription: 'Monitor configured objects and alert when one is detected as removed from its designated position.',
    fullDescription: 'Equipment in management offices and utility rooms goes missing with no timestamp to start from. Reviewing hours of footage is slow and unreliable. Theft Guard runs on compatible CCTV cameras and NVRs you already have, and is configured per camera: which zones, which thresholds, which hours and who gets alerted.',
    iconName: 'detection',
    badge: 'THEFT GUARD',
    heroSubbadge: 'AI Video Analytics',
    idealFor: 'Property management offices, Equipment rooms, Selected monitored facilities',
    cardTheme: 'light',
    themeColor: '#00A8E8',
    heroImage: '/images/products/ai/theft-guard.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    note: 'A detection indicates an object left its expected position. It does not by itself prove theft; human verification is required.',
    keyCapabilities: [
      { title: 'Video review for cash and valuable-material areas' },
      { title: 'Configured objects of interest' },
      { title: 'Event image' },
      { title: 'Timestamped alert' },
      { title: 'Historical incident records' },
      { title: 'Configurable monitored locations' }
    ],
    howItWorks: [
      { step: '01', title: 'Mark Objects of Interest', description: 'Objects of interest are marked on the camera view.' },
      { step: '02', title: 'Removal Raises an Alert', description: 'If a marked object is no longer detected in position, a suspicious object-removal alert is raised.' },
      { step: '03', title: 'Security Verifies the Removal', description: 'Security verifies whether the removal was authorised.' },
      { step: '04', title: 'Tune Over the First Weeks', description: 'Zones and thresholds are tuned against real events at your site so alerts stay useful.' }
    ],
    targetAudience: [
      'Property management offices',
      'Equipment rooms',
      'Selected monitored facilities'
    ],
    techHighlights: [
      'Works With Compatible CCTV Cameras & NVRs',
      'Alerts With Image, Camera ID & Timestamp',
      'Configurable Zones, Thresholds & Schedules',
      'Centralised Multi-Camera Dashboard',
      'Searchable Event History & Daily Reports',
      'Role-Based Access & Defined Retention'
    ]
  },
  {
    id: 'safety-gear',
    slug: 'safety-gear',
    group: 'safety',
    number: '',
    name: 'Safety Gear / PPE Detection',
    tagline: 'Detect configured personal protective equipment requirements such as helmets and safety vests.',
    shortDescription: 'Detect configured personal protective equipment requirements such as helmets and safety vests.',
    fullDescription: 'Construction and renovation zones inside a live community carry safety and liability risk. Compliance checks by walk-through are infrequent. Safety Gear runs on compatible CCTV cameras and NVRs you already have, and is configured per camera: which zones, which thresholds, which hours and who gets alerted.',
    iconName: 'detection',
    badge: 'SAFETY GEAR',
    heroSubbadge: 'AI Video Analytics',
    idealFor: 'Active construction projects, Renovation areas, Designated maintenance zones',
    cardTheme: 'dark',
    themeColor: '#00A8E8',
    heroImage: '/images/products/ai/safety-gear.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    note: 'Compliance figures in this demo are simulated. Real deployments report actual counts from configured cameras only.',
    keyCapabilities: [
      { title: 'Site assessment for gloves, safety shoes and goggles' },
      { title: 'Helmet compliance detection' },
      { title: 'Safety-vest compliance detection' },
      { title: 'Event alerts' },
      { title: 'Daily compliance percentage' },
      { title: 'Historical compliance summaries' }
    ],
    howItWorks: [
      { step: '01', title: 'Workers Checked for PPE', description: 'Workers entering the zone are checked for configured PPE classes.' },
      { step: '02', title: 'Non-Compliance Alert', description: 'Non-compliance raises an alert with an image for the site supervisor.' },
      { step: '03', title: 'Daily Compliance Report', description: 'A daily compliance percentage is reported per camera.' },
      { step: '04', title: 'Tune Over the First Weeks', description: 'Zones and thresholds are tuned against real events at your site so alerts stay useful.' }
    ],
    targetAudience: [
      'Active construction projects',
      'Renovation areas',
      'Designated maintenance zones'
    ],
    techHighlights: [
      'Works With Compatible CCTV Cameras & NVRs',
      'Alerts With Image, Camera ID & Timestamp',
      'Configurable Zones, Thresholds & Schedules',
      'Centralised Multi-Camera Dashboard',
      'Searchable Event History & Daily Reports',
      'Role-Based Access & Defined Retention'
    ]
  },
  {
    id: 'people-count',
    slug: 'people-count',
    group: 'analytics',
    number: '',
    name: 'People Counting / Crowd Detection',
    tagline: 'Count people visible to configured cameras and flag when a crowd threshold is exceeded.',
    shortDescription: 'Count people visible to configured cameras and flag when a crowd threshold is exceeded.',
    fullDescription: 'Clubhouses, pools and community halls have occupancy limits that are enforced by guesswork. Managers want a live estimate and an alert when limits are approached. People Count runs on compatible CCTV cameras and NVRs you already have, and is configured per camera: which zones, which thresholds, which hours and who gets alerted.',
    iconName: 'detection',
    badge: 'PEOPLE COUNT',
    heroSubbadge: 'AI Video Analytics',
    idealFor: 'Clubhouse entrances, Swimming pool access, Community halls',
    cardTheme: 'light',
    themeColor: '#00A8E8',
    heroImage: '/images/products/ai/people-count.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    note: 'Counts are estimates that depend on camera placement, visibility and configuration. No identification of individuals is required.',
    keyCapabilities: [
      { title: 'Meeting-room occupancy, employee crowds and queue thresholds' },
      { title: 'Camera-wise people counts' },
      { title: 'Real-time dashboard visualisation' },
      { title: 'Configurable crowd threshold' },
      { title: 'Threshold-exceeded alert' },
      { title: 'Historical count summaries' }
    ],
    howItWorks: [
      { step: '01', title: 'Cameras Report Counts', description: 'Each configured camera reports an estimated count at intervals.' },
      { step: '02', title: 'Crowd-Limit Indicator', description: 'A crowd-limit indicator turns amber as the threshold approaches and red when exceeded.' },
      { step: '03', title: 'Peak-Time Summaries', description: 'Historical summaries show peak times by location.' },
      { step: '04', title: 'Tune Over the First Weeks', description: 'Zones and thresholds are tuned against real events at your site so alerts stay useful.' }
    ],
    targetAudience: [
      'Clubhouse entrances',
      'Swimming pool access',
      'Community halls',
      'Event spaces'
    ],
    techHighlights: [
      'Works With Compatible CCTV Cameras & NVRs',
      'Alerts With Image, Camera ID & Timestamp',
      'Configurable Zones, Thresholds & Schedules',
      'Centralised Multi-Camera Dashboard',
      'Searchable Event History & Daily Reports',
      'Role-Based Access & Defined Retention'
    ]
  },
  {
    id: 'animal-watch',
    slug: 'animal-watch',
    group: 'ai-vision',
    number: '',
    name: 'Animal Detection',
    tagline: 'Detect configured animal classes appearing in monitored areas.',
    shortDescription: 'Detect configured animal classes appearing in monitored areas.',
    fullDescription: 'Stray dogs, cattle, monkeys and snakes entering gardens, parking and play areas are a recurring complaint in many communities. Response depends on someone happening to see them. Animal Watch runs on compatible CCTV cameras and NVRs you already have, and is configured per camera: which zones, which thresholds, which hours and who gets alerted.',
    iconName: 'detection',
    badge: 'ANIMAL WATCH',
    heroSubbadge: 'AI Video Analytics',
    idealFor: 'Property boundaries, Gardens, Parking areas',
    cardTheme: 'dark',
    themeColor: '#00A8E8',
    heroImage: '/images/products/ai/animal-watch.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    note: 'Supported classes depend on model capability and deployment configuration. Reliability varies with camera placement, distance and lighting.',
    keyCapabilities: [
      { title: 'Animal detection events' },
      { title: 'Captured event images' },
      { title: 'Event notifications' },
      { title: 'Historical records' },
      { title: 'Configurable priority levels for designated dangerous-animal detections' }
    ],
    howItWorks: [
      { step: '01', title: 'Animal Classes Detected', description: 'Configured animal classes (for example dog, cow, monkey, snake) are detected on outdoor cameras.' },
      { step: '02', title: 'Priority Set per Class', description: 'Priority is assigned per class; designated dangerous classes raise higher-priority alerts.' },
      { step: '03', title: 'Team Notified & Logged', description: 'Maintenance or security teams are notified and the event is logged.' },
      { step: '04', title: 'Tune Over the First Weeks', description: 'Zones and thresholds are tuned against real events at your site so alerts stay useful.' }
    ],
    targetAudience: [
      'Property boundaries',
      'Gardens',
      'Parking areas',
      'Entrances',
      'Outdoor camera locations'
    ],
    techHighlights: [
      'Works With Compatible CCTV Cameras & NVRs',
      'Alerts With Image, Camera ID & Timestamp',
      'Configurable Zones, Thresholds & Schedules',
      'Centralised Multi-Camera Dashboard',
      'Searchable Event History & Daily Reports',
      'Role-Based Access & Defined Retention'
    ]
  },
  {
    id: 'hrms',
    slug: 'hrms',
    group: 'workforce',
    number: '',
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
    heroImageWidth: 756,
    heroImageHeight: 504,
    keyCapabilities: [
      { title: 'Optional RFID and CCTV attendance reconciliation' },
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
    group: 'business-software',
    number: '',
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
    heroImageWidth: 756,
    heroImageHeight: 504,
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
    group: 'business-software',
    number: '',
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
    heroImageWidth: 756,
    heroImageHeight: 504,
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
  },
  {
    id: 'business-websites',
    slug: 'business-websites',
    group: 'web',
    number: '',
    name: 'Business Websites',
    tagline: 'A Fast, Professional Website That Brings In Enquiries',
    shortDescription: 'Custom websites for businesses that want to look credible online and turn visitors into leads.',
    fullDescription: 'Custom-designed business websites built around your services, brand and customers: fast on every device, easy to update, set up for Google search and connected to WhatsApp, calls and enquiry forms so visitors can reach you in one tap.',
    iconName: 'web',
    badge: 'WEB PRESENCE',
    heroSubbadge: 'Websites That Convert',
    idealFor: 'Small Businesses, Startups, Shops & Service Providers',
    cardTheme: 'dark',
    cardTag: 'Enquiry received',
    themeColor: '#00A8E8',
    heroImage: '/images/products/business-websites.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    keyCapabilities: [
      { title: 'Custom Design for Your Brand', description: 'Layouts, colours and content built around your business, not a reused template.' },
      { title: 'Mobile-First & Fast Loading', description: 'Optimised images and code so pages load quickly on phones and slow networks.' },
      { title: 'Enquiry Forms, WhatsApp & Call Buttons', description: 'Visitors contact you in one tap; form enquiries land straight in your inbox.' },
      { title: 'SEO-Ready Structure', description: 'Clean page structure, meta tags, sitemap and Google Business Profile linking.' },
      { title: 'Easy Content Updates', description: 'Change text, photos, services and offers without calling a developer.' },
      { title: 'Domain, Hosting & SSL Setup', description: 'We handle domain, secure HTTPS hosting and business email setup end to end.' }
    ],
    howItWorks: [
      { step: '01', title: 'Discovery', description: 'We learn your services, customers and goals, and plan the pages you need.' },
      { step: '02', title: 'Design', description: 'You review the look and layout of key pages before development starts.' },
      { step: '03', title: 'Build & Content', description: 'Pages are developed, content and photos are added, and forms are connected.' },
      { step: '04', title: 'Launch & Support', description: 'The site goes live on your domain, is submitted to Google, and we stay on for updates.' }
    ],
    targetAudience: [
      'Small & Medium Businesses',
      'Startups & New Brands',
      'Clinics, Schools & Institutions',
      'Retail Shops & Showrooms',
      'Professional Service Firms'
    ],
    techHighlights: [
      'Responsive Design for All Screens',
      'HTTPS / SSL Secured Hosting',
      'On-Page SEO & XML Sitemap',
      'Google Analytics & Search Console Setup',
      'WhatsApp & Click-to-Call Integration',
      'Fast Static & CDN-Friendly Builds'
    ]
  },
  {
    id: 'portfolio-websites',
    slug: 'portfolio-websites',
    group: 'web',
    number: '',
    name: 'Portfolio Websites',
    tagline: 'Show Your Best Work. Get Noticed. Get Hired.',
    shortDescription: 'Personal and creative portfolio websites that present your work, skills and story.',
    fullDescription: 'Portfolio websites for professionals, creators and studios: a clean showcase of your projects, case studies, resume and testimonials, with a contact path that turns visitors into clients or recruiters.',
    iconName: 'portfolio',
    badge: 'PORTFOLIO',
    heroSubbadge: 'Personal Branding',
    idealFor: 'Freelancers, Creators, Students & Studios',
    cardTheme: 'light',
    cardTag: 'Project gallery',
    themeColor: '#3fa9dd',
    heroImage: '/images/products/portfolio-websites.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    keyCapabilities: [
      { title: 'Project & Case Study Galleries', description: 'Showcase work with images, videos and short write-ups for each project.' },
      { title: 'About, Skills & Resume', description: 'A clear story of who you are, what you do and a downloadable resume.' },
      { title: 'Testimonials & Client Logos', description: 'Build trust with quotes and logos from people you have worked with.' },
      { title: 'Contact & Booking Links', description: 'Contact form, social links and calendar booking in one place.' },
      { title: 'Personal Domain & Branding', description: 'Your own name as the web address, with matching colours and typography.' },
      { title: 'Easy to Keep Updated', description: 'Add new projects as you finish them without touching code.' }
    ],
    howItWorks: [
      { step: '01', title: 'Collect Your Work', description: 'Share your projects, photos, resume and the impression you want to leave.' },
      { step: '02', title: 'Design the Showcase', description: 'We design a layout that suits your field, from minimal to bold.' },
      { step: '03', title: 'Build & Polish', description: 'Pages are built, images optimised and animations kept tasteful.' },
      { step: '04', title: 'Go Live', description: 'Published on your personal domain and ready to share in applications and bios.' }
    ],
    targetAudience: [
      'Designers, Photographers & Artists',
      'Developers & Engineers',
      'Students & Job Seekers',
      'Consultants & Freelancers',
      'Agencies & Creative Studios'
    ],
    techHighlights: [
      'Optimised Image & Video Galleries',
      'Responsive on Every Device',
      'Personal Domain & SSL',
      'Social Sharing Previews',
      'SEO for Your Name & Work',
      'Lightweight, Fast-Loading Pages'
    ]
  },
  {
    id: '3d-websites',
    slug: '3d-websites',
    group: 'web',
    number: '',
    name: '3D Websites',
    tagline: 'Interactive 3D Experiences That Make Your Brand Unforgettable',
    shortDescription: 'Immersive websites with real-time 3D models, product viewers and scroll-driven animation.',
    fullDescription: 'Interactive 3D websites built with WebGL and Three.js: rotate-and-zoom product viewers, animated scenes and scroll-driven storytelling that run smoothly in the browser, with no app to install.',
    iconName: '3d',
    badge: '3D EXPERIENCE',
    heroSubbadge: 'Immersive Web',
    idealFor: 'Product Brands, Real Estate, Launches & Showrooms',
    cardTheme: 'dark',
    cardTag: 'Live 3D viewer',
    themeColor: '#00A8E8',
    heroImage: '/images/products/3d-websites.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    keyCapabilities: [
      { title: 'Interactive 3D Product Viewers', description: 'Customers rotate, zoom and explore products from every angle.' },
      { title: 'Scroll-Driven Storytelling', description: 'Scenes and models animate as visitors scroll through your story.' },
      { title: 'Configurators', description: 'Let buyers switch colours, materials and options and see the result live.' },
      { title: 'Optimised for Real Devices', description: 'Compressed models and adaptive quality so pages stay smooth on phones.' },
      { title: 'Fallbacks for Older Devices', description: 'Images and video stand in when 3D is not supported.' },
      { title: 'Works With Your Existing Site', description: 'Add a 3D section to a current website or build the whole site in 3D.' }
    ],
    howItWorks: [
      { step: '01', title: 'Concept', description: 'We agree what visitors should see and do, and gather product models or references.' },
      { step: '02', title: '3D Assets', description: 'Models are created or optimised from your CAD, photos or sketches.' },
      { step: '03', title: 'Interactive Build', description: 'Scenes, lighting, animation and interaction are built for the browser.' },
      { step: '04', title: 'Tune & Launch', description: 'Performance is tested on real phones and laptops before going live.' }
    ],
    targetAudience: [
      'Product & Manufacturing Brands',
      'Real Estate & Architecture',
      'Automotive & Furniture Showrooms',
      'Product Launches & Campaigns',
      'Tech Startups'
    ],
    techHighlights: [
      'WebGL / Three.js / React Three Fiber',
      'Compressed glTF Models',
      'Adaptive Quality for Mobile',
      'Reduced-Motion Support',
      'SEO-Friendly Page Structure',
      'No Plugin or App Install Needed'
    ]
  },
  {
    id: 'mobile-applications',
    slug: 'mobile-applications',
    group: 'mobile',
    number: '',
    name: 'Customized Mobile Applications',
    tagline: 'Your Business, In Your Customers’ Pocket',
    shortDescription: 'Custom Android and iOS apps built around your business workflows and customers.',
    fullDescription: 'Custom mobile applications for Android and iOS, designed around how your customers and staff actually work: bookings, orders, field operations, loyalty or internal tools, with an admin panel to manage it all.',
    iconName: 'mobile',
    badge: 'MOBILE APPS',
    heroSubbadge: 'Android & iOS',
    idealFor: 'Businesses, Startups & Field Teams',
    cardTheme: 'light',
    cardTag: 'Android & iOS',
    themeColor: '#3fa9dd',
    heroImage: '/images/products/mobile-applications.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    keyCapabilities: [
      { title: 'Android & iOS Apps', description: 'One codebase for both platforms, published on Play Store and App Store.' },
      { title: 'Built Around Your Workflow', description: 'Screens and features designed for your customers or staff, not a generic template.' },
      { title: 'Admin Dashboard', description: 'A web panel to manage users, content, orders and reports.' },
      { title: 'Push Notifications', description: 'Send order updates, reminders and offers straight to users’ phones.' },
      { title: 'Payments & Integrations', description: 'Payment gateways, maps, SMS, WhatsApp and your existing software.' },
      { title: 'Offline Support', description: 'Key features keep working with poor connectivity and sync later.' }
    ],
    howItWorks: [
      { step: '01', title: 'Requirements & Flows', description: 'We map the users, screens and features the app needs.' },
      { step: '02', title: 'UI/UX Design', description: 'Clickable designs you can try before development starts.' },
      { step: '03', title: 'Development & Testing', description: 'Apps and admin panel are built and tested on real devices.' },
      { step: '04', title: 'Store Launch & Support', description: 'We publish to Play Store and App Store and support updates.' }
    ],
    targetAudience: [
      'Retail & E-Commerce Businesses',
      'Service & Booking Businesses',
      'Field Sales & Service Teams',
      'Startups Building an MVP',
      'Institutions & Communities'
    ],
    techHighlights: [
      'Cross-Platform (React Native / Flutter)',
      'Secure API & Role-Based Access',
      'Push Notifications',
      'Payment Gateway Integration',
      'Crash & Usage Analytics',
      'Play Store & App Store Publishing'
    ]
  },
  {
    id: 'billing-software',
    slug: 'billing-software',
    group: 'business-software',
    number: '',
    name: 'Customized Billing Software',
    tagline: 'Billing, GST & Stock, Shaped Around How Your Business Sells',
    shortDescription: 'Custom billing and invoicing software with GST, inventory and reports built in.',
    fullDescription: 'Billing software customised to your business: fast counter billing or invoicing, GST-ready bills, stock tracking, customer accounts and daily reports, set up the way your shop, distributor or service business actually works.',
    iconName: 'billing',
    badge: 'BILLING & POS',
    heroSubbadge: 'Billing & Invoicing',
    idealFor: 'Retail Shops, Distributors & Service Businesses',
    cardTheme: 'dark',
    cardTag: 'Invoice generated',
    themeColor: '#00A8E8',
    heroImage: '/images/products/billing-software.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    keyCapabilities: [
      { title: 'Fast Billing & Invoicing', description: 'Create bills in seconds with product search, barcode scanning and saved customers.' },
      { title: 'GST-Ready Invoices', description: 'Tax calculation, HSN codes and GST-format invoices and reports.' },
      { title: 'Inventory & Stock Tracking', description: 'Stock updates with every sale and purchase, with low-stock alerts.' },
      { title: 'Customer Accounts & Credit', description: 'Track dues, partial payments and send reminders.' },
      { title: 'Reports & Day Closing', description: 'Sales, profit, tax and payment-mode reports for any date range.' },
      { title: 'Print, PDF & WhatsApp Bills', description: 'Thermal or A4 printing, PDF download and sharing bills on WhatsApp.' }
    ],
    howItWorks: [
      { step: '01', title: 'Understand Your Billing', description: 'We study your products, taxes, pricing rules and bill formats.' },
      { step: '02', title: 'Customise & Set Up', description: 'Software is configured with your items, rates, branding and users.' },
      { step: '03', title: 'Data Import & Training', description: 'Existing products and customers are imported, and staff are trained.' },
      { step: '04', title: 'Go Live & Support', description: 'Start billing, with ongoing support and changes as you grow.' }
    ],
    targetAudience: [
      'Retail & Supermarket Stores',
      'Wholesalers & Distributors',
      'Pharmacies & Medical Shops',
      'Service & Repair Businesses',
      'Multi-Branch Stores'
    ],
    techHighlights: [
      'GST-Compliant Invoice Formats',
      'Barcode & Thermal Printer Support',
      'Role-Based Staff Access',
      'Automatic Data Backup',
      'Multi-Branch & Multi-Counter',
      'Excel / PDF Report Export'
    ]
  },
  {
    id: 'restaurant-management',
    slug: 'restaurant-management',
    group: 'business-software',
    number: '',
    name: 'Restaurant Management System',
    tagline: 'From Order to Kitchen to Bill, All in One Flow',
    shortDescription: 'Table, order, kitchen and billing management for restaurants, cafés and cloud kitchens.',
    fullDescription: 'A complete restaurant management system covering table and order management, kitchen order tickets, billing, menu and inventory control, and sales reports, so front-of-house and kitchen work from the same live screen.',
    iconName: 'restaurant',
    badge: 'RESTAURANT OS',
    heroSubbadge: 'Hospitality Operations',
    idealFor: 'Restaurants, Cafés, Bakeries & Cloud Kitchens',
    cardTheme: 'light',
    cardTag: 'Table 4 • Order sent',
    themeColor: '#10B981',
    heroImage: '/images/products/restaurant-management-v2.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    keyCapabilities: [
      { title: 'Table & Order Management', description: 'Live table status, dine-in, takeaway and delivery orders in one view.' },
      { title: 'Kitchen Order Tickets (KOT)', description: 'Orders go straight to the kitchen screen or printer, organised by station.' },
      { title: 'Fast Billing & Split Bills', description: 'Quick billing with discounts, split payments, GST and service charges.' },
      { title: 'Menu & Pricing Control', description: 'Update items, variants, add-ons and prices across counters instantly.' },
      { title: 'Inventory & Recipe Tracking', description: 'Ingredient stock reduces with every dish sold, with low-stock alerts.' },
      { title: 'Sales & Item Reports', description: 'Daily sales, best sellers, payment modes and staff-wise reports.' }
    ],
    howItWorks: [
      { step: '01', title: 'Menu & Floor Setup', description: 'We set up your menu, tables, sections, printers and staff roles.' },
      { step: '02', title: 'Take Orders', description: 'Captains take orders on POS, tablet or phone; QR menu ordering is optional.' },
      { step: '03', title: 'Kitchen Preparation', description: 'The kitchen sees every order live and marks dishes ready.' },
      { step: '04', title: 'Bill & Analyse', description: 'Bills are settled at the table or counter; reports update automatically.' }
    ],
    targetAudience: [
      'Dine-In Restaurants',
      'Cafés & Bakeries',
      'Cloud Kitchens',
      'Food Courts & QSR Chains',
      'Hotel Restaurants & Bars'
    ],
    techHighlights: [
      'KOT Printer & Kitchen Display Support',
      'QR Code Menu Ordering',
      'GST-Ready Billing',
      'Works on POS, Tablet & Mobile',
      'Multi-Outlet Reporting',
      'Cloud Backup of Sales Data'
    ]
  },
  {
    id: 'maintenance-app',
    slug: 'maintenance-app',
    group: 'business-software',
    number: '',
    name: 'Maintenance Management Application',
    tagline: 'Every Asset Tracked. Every Repair on Time.',
    shortDescription: 'Track assets, raise service requests and schedule preventive maintenance in one app.',
    fullDescription: 'A maintenance management application for facilities and operations teams: register assets, raise and assign service tickets, schedule preventive maintenance, and track every job from complaint to closure with photos and history.',
    iconName: 'maintenance',
    badge: 'MAINTENANCE OPS',
    heroSubbadge: 'Facilities & Assets',
    idealFor: 'Facilities, Factories, Apartments & Campuses',
    cardTheme: 'dark',
    cardTag: 'Ticket assigned',
    themeColor: '#00A8E8',
    heroImage: '/images/products/maintenance-app.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    keyCapabilities: [
      { title: 'Service Requests & Tickets', description: 'Staff or residents raise issues with photos; tickets are assigned to technicians.' },
      { title: 'Asset Register', description: 'Every machine, AC, lift or device with location, warranty and service history.' },
      { title: 'Preventive Maintenance Schedules', description: 'Recurring service plans with automatic reminders before due dates.' },
      { title: 'Technician Mobile App', description: 'Technicians see their jobs, update status and upload proof photos on site.' },
      { title: 'QR Codes on Assets', description: 'Scan an asset to see its history or raise a complaint instantly.' },
      { title: 'Reports & Downtime Tracking', description: 'Open vs closed jobs, response times, costs and repeat issues.' }
    ],
    howItWorks: [
      { step: '01', title: 'Register Assets & Teams', description: 'Add sites, assets, technicians and approval rules.' },
      { step: '02', title: 'Raise a Request', description: 'A complaint is logged by app, web or QR scan.' },
      { step: '03', title: 'Assign & Resolve', description: 'The right technician is notified, fixes the issue and closes it with photos.' },
      { step: '04', title: 'Prevent & Review', description: 'Scheduled maintenance runs automatically and reports show where time and money go.' }
    ],
    targetAudience: [
      'Factories & Plants',
      'Apartments & Gated Communities',
      'Hospitals & Campuses',
      'Hotels & Commercial Buildings',
      'Facility Management Companies'
    ],
    techHighlights: [
      'Web Dashboard + Technician Mobile App',
      'QR Code Asset Tagging',
      'Role-Based Access & Approvals',
      'Photo & Timestamp Proof',
      'Email / WhatsApp Notifications',
      'Audit History for Every Asset'
    ]
  },
  {
    id: 'doc-scanner',
    slug: 'doc-scanner',
    group: 'mobile',
    number: '',
    name: 'Doc Scanner',
    tagline: 'Scan, Organise and Share Documents From Your Phone',
    shortDescription: 'A document scanning app that turns paper into clean, searchable PDFs.',
    fullDescription: 'A document scanner app that captures paper documents with the phone camera, auto-detects edges, cleans up the image and saves searchable PDFs, organised in folders and ready to share or sync with your business systems.',
    iconName: 'scanner',
    badge: 'DOC SCANNER',
    heroSubbadge: 'Paper to Digital',
    idealFor: 'Offices, Field Staff, Students & Institutions',
    cardTheme: 'light',
    cardTag: 'PDF saved',
    themeColor: '#3fa9dd',
    heroImage: '/images/products/doc-scanner.webp',
    heroImageWidth: 756,
    heroImageHeight: 504,
    keyCapabilities: [
      { title: 'Auto Edge Detection & Crop', description: 'The app finds document edges and straightens the page automatically.' },
      { title: 'Image Enhancement', description: 'Shadows and noise are cleaned up for sharp, readable scans.' },
      { title: 'Text Recognition (OCR)', description: 'Extract and search text inside scanned documents.' },
      { title: 'Multi-Page PDFs', description: 'Combine pages into one PDF and reorder or delete pages.' },
      { title: 'Folders, Tags & Search', description: 'Keep scans organised and find any document in seconds.' },
      { title: 'Share & Sync', description: 'Share by WhatsApp or email, or sync to cloud storage or your own server.' }
    ],
    howItWorks: [
      { step: '01', title: 'Capture', description: 'Point the camera at a document; the app detects and captures the page.' },
      { step: '02', title: 'Clean Up', description: 'Edges are cropped and the image is enhanced automatically.' },
      { step: '03', title: 'Recognise & Save', description: 'Text is read with OCR and the scan is saved as a searchable PDF.' },
      { step: '04', title: 'Organise & Share', description: 'File it into folders, then share or sync it wherever it is needed.' }
    ],
    targetAudience: [
      'Offices & Back-Office Teams',
      'Field Sales & Delivery Staff',
      'Schools, Colleges & Students',
      'Clinics & Hospitals',
      'Legal & Accounting Firms'
    ],
    techHighlights: [
      'On-Device Edge Detection',
      'OCR Text Recognition',
      'Searchable PDF Export',
      'Android & iOS',
      'Secure Local Storage',
      'Optional Cloud / Server Sync'
    ]
  }
];

export const productGroups: { id: ProductGroupId; label: string; description: string }[] = [
  {
    id: 'ai-vision',
    label: 'AI Surveillance',
    description: 'Review access events, perimeter activity and security incidents.',
  },
  { id: 'workforce', label: 'HR & Workforce', description: 'Attendance, access and visitor records for the workplace.' },
  { id: 'vehicles', label: 'Vehicles & Parking', description: 'Review gate traffic, rider safety and bay availability.' },
  { id: 'safety', label: 'Workplace Safety', description: 'Identify potential hazards for safety teams to review.' },
  { id: 'analytics', label: 'Video Analytics', description: 'Measure occupancy, movement and object counts.' },
  { id: 'automation', label: 'AI & Automation', description: 'Connect conversations, translation and business workflows.' },
  { id: 'cyber', label: 'Cybersecurity', description: 'Investigate security events across your IT systems.' },
  {
    id: 'business-software',
    label: 'Business Management Software',
    description: 'Ready-to-customise platforms that run day-to-day operations for institutions and businesses.',
  },
  {
    id: 'web',
    label: 'Websites & Web Experiences',
    description: 'Business, portfolio and interactive 3D websites built to look sharp and bring in enquiries.',
  },
  {
    id: 'mobile',
    label: 'Mobile Applications',
    description: 'Custom Android and iOS apps, plus ready mobile tools such as our document scanner.',
  },
];

const groupRank = new Map(productGroups.map((g, i) => [g.id, i]));

/** All products, sorted by group (stable within a group) and numbered 01, 02, … in that order. */
export const productsData: ProductData[] = [...allProducts, ...additionalProducts]
  .map((p, i) => ({ p, i }))
  .sort((a, b) => (groupRank.get(a.p.group)! - groupRank.get(b.p.group)!) || a.i - b.i)
  .map(({ p }, i) => ({ ...p, number: String(i + 1).padStart(2, '0') }));
