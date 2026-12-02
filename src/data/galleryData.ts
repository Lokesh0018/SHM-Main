/**
 * Gallery content: photos grouped by campus event.
 * Images live in /public/images/gallery/<event>/ as WebP — `<name>.webp` (≤2400px, lightbox)
 * and `<name>-thumb.webp` (≤960px, grids / hero deck).
 */

export interface GalleryPhoto {
  id: string;
  /** Full-size image (lightbox) */
  image: string;
  /** Smaller image for grids and the hero deck */
  thumb: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Event label shown on cards (filled in from the event) */
  tag?: string;
  eventId?: string;
}

export interface GalleryEvent {
  id: string;
  /** campus = college visit / drive / session; celebration = team & culture moments */
  kind: 'campus' | 'celebration';
  /** Short label used for filter tabs and card tags */
  label: string;
  title: string;
  /** Omit when the date isn't known */
  date?: string;
  location?: string;
  summary: string;
  highlights: string[];
  /** Photo id used as the header cover (should be landscape) */
  cover: string;
  /** CSS object-position focal point for the cover crop */
  coverPosition?: string;
  photos: GalleryPhoto[];
}

const photo = (
  event: string,
  name: string,
  caption: string,
  alt: string,
  width: number,
  height: number
): GalleryPhoto => ({
  id: name,
  image: `/images/gallery/${event}/${name}.webp`,
  thumb: `/images/gallery/${event}/${name}-thumb.webp`,
  caption,
  alt,
  width,
  height,
});

export const GALLERY_EVENTS: GalleryEvent[] = [
  {
    id: 'mvgr',
    kind: 'campus' as const,
    label: 'MVGR College',
    title: 'Campus Recruitment Drive',
    date: '10 Sep 2026',
    location: 'Vizianagaram',
    summary:
      'A full-day campus recruitment drive by SHM Technologies for Full Stack Web Developer and IoT Engineer roles — from the pre-placement talk to résumé screening and interview rounds.',
    highlights: ['Pre-placement talk', 'Résumé screening', 'Interview rounds', 'Faculty interaction'],
    cover: 'mvgr-team-and-faculty-group-photo',
    coverPosition: '50% 45%',
    photos: [
      photo('mvgr', 'mvgr-shm-team-recruitment-banner', 'SHM team at the recruitment drive', 'SHM Technologies team seated in front of the campus recruitment drive banner', 2400, 1351),
      photo('mvgr', 'mvgr-recruitment-drive-briefing', 'Opening briefing for students', 'SHM representative briefing students at the start of the recruitment drive', 1351, 2400),
      photo('mvgr', 'mvgr-pre-placement-talk', 'Pre-placement talk', 'Students listening to the SHM pre-placement talk in the seminar hall', 2400, 1351),
      photo('mvgr', 'mvgr-students-attending-drive', 'Students attending the drive', 'Hall full of students attending the SHM recruitment drive', 2400, 1351),
      photo('mvgr', 'mvgr-students-in-placement-hall', 'Inside the placement hall', 'SHM team members walking through the placement hall during the session', 2400, 1800),
      photo('mvgr', 'mvgr-interview-panel-setup', 'Interview panel ready', 'SHM interview panel seated at a desk with laptops before interviews', 2400, 1351),
      photo('mvgr', 'mvgr-resume-review', 'Résumé review', 'Interviewer receiving a candidate résumé for review', 2400, 1351),
      photo('mvgr', 'mvgr-resume-screening', 'Résumé screening', 'Interviewer reading through a candidate résumé', 2400, 1351),
      photo('mvgr', 'mvgr-interview-panel-in-session', 'Interview panel in session', 'SHM interviewer seated beside a laptop during interviews', 2400, 1351),
      photo('mvgr', 'mvgr-technical-interview-round', 'Technical interview round', 'Technical interview round taking place beside a window', 2400, 1351),
      photo('mvgr', 'mvgr-candidate-interaction', 'Conversations with candidates', 'SHM team in conversation with candidates after interviews', 2400, 1351),
      photo('mvgr', 'mvgr-faculty-and-shm-team', 'With the placement faculty', 'SHM team members speaking with college faculty', 2400, 1351),
      photo('mvgr', 'mvgr-team-and-faculty-group-photo', 'Team and faculty group photo', 'Group photo of the SHM recruitment team with college faculty at the end of the drive', 1672, 941),
    ],
  },
  {
    id: 'sankethika',
    kind: 'campus' as const,
    label: 'Sankethika College',
    title: 'Cybersecurity Awareness Session',
    date: '30 Sep 2026',
    summary:
      'An interactive classroom session on cybersecurity fundamentals — what VAPT is, its assessment methodology, how VAPT compares with SOC, and a live Kali Linux walkthrough.',
    highlights: ['Cybersecurity basics', 'VAPT methodology', 'VAPT vs SOC', 'Kali Linux demo'],
    cover: 'sankethika-cybersecurity-workshop',
    coverPosition: '22% 45%',
    photos: [
      photo('sankethika', 'sankethika-vapt-methodology', 'VAPT assessment methodology', 'Speaker explaining the VAPT assessment methodology on the classroom display', 2400, 1800),
      photo('sankethika', 'sankethika-session-introduction', 'Session introduction', 'Faculty member introducing the cybersecurity session to students', 2400, 1800),
      photo('sankethika', 'sankethika-students-engaged', 'Students engaged', 'Students taking notes during the cybersecurity session', 2400, 1800),
      photo('sankethika', 'sankethika-what-is-cybersecurity', 'What is cybersecurity?', 'Speaker presenting the “What is Cybersecurity?” slide to the class', 1800, 2400),
      photo('sankethika', 'sankethika-cybersecurity-workshop', 'A full classroom', 'Speaker addressing a full classroom with faculty present', 2400, 1800),
      photo('sankethika', 'sankethika-vapt-overview', 'What is VAPT?', 'Speaker introducing Vulnerability Assessment and Penetration Testing', 2400, 1800),
      photo('sankethika', 'sankethika-vapt-vs-soc', 'VAPT vs SOC', 'Slide comparing VAPT and SOC as two sides of security', 2400, 1800),
      photo('sankethika', 'sankethika-kali-linux-demo', 'Live Kali Linux demo', 'Speaker demonstrating Kali Linux on the classroom display', 2400, 1800),
      photo('sankethika', 'sankethika-speaker-addressing-class', 'Interactive discussion', 'Speaker engaging students in discussion during the session', 2400, 1800),
      photo('sankethika', 'sankethika-students-audience', 'An attentive audience', 'Students attentively following the session', 2400, 1351),
    ],
  },
  {
    id: 'bits',
    kind: 'campus' as const,
    label: 'BITS Vizag',
    title: 'Exploring AI with IBM SkillsBuild',
    location: 'Visakhapatnam',
    summary:
      'SHM Technologies took part in a 3-day hands-on workshop on artificial intelligence with IBM SkillsBuild, organised by the Departments of Mechanical Engineering and Electronics & Communication Engineering at Baba Institute of Technology and Sciences — where our speaker was felicitated by the faculty.',
    highlights: ['3-day hands-on workshop', 'Artificial intelligence', 'IBM SkillsBuild', 'Faculty felicitation'],
    cover: 'bits-ai-workshop-speaker-felicitation',
    coverPosition: '50% 45%',
    photos: [
      photo('bits', 'bits-ai-workshop-speaker-felicitation', 'Speaker felicitation at the AI workshop', 'SHM Technologies speaker being felicitated with a shawl by BITS Vizag faculty in front of the "Exploring Artificial Intelligence with IBM SkillsBuild" workshop banner', 1448, 1086),
    ],
  },
  {
    id: 'vinayaka-chaturthi',
    kind: 'celebration' as const,
    label: 'Vinayaka Chaturthi',
    title: 'Vinayaka Chaturthi Celebration',
    date: '12 Sep 2026',
    location: 'SHM Office',
    summary:
      'The SHM team came together at the office to celebrate Vinayaka Chaturthi with a traditional pooja, aarti and blessings — marking new beginnings together.',
    highlights: ['Traditional pooja', 'Aarti', 'Team blessings'],
    cover: 'vinayaka-chaturthi-team-prayers',
    coverPosition: '40% 35%',
    photos: [
      photo('vinayaka-chaturthi', 'vinayaka-chaturthi-shrine-decoration', 'Decorating the shrine', 'Team members decorating the office shrine with marigolds and offering flowers to Lord Vinayaka', 1209, 1328),
      photo('vinayaka-chaturthi', 'vinayaka-chaturthi-pooja-offering', 'Pooja offering', 'Two SHM team members in traditional attire holding a pooja plate of flowers beside the office shrine', 1351, 2400),
      photo('vinayaka-chaturthi', 'vinayaka-chaturthi-team-prayers', 'Team prayers', 'SHM team gathered in prayer in front of the office shrine', 1920, 1080),
      photo('vinayaka-chaturthi', 'vinayaka-chaturthi-aarti-offering', 'Aarti offering', 'Team members in traditional attire performing aarti with a lit lamp at the office entrance', 1209, 1512),
      photo('vinayaka-chaturthi', 'vinayaka-chaturthi-team-blessings', 'Team blessings', 'Team members receiving blessings during the aarti', 2400, 1351),
      photo('vinayaka-chaturthi', 'vinayaka-chaturthi-aarti-at-entrance', 'Aarti at the entrance', 'Aarti being performed at the office entrance as the team looks on', 1351, 2400),
    ],
  },
].map((event) => ({
  ...event,
  photos: event.photos.map((p) => ({ ...p, tag: event.label, eventId: event.id })),
}));

export const ALL_GALLERY_PHOTOS: GalleryPhoto[] = GALLERY_EVENTS.flatMap((e) => e.photos);

/** Hand-picked highlights for the hero photo deck (mixed across events). */
const HIGHLIGHT_IDS = [
  'mvgr-team-and-faculty-group-photo',
  'sankethika-vapt-methodology',
  'mvgr-interview-panel-in-session',
  'sankethika-cybersecurity-workshop',
  'mvgr-shm-team-recruitment-banner',
  'sankethika-kali-linux-demo',
  'vinayaka-chaturthi-pooja-offering',
  'bits-ai-workshop-speaker-felicitation',
];

export const GALLERY_HIGHLIGHTS: GalleryPhoto[] = HIGHLIGHT_IDS
  .map((id) => ALL_GALLERY_PHOTOS.find((p) => p.id === id))
  .filter((p): p is GalleryPhoto => Boolean(p));
