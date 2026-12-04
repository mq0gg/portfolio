export interface Credit {
  role: string;
  evidence?: string;
  href?: string;
}

export type ArtKind = 'moodly' | 'memory' | 'planner' | 'bridge';

export interface Shot {
  src?: string; // image in /public
  art?: ArtKind; // or a code-built window
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  hour: number; // story hour (may exceed 24 after midnight)
  kind: 'world' | 'compact' | 'experience' | 'developing';
  live: boolean; // has a scene on the day page now
  world: boolean; // has its own world page
  oneLiner: string;
  context: string;
  team: string;
  year: string;
  credits: Credit[];
  links: { label: string; href: string }[];
  photos: Shot[];
  cap?: number; // maximum development (still-developing photos)
  done?: string; // caption once fully developed (default: Shipped)
  stack?: string[];
}

export const projects: Project[] = [
  {
    slug: 'atelier',
    title: 'Atelier',
    hour: 8,
    kind: 'world',
    live: true,
    world: true,
    oneLiner:
      'An art marketplace where artisans show and sell their work, take commissions, and let buyers see a piece in their own room with augmented reality.',
    context: 'Course project, Software Engineering, University of Jeddah',
    team: 'Team of five, three Scrum sprints',
    year: 'December 2025',
    stack: ['Node.js', 'Express', 'MongoDB', 'AR.js', 'A-Frame', 'JWT', 'Nodemailer', 'Render'],
    credits: [
      { role: 'Project management', evidence: 'Sprint plans' },
      { role: 'Requirements', evidence: 'Backlog and use cases' },
      { role: 'UI/UX design', evidence: 'Figma' },
      { role: 'Engineering', evidence: 'Repository', href: 'https://github.com/mukhaverse/Atelier' },
      { role: 'Testing', evidence: 'Test cases per sprint' },
    ],
    photos: [
      { src: '/img/photos/atelier-2.webp', alt: 'Atelier splash screen: Where passion becomes possession.' },
      { src: '/img/photos/atelier-1.webp', alt: 'Atelier in augmented reality: a landscape painting placed on a real wall, seen through a tablet browser.' },
      { src: '/img/photos/atelier-3.webp', alt: 'Atelier home page on desktop: a dark gallery of collections.' },
      { src: '/img/photos/atelier-4.webp', alt: 'A product page on a phone with the button Show the product in your reality.' },
    ],
    links: [
      { label: 'Visit Atelier', href: 'https://mukhaverse.github.io/Atelier/' },
      { label: 'Source code', href: 'https://github.com/mukhaverse/Atelier' },
    ],
  },
  {
    slug: 'sgs',
    title: 'SGS co-op',
    hour: 10,
    done: 'Completed',
    kind: 'experience',
    live: true,
    world: true,
    oneLiner:
      'On a real client project I worked from pre-initiation to handoff: stakeholder meetings, the BRD, the project charter and SOW, a Strapi CMS backend on Azure PostgreSQL, and the handoff documentation.',
    context: 'Software engineering and project management trainee, SGS IT Business Solutions',
    team: 'Co-op training, Saudi Ground Services',
    year: '2026',
    credits: [
      { role: 'Project management', evidence: 'Charter and SOW' },
      { role: 'Requirements', evidence: 'BRD' },
      { role: 'UI/UX design', evidence: 'Figma' },
      { role: 'Engineering', evidence: 'Strapi CMS on Azure' },
      { role: 'Handoff', evidence: 'Developer README and user manual' },
    ],
    photos: [
      { src: '/img/photos/sgs-3.webp', alt: 'Certificate of completion of cooperative training from Saudi Ground Services, 5 October 2026.' },
      { src: '/img/photos/sgs-1.webp', alt: 'My SGS staff badge, Information Technology, with a Code On sticker.' },
      { src: '/img/photos/sgs-2.webp', alt: 'My desk at SGS: the landing page design open in Figma on a laptop and a large screen.' },
      { art: 'planner', alt: 'A day planner of the co-op project, from pre-initiation to handoff.' },
    ],
    links: [],
  },
  {
    slug: 'medixa',
    title: 'Medixa',
    hour: 12,
    kind: 'world',
    live: true,
    world: true,
    oneLiner:
      'Checks how your medicines interact before you take them, explains the result in plain language, suggests a dosing schedule, and puts a pharmacist one message away.',
    context: 'Web development course project. Best Project certificate, Software Engineering Department',
    team: 'Team of three',
    year: '2026',
    stack: ['Node.js', 'Express', 'MySQL', 'Socket.IO', 'Three.js', 'GSAP', 'RxNorm', 'OpenFDA'],
    credits: [
      { role: 'Project management', evidence: 'Trello board' },
      { role: 'Requirements', evidence: 'Feature specs' },
      { role: 'UI/UX design', evidence: 'Figma' },
      { role: 'Engineering', evidence: 'Repository', href: 'https://github.com/mukhaverse/Medixa' },
      { role: 'Testing', evidence: 'HTML validation, responsive checks' },
    ],
    photos: [
      { src: '/img/photos/medixa-1.webp', alt: 'Medixa home page: a pill bottle spilling capsules beside the words Know before you mix.' },
      { src: '/img/photos/medixa-2.webp', alt: 'Interaction results with severity, description and management.' },
      { src: '/img/photos/medixa-3.webp', alt: 'A suggested schedule spacing two medicines through the day.' },
      { src: '/img/photos/medixa-4.webp', alt: 'The drug interaction checker form.' },
    ],
    links: [
      { label: 'Visit Medixa', href: 'https://medixa.onrender.com/' },
      { label: 'Source code', href: 'https://github.com/mukhaverse/Medixa' },
    ],
  },
  {
    slug: 'moodly',
    title: 'Moodly',
    hour: 16.5,
    kind: 'world',
    live: true,
    world: true,
    oneLiner:
      'A free drink-recipe stand that matches a short mood quiz to coffee, matcha and fresh drinks, run on my own as a complete project lifecycle.',
    context: 'Personal project',
    team: 'Solo, start to finish',
    year: '2026',
    stack: ['Strapi v5', 'TypeScript', 'PostgreSQL', 'Docker Compose', 'React', 'Vite', 'GitHub Actions'],
    credits: [
      { role: 'Project management', evidence: 'Charter, SOW, WBS, release plan' },
      { role: 'Requirements', evidence: 'PRD' },
      { role: 'UI/UX design', evidence: 'Design document' },
      { role: 'Engineering', evidence: 'Repository', href: 'https://github.com/mq0gg/moodly' },
      { role: 'Testing', evidence: 'Test plan, unit tests' },
    ],
    photos: [
      { art: 'moodly', alt: 'Moodly: a quiz card in lavender with tangerine, mint and turquoise stripes.' },
      { src: '/img/photos/moodly-2.webp', alt: 'Moodly architecture diagram.' },
      { src: '/img/photos/moodly-3.webp', alt: 'Moodly data model.' },
      { src: '/img/photos/moodly-4.webp', alt: 'Sequence diagram of the quiz matching flow.' },
    ],
    links: [{ label: 'Source code', href: 'https://github.com/mq0gg/moodly' }],
  },
  {
    slug: 'seedsync',
    title: 'SeedSync',
    hour: 18.5,
    kind: 'compact',
    live: true,
    world: true,
    oneLiner:
      'A mobile app for greenhouse owners to watch temperature, humidity, soil moisture and light in real time, and control fans, pumps and windows remotely.',
    context: 'Human-computer interaction course project',
    team: 'Team of four',
    year: 'May 2025',
    credits: [
      { role: 'Requirements', evidence: 'Interviews and survey' },
      { role: 'UI/UX design', evidence: 'Figma prototype', href: 'https://www.figma.com/design/coRQ80n2HJ1Midos33r95y/SeedSync?node-id=0-1' },
    ],
    photos: [
      { src: '/img/photos/seedsync-1.webp', alt: 'Adding a greenhouse in three steps: type, size and sun orientation.' },
      { src: '/img/photos/seedsync-5.webp', alt: 'Our SeedSync poster: what the app does, the home screen, and how data flows from the sensors to the app and back to the motors.' },
      { src: '/img/photos/seedsync-2.webp', alt: 'SeedSync notifications: rainfall forecast, soil moisture and temperature alerts.' },
      { src: '/img/photos/seedsync-4.webp', alt: 'Low-fidelity sketches of the add-greenhouse flow.' },
    ],
    links: [{ label: 'Figma prototype', href: 'https://www.figma.com/design/coRQ80n2HJ1Midos33r95y/SeedSync?node-id=0-1' }],
  },
  {
    slug: 'push-your-limits',
    title: 'Push Your Limits',
    hour: 20.5,
    kind: 'compact',
    live: true,
    world: true,
    oneLiner:
      'A four-hour GitHub workshop I designed and delivered for Tuwaiq Club’s Programming Track, built as a game: eight missions, three boss battles, and a live site the attendees deploy themselves.',
    context: 'Tuwaiq Club, University of Jeddah, 19 October 2026',
    team: 'Solo',
    year: '2026',
    credits: [
      { role: 'Planning and content', evidence: 'Slides and a 240-minute timeline' },
      { role: 'UI/UX design', evidence: 'Game HUD site' },
      { role: 'Engineering', evidence: 'Workshop site', href: 'https://github.com/mq0gg/UJ_Tuwaiq_Github_Workshop' },
      { role: 'Delivery', evidence: 'Presented in person' },
    ],
    photos: [
      { src: '/img/photos/pyl-1.webp', alt: 'Me presenting the GitHub workshop in front of the slides.' },
      { src: '/img/photos/pyl-4.webp', alt: 'Tuwaiq Club certificate of appreciation for delivering the Push Your Limits workshop.' },
      { src: '/img/photos/pyl-2.webp', alt: 'Receiving the certificate with club members after the workshop.' },
      { src: '/img/photos/pyl-3.webp', alt: 'Explaining a step to attendees during the workshop.' },
    ],
    links: [{ label: 'Workshop repository', href: 'https://github.com/mq0gg/UJ_Tuwaiq_Github_Workshop' }],
  },
  {
    slug: 'gift-sites',
    title: 'Gift sites',
    hour: 22.5,
    done: 'Gifted',
    kind: 'compact',
    live: true,
    world: true,
    oneLiner:
      'Four small websites made as graduation gifts, each built around one friend’s world: space, Formula 1, coffee and philosophy.',
    context: 'Personal',
    team: 'Solo',
    year: '2026',
    credits: [{ role: 'UI/UX design', evidence: 'Four themes, one per friend' },
      { role: 'Engineering', evidence: 'Four single-page sites' }],
    photos: [
      { src: '/img/photos/gifts-1.webp', alt: 'A space-themed gift site under a field of stars.' },
      { src: '/img/photos/gifts-2.webp', alt: 'A Formula 1 gift site in Ferrari red.' },
      { src: '/img/photos/gifts-3.webp', alt: 'A coffee gift site: For you, with love and a lot of coffee.' },
      { src: '/img/photos/gifts-4.webp', alt: 'A philosophy quotes gift site: Echoes of the Wise.' },
    ],
    links: [],
  },
  {
    slug: 'team-jeser',
    title: 'Absher × Tuwaiq hackathon',
    hour: 25,
    done: 'Finalist',
    kind: 'compact',
    live: true,
    world: true,
    oneLiner:
      'Team Jeser’s idea: an Absher service that lets families send money to a relative in prison from anywhere, without a trip to the bank. We reached the final.',
    context: 'Hackathon, November to December 2025. Absher services development track',
    team: 'Team Jeser, five of us',
    year: '2025',
    credits: [
      { role: 'Project management', evidence: 'Plan and pitch, through to the final' },
      { role: 'Requirements', evidence: 'Interviews with families, bank staff and the prisons administration' },
      { role: 'UI/UX design', evidence: 'Figma prototype' },
      { role: 'Engineering', evidence: 'MVP web app in HTML, CSS and JavaScript' },
      { role: 'Testing', evidence: 'Prototype test with families' },
    ],
    photos: [
      { src: '/img/photos/jeser-3.webp', alt: 'The Absher × Tuwaiq hackathon welcome banner under a cloudy sky.' },
      { src: '/img/photos/jeser-1.webp', alt: 'The hackathon countdown screen, one day and 23 hours left, with the partners’ logos.' },
      { src: '/img/photos/jeser-4.webp', alt: 'Three prototype screens: choose an instant or scheduled deposit, pick an amount, and the deposit confirmed.' },
      { src: '/img/photos/jeser-2.webp', alt: 'Participant badges held over our opening slide: Team Jeser, Absher services development track.' },
    ],
    links: [],
  },
  {
    slug: 'adaptive-reminiscence',
    title: 'Adaptive Reminiscence',
    hour: 28,
    kind: 'developing',
    live: true,
    world: false,
    oneLiner:
      'A platform that learns from a person’s facial reactions which of their own memories move them most, and shows those more often, to support reminiscence therapy for people with cognitive impairment.',
    context: 'Graduation project, in development. An AI agent is planned for the second semester',
    team: 'Team of five. I am the Scrum Master',
    year: '2026–27',
    stack: ['Flutter', 'FastAPI', 'TensorFlow Lite'],
    credits: [
      { role: 'Project management', evidence: 'Scrum Master, Jira' },
      { role: 'Research', evidence: 'Systematic review' },
      { role: 'Requirements', evidence: 'Use cases and specifications' },
      { role: 'Backend', evidence: 'FastAPI' },
      { role: 'Frontend', evidence: 'Flutter' },
      { role: 'Testing', evidence: 'API tests' },
    ],
    photos: [
      { art: 'memory', alt: 'Memory tiles, still developing.' },
      { src: '/img/photos/ar-2.webp', alt: 'The project colour palette: deep violet, lavender, warm peach.' },
      { src: '/img/photos/ar-3.webp', alt: 'The project plan as a Gantt chart, from proposal to the final presentation.' },
    ],
    links: [],
    cap: 0.6,
  },
];

export const byHour = [...projects].sort((a, b) => a.hour - b.hour);
export const liveScenes = byHour.filter((p) => p.live);
export const cover = (p: Project) => p.photos[0];

export const person = {
  name: 'Marwa Haddadi',
  line: 'I take software from the first requirement to the shipped product: planning it, designing it and building it.',
  email: 'marwaahadaddi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/marwa-hadaddi-8767582b0',
  github: 'https://github.com/mq0gg',
  cv: '/cv/marwa-haddadi-cv.pdf',
};
