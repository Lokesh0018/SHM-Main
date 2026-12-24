import type { ProductData, ProductGroupId } from './productsData';

interface Solution {
  id: string;
  group: ProductGroupId;
  name: string;
  summary: string;
  audience: string[];
  capabilities: string[];
  steps: string[];
}

export const solutions: Solution[] = [
  {
    id: 'cross-camera', group: 'ai-vision',
    name: 'Cross-Camera Person Tracking',
    summary: 'Review a reported incident across connected camera views.',
    audience: ["Campus security","Transport hubs"],
    capabilities: ["Multi-camera playback","Candidate matching","Incident timelines"],
    steps: ["Select an incident time and starting camera","Compare possible matches across adjacent views","Save a reviewed timeline with source clips"],
  },
  {
    id: 'anpr', group: 'vehicles',
    name: 'Automatic Number Plate Recognition (ANPR)',
    summary: 'Match vehicle entries and exits to gate records.',
    audience: ["Parking operators","Industrial gates"],
    capabilities: ["Plate recognition","Vehicle allowlists","Gate logs"],
    steps: ["Capture a plate at the gate","Compare the reading with registered vehicles","Send uncertain reads for manual verification"],
  },
  {
    id: 'bike-helmet', group: 'vehicles',
    name: 'Bike Helmet Detection',
    summary: 'Check rider helmet use at controlled entrances.',
    audience: ["Factory gates","Campus roads"],
    capabilities: ["Rider detection","Helmet checks","Exception snapshots"],
    steps: ["Define a motorcycle lane","Flag riders with no visible helmet","Review the image before following up"],
  },
  {
    id: 'perimeter', group: 'ai-vision',
    name: 'Perimeter & Intrusion Detection',
    summary: 'Watch boundaries for unexpected crossings after hours.',
    audience: ["Ports","Warehouses"],
    capabilities: ["Boundary zones","Intrusion alerts","After-hours schedules"],
    steps: ["Mark fence lines and approach zones","Apply schedules and crossing directions","Notify guards with a timestamped clip"],
  },
  {
    id: 'canteen-occupancy', group: 'analytics',
    name: 'Canteen Occupancy & Queues',
    summary: 'Estimate cafeteria traffic and plan meal service around peak demand.',
    audience: ["Staff cafeterias","College canteens"],
    capabilities: ["Anonymous counts","Queue thresholds","Meal rush reports"],
    steps: ["Set dining and queue zones","Count people without identifying diners","Compare peak periods by shift"],
  },
  {
    id: 'emergency-exit', group: 'safety',
    name: 'Emergency Exit Monitoring',
    summary: 'Review unexpected door use and doors left open along evacuation routes.',
    audience: ["Facilities teams","Public venues"],
    capabilities: ["Door activity","Open-door timers","Exit notifications"],
    steps: ["Select fire exits and stairwells","Define door-open duration thresholds","Route events to the safety team"],
  },
  {
    id: 'blocked-exit', group: 'safety',
    name: 'Blocked Exit Detection',
    summary: 'Find objects obstructing emergency doors and escape routes.',
    audience: ["Warehouses","Factories"],
    capabilities: ["Clearance zones","Obstruction alerts","Resolution history"],
    steps: ["Mark required clearance zones","Flag persistent obstructions","Record clearance after a staff check"],
  },
  {
    id: 'parking', group: 'vehicles',
    name: 'Parking Occupancy Monitoring',
    summary: 'See where parking spaces are available across a site.',
    audience: ["Office parks","Shopping centres"],
    capabilities: ["Bay occupancy","Vacancy estimates","Peak demand reports"],
    steps: ["Map individual bays","Estimate occupied and vacant spaces","Compare demand across parking zones"],
  },
  {
    id: 'visitor-management', group: 'workforce',
    name: 'Visitor Management System',
    summary: 'Coordinate guest registration, host approval and check-out.',
    audience: ["Reception teams","Corporate offices"],
    capabilities: ["Guest registration","Host approvals","Temporary passes"],
    steps: ["Register a visitor and host","Issue a time-limited visitor badge","Reconcile departures with the guest log"],
  },
  {
    id: 'access-verification', group: 'ai-vision',
    name: 'Unauthorized Access Detection',
    summary: 'Review unknown or unverified entries against access permissions.',
    audience: ["Server rooms","Secure facilities"],
    capabilities: ["Credential checks","Sensitive-area permissions","Unverified entry alerts"],
    steps: ["Connect door and badge events","Match entries to approved access windows","Ask a guard to verify exceptions"],
  },
  {
    id: 'tailgating', group: 'ai-vision',
    name: 'Tailgating Detection',
    summary: 'Check whether more people pass through a gate than credentials allow.',
    audience: ["Office entrances","Controlled gates"],
    capabilities: ["Passage counting","Badge correlation","Gate exceptions"],
    steps: ["Connect turnstile authorization records","Compare passage counts with badge taps","Review possible shared-entry events"],
  },
  {
    id: 'fire-smoke', group: 'safety',
    name: 'AI Fire & Smoke Detection',
    summary: 'Flag visible smoke or flames in monitored areas for rapid review.',
    audience: ["Loading docks","Industrial sites"],
    capabilities: ["Visible smoke cues","Flame alerts","Incident escalation"],
    steps: ["Choose camera views and exclusion zones","Identify possible smoke or flame patterns","Escalate clips to the incident team"],
  },
  {
    id: 'weapon-alert', group: 'ai-vision',
    name: 'Weapon Detection Alerts',
    summary: 'Flag objects resembling visible weapons for trained security staff.',
    audience: ["Security teams","Managed venues"],
    capabilities: ["Object screening","Candidate snapshots","Security review"],
    steps: ["Agree which object types to review","Mark possible matches in video","Send clips to authorized reviewers"],
  },
  {
    id: 'activity-alert', group: 'ai-vision',
    name: 'Suspicious Activity Alerts',
    summary: 'Review defined events such as repeated attempts to open a locked door.',
    audience: ["Retail security","Facility managers"],
    capabilities: ["Rule-based activity flags","Event grouping","Incident classification"],
    steps: ["Specify observable actions and schedules","Group related events by location","Classify reviewed incidents and follow up"],
  },
  {
    id: 'industrial-safety', group: 'safety',
    name: 'Industrial Plant Safety Monitoring',
    summary: 'Review potential accidents and unsafe proximity around moving equipment.',
    audience: ["Manufacturing plants","Logistics yards"],
    capabilities: ["Hazard zones","Proximity warnings","Near-miss records"],
    steps: ["Mark machinery and hazard zones","Flag pedestrian and forklift proximity","Log near misses for safety review"],
  },
  {
    id: 'object-detection', group: 'analytics',
    name: 'Custom Object Detection',
    summary: 'Recognize selected objects in production or warehouse footage.',
    audience: ["Manufacturers","Distribution centres"],
    capabilities: ["Custom object classes","Item counts","Visual quality checks"],
    steps: ["Choose object classes and sample images","Test recognition under site lighting","Export counts and exception records"],
  },
  {
    id: 'heatmaps', group: 'analytics',
    name: 'Heatmaps & Dwell-Time Analytics',
    summary: 'Compare foot traffic and time spent in different zones.',
    audience: ["Retail stores","Facilities teams"],
    capabilities: ["Traffic heat maps","Dwell time","Occupancy trends"],
    steps: ["Map public and shared spaces","Aggregate movement and dwell times","Schedule dashboard reports by time period"],
  },
  {
    id: 'ai-agents', group: 'automation',
    name: 'AI Agents',
    summary: 'Coordinate routine work across business tools with approval checkpoints.',
    audience: ["Operations teams","Service desks"],
    capabilities: ["Tool integrations","Task routing","Approval gates"],
    steps: ["Connect approved data sources","Route tasks through defined workflows","Review sensitive actions before execution"],
  },
  {
    id: 'voice-bots', group: 'automation',
    name: 'AI Chatbots & Voice Bots',
    summary: 'Handle common enquiries through chat or spoken conversations.',
    audience: ["Support centres","Sales teams"],
    capabilities: ["Chat support","Voice automation","Human handoff"],
    steps: ["Prepare approved answers","Connect messaging or phone channels","Hand unresolved requests to staff"],
  },
  {
    id: 'translator', group: 'automation',
    name: 'AI Language Translator',
    summary: 'Translate text and speech for multilingual customer interactions.',
    audience: ["Customer support","Multilingual teams"],
    capabilities: ["Speech transcription","Text translation","Custom terminology"],
    steps: ["Select languages and terminology","Translate messages or transcribe speech","Review important translations before sharing"],
  },
  {
    id: 'rfid', group: 'workforce',
    name: 'RFID Systems',
    summary: 'Use contactless cards and tags for access, attendance and asset records.',
    audience: ["Campuses","Warehouses"],
    capabilities: ["Contactless entry","Employee attendance","Asset tracking"],
    steps: ["Register cards or asset tags","Connect readers at designated points","Reconcile scans with attendance or stock logs"],
  },
  {
    id: 'canteen-management', group: 'business-software',
    name: 'Canteen Management System',
    summary: 'Manage meal subscriptions, tokens, subsidies and billing.',
    audience: ["Staff kitchens","Hostels"],
    capabilities: ["Meal plans","Token redemption","Subsidy reports"],
    steps: ["Configure menus and meal allowances","Redeem tokens or RFID meal cards","Reconcile daily sales and subsidies"],
  },
  {
    id: 'soc-monitoring', group: 'cyber',
    name: 'SOC Monitoring',
    summary: 'Bring security alerts together for a security operations centre to investigate.',
    audience: ["IT departments","Security operations teams"],
    capabilities: ["Log collection","Alert triage","Incident response"],
    steps: ["Select log sources and monitoring hours","Prioritize correlated security alerts","Assign incidents and document response"],
  },
  {
    id: 'ecommerce', group: 'web',
    name: 'E-Commerce Storefronts',
    summary: 'Connect online shopping, payments and order fulfilment.',
    audience: ["Retailers","Online brands"],
    capabilities: ["Product catalogue","Shopping cart","Payment integration"],
    steps: ["Organize products and stock","Configure checkout and payment options","Track orders and returns"],
  },
];

export const additionalProducts: ProductData[] = solutions.map(({ id, group, name, summary, audience, capabilities, steps }) => ({
  id, slug: id, group, name, number: '',
  badge: 'Custom solution',
  tagline: summary, shortDescription: summary,
  fullDescription: 'Discuss a setup for ' + audience.join(' or ').toLowerCase() + '. We’ll confirm the scope, compatibility and availability for your site.',
  heroImage: '/images/products/' + id + '.webp',
  heroImageWidth: 732, heroImageHeight: 488,
  iconName: group === 'web' ? 'web' : group === 'workforce' ? 'hrms' : 'detection',
  themeColor: '#008FE5',
  targetAudience: audience, idealFor: audience.join(', '),
  keyCapabilities: capabilities.map(title => ({ title })),
  howItWorks: steps.map((title, i) => ({
    step: '0' + (i + 1), title: ['Set up', 'Process', 'Review'][i], description: title + '.',
  })),
  techHighlights: group === 'cyber' ? ['Log integration', 'Incident triage', 'Escalation policies']
    : group === 'automation' ? ['Language processing', 'Human review', 'Application integration']
    : group === 'workforce' || group === 'business-software' || group === 'web'
      ? ['Role-based access', 'Transaction history', 'Data export']
      : ['Camera compatibility assessment', 'Zone configuration', 'Event review'],
  note: group === 'safety'
    ? 'Use video alerts alongside required alarms, inspections and emergency procedures. Camera coverage and visibility affect detection.'
    : ['ai-vision', 'analytics', 'vehicles', 'workforce'].includes(group)
      ? 'Limit monitoring to approved areas and purposes. Give notice, restrict access and set retention periods. Have a person verify alerts before acting. A missing match alone does not establish wrongdoing.'
      : undefined,
}));
