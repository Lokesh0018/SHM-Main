/**
 * Gallery content: photos grouped by campus event.
 * Images live in /public/images/gallery/<event>/ as WebP — `<name>.webp` (up to 3840px wide, lightbox)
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

/**
 * Images are cached for a week under the same filename. When you replace a photo's
 * files, add or bump its entry here so browsers and the CDN fetch the new version.
 */
const PHOTO_VERSIONS: Record<string, number> = {
  'araku-team-cloud-view': 2,
  'bits-ai-workshop-speaker-felicitation': 2,
};

const photo = (
  event: string,
  name: string,
  caption: string,
  alt: string,
  width: number,
  height: number
): GalleryPhoto => {
  const v = PHOTO_VERSIONS[name] ? `?v=${PHOTO_VERSIONS[name]}` : '';
  return {
    id: name,
    image: `/images/gallery/${event}/${name}.webp${v}`,
    thumb: `/images/gallery/${event}/${name}-thumb.webp${v}`,
    caption,
    alt,
    width,
    height,
  };
};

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
      photo('bits', 'bits-ai-workshop-speaker-felicitation', 'Speaker felicitation at the AI workshop', 'SHM Technologies speaker being felicitated with a shawl by BITS Vizag faculty in front of the "Exploring Artificial Intelligence with IBM SkillsBuild" workshop banner', 1152, 864),
    ],
  },
  {
    id: 'lbrce',
    kind: 'campus' as const,
    label: 'LBRCE',
    title: 'SHM Technologies Campus Session',
    location: 'Mylavaram',
    summary:
      'A company presentation to a packed seminar hall at Lakireddy Bali Reddy College of Engineering — introducing SHM Technologies, our leadership and the work we do, followed by interaction with students.',
    highlights: ['Company presentation', 'Packed seminar hall', 'Student interaction'],
    cover: 'lbrce-campus-administrative-building',
    coverPosition: '50% 45%',
    photos: [
      photo('lbrce', 'lbrce-company-presentation', 'Company presentation', 'SHM speaker presenting the company leadership slide on stage beside the LBRCE lectern', 3840, 2160),
      photo('lbrce', 'lbrce-seminar-hall-audience', 'A packed seminar hall', 'Seminar hall at LBRCE filled with students attending the SHM session', 3840, 2160),
      photo('lbrce', 'lbrce-campus-administrative-building', 'LBRCE campus', 'Domed administrative building at Lakireddy Bali Reddy College of Engineering with the “I love LBRCE” sign in front', 3840, 2160),
      photo('lbrce', 'lbrce-shm-team-on-campus', 'SHM team on campus', 'Three SHM team members seated together on campus during the visit', 3840, 2160),
      photo('lbrce', 'lbrce-students-in-seminar-hall', 'Students in the hall', 'Students seated in the LBRCE seminar hall with an SHM team member standing at the front', 3840, 2160),
      photo('lbrce', 'lbrce-speaker-addressing-students', 'Addressing the students', 'SHM speaker addressing students from the stage at LBRCE', 3840, 2160),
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
  {
    id: 'araku',
    kind: 'celebration' as const,
    label: 'Araku Valley Trip',
    title: 'Team Trip to Araku Valley',
    location: 'Araku Valley',
    summary:
      'A team getaway to the hills of Araku Valley — views above a sea of clouds, time together on the hilltops and plenty of group photos to remember it by.',
    highlights: ['Team outing', 'Sea of clouds', 'Hilltop views'],
    cover: 'araku-sea-of-clouds-viewpoint',
    coverPosition: '50% 45%',
    photos: [
      photo('araku', 'araku-team-group-photo', 'Team group photo', 'SHM team group photo on a hilltop clearing in Araku Valley', 1672, 941),
      photo('araku', 'araku-team-cloud-view', 'Above the clouds', 'SHM team sitting on a rocky hilltop, waving, with a sea of clouds behind them', 1672, 941),
      photo('araku', 'araku-sea-of-clouds-viewpoint', 'Sea of clouds viewpoint', 'Team members seated on rocks looking out over a valley filled with clouds', 1672, 941),
      photo('araku', 'araku-team-selfie', 'Team selfie', 'Group selfie of SHM team members sitting together on a hilltop rock', 1672, 941),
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
  'lbrce-company-presentation',
  'araku-team-cloud-view',
];

export const GALLERY_HIGHLIGHTS: GalleryPhoto[] = HIGHLIGHT_IDS
  .map((id) => ALL_GALLERY_PHOTOS.find((p) => p.id === id))
  .filter((p): p is GalleryPhoto => Boolean(p));
