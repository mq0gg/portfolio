export interface Credit {
  role: string;
  evidence?: string;
  href?: string;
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
  photo?: { src?: string; alt: string; art?: 'moodly' | 'memory' | 'planner' };
  cap?: number; // maximum development (still-developing photos)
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
      { role: 'Design', evidence: 'Figma' },
      { role: 'Engineering', evidence: 'Repository', href: 'https://github.com/mukhaverse/Atelier' },
      { role: 'Testing', evidence: 'Test cases per sprint' },
    ],
    links: [
      { label: 'Visit Atelier', href: 'https://mukhaverse.github.io/Atelier/' },
      { label: 'Source code', href: 'https://github.com/mukhaverse/Atelier' },
    ],
    photo: { src: '/img/photos/atelier.webp', alt: 'A phone held over a table shows a landscape painting placed in the room through augmented reality.' },
  },
  {
    slug: 'sgs',
    title: 'SGS co-op',
    hour: 10,
    kind: 'experience',
    live: true,
    world: false,
    oneLiner:
      'On a real client project I worked from pre-initiation to handoff: stakeholder meetings, the BRD, the project charter and SOW, a Strapi CMS backend on Azure PostgreSQL, and the handoff documentation.',
    context: 'Software engineering and project management trainee, SGS IT Business Solutions',
    team: 'Co-op training, Saudi Ground Services',
    year: '2026',
    credits: [
      { role: 'Project management', evidence: 'Charter and SOW' },
      { role: 'Requirements', evidence: 'BRD' },
      { role: 'Engineering', evidence: 'Strapi CMS on Azure' },
      { role: 'Handoff', evidence: 'Developer README and user manual' },
    ],
    links: [],
    photo: { alt: 'A day planner of the co-op project, from pre-initiation to handoff.', art: 'planner' },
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
      { role: 'Design', evidence: 'Figma' },
      { role: 'Engineering', evidence: 'Repository', href: 'https://github.com/mukhaverse/Medixa' },
      { role: 'Testing', evidence: 'HTML validation, responsive checks' },
    ],
    links: [
      { label: 'Visit Medixa', href: 'https://medixa.onrender.com/' },
      { label: 'Source code', href: 'https://github.com/mukhaverse/Medixa' },
    ],
    photo: { src: '/img/photos/medixa.webp', alt: 'Medixa home page: a pill bottle spilling capsules beside the words "Know before you mix".' },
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
      { role: 'Design', evidence: 'Design document' },
      { role: 'Engineering', evidence: 'Repository', href: 'https://github.com/mq0gg/moodly' },
      { role: 'Testing', evidence: 'Test plan, unit tests' },
    ],
    links: [{ label: 'Source code', href: 'https://github.com/mq0gg/moodly' }],
    photo: { alt: 'Moodly: a quiz card in lavender with tangerine, mint and turquoise stripes.', art: 'moodly' },
  },
  {
    slug: 'seedsync',
    title: 'SeedSync',
    hour: 18.5,
    kind: 'compact',
    live: false,
    world: false,
    oneLiner:
      'A mobile app for greenhouse owners to watch temperature, humidity, soil moisture and light in real time, and control fans, pumps and windows remotely.',
    context: 'Human-computer interaction course project',
    team: 'Team of four',
    year: 'May 2025',
    credits: [
      { role: 'Requirements', evidence: 'Interviews and survey' },
      { role: 'Design', evidence: 'Figma prototype', href: 'https://www.figma.com/design/coRQ80n2HJ1Midos33r95y/SeedSync?node-id=0-1' },
    ],
    links: [{ label: 'Figma prototype', href: 'https://www.figma.com/design/coRQ80n2HJ1Midos33r95y/SeedSync?node-id=0-1' }],
  },
  {
    slug: 'push-your-limits',
    title: 'Push Your Limits',
    hour: 20.5,
    kind: 'compact',
    live: false,
    world: false,
    oneLiner:
      'A four-hour GitHub workshop I designed and delivered for Tuwaiq Club’s Programming Track, built as a game: eight missions, three boss battles, and a live site the attendees deploy themselves.',
    context: 'Tuwaiq Club, University of Jeddah, 19 October 2026',
    team: 'Solo',
    year: '2026',
    credits: [
      { role: 'Planning and content', evidence: 'Slides' },
      { role: 'Engineering', evidence: 'Workshop site', href: 'https://github.com/mq0gg/UJ_Tuwaiq_Github_Workshop' },
      { role: 'Delivery', evidence: 'Presented in person' },
    ],
    links: [{ label: 'Workshop repository', href: 'https://github.com/mq0gg/UJ_Tuwaiq_Github_Workshop' }],
  },
  {
    slug: 'gift-sites',
    title: 'Gift sites',
    hour: 22.5,
    kind: 'compact',
    live: false,
    world: false,
    oneLiner:
      'Four small websites made as graduation gifts, each built around one friend’s world: space, Formula 1, coffee and philosophy.',
    context: 'Personal',
    team: 'Solo',
    year: '2026',
    credits: [{ role: 'Design and engineering', evidence: 'Four single-page sites' }],
    links: [],
  },
  {
    slug: 'team-jeser',
    title: 'Absher × Tuwaiq hackathon',
    hour: 25,
    kind: 'compact',
    live: false,
    world: false,
    oneLiner: 'Finalist with Team Jeser, after passing the competitive rounds.',
    context: 'Hackathon, November to December 2025',
    team: 'Team Jeser',
    year: '2025',
    credits: [{ role: 'Project management, requirements, design, engineering, testing' }],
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
    links: [],
    photo: { alt: 'Memory tiles, still developing.', art: 'memory' },
    cap: 0.6,
  },
];

export const byHour = [...projects].sort((a, b) => a.hour - b.hour);
export const liveScenes = byHour.filter((p) => p.live);

export const person = {
  name: 'Marwa Haddadi',
  line: 'I take software from the first requirement to the shipped product: planning it, designing it and building it.',
  email: 'marwaahadaddi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/marwa-hadaddi-8767582b0',
  github: 'https://github.com/mq0gg',
  cv: '/cv/marwa-haddadi-cv.pdf',
};
