// REVIEW: This file is the single source of truth for all visible portfolio copy and links.
export const site = {
  name: 'Reindel Andrada',
  monogram: 'RA', // REVIEW: Owner-approved fallback shown until the real portrait exists.
  title: 'Computer Science student',
  location: 'Taguig, Philippines',
  // REVIEW: Draft sentence from the supplied redesign brief; confirm wording before launch.
  sentence: "I'm a computer science student at TUP in Taguig. I build machine learning and app projects, and I'm studying AI security.",
  portrait: '/assets/me.jpg', // REVIEW: Use the supplied portrait automatically when it exists.
  portraitAlt: 'Portrait of Reindel Andrada', // REVIEW: Real portrait alt text; the UI keeps the monogram fallback when absent.
  ogImage: null, // TODO: add /assets/og.png when the image exists.
  email: 'reindelandrada@gmail.com',
  availability: null, // TODO: add a true availability sentence when one is supplied.
  resume: null, // TODO: add { label: 'Resume', url: '/assets/resume.pdf' } when the file exists.
  nav: [
    { id: 'home', label: 'Work', href: '#/' },
    { id: 'about', label: 'About', href: '#/about' },
    { id: 'contact', label: 'Contact', href: '#/contact' },
  ],
  accounts: [
    { platform: 'github', label: 'GitHub', url: 'https://github.com/Cyborg1644W', handle: 'Cyborg1644W' },
    { platform: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/reindelandrada', handle: 'reindelandrada' },
    { platform: 'leetcode', label: 'LeetCode', url: 'https://leetcode.com/u/Reindel', handle: 'Reindel' },
  ],
  // TODO: Add later only when supplied: kaggle, huggingface, instagram, facebook, x.
  footerLine: 'Reindel Andrada',
  copy: {
    skip: 'Skip to content',
    theme: 'Toggle colour theme',
    email: 'Email',
    copyEmail: 'Copy email address',
    copied: 'Email copied.',
    copyFailed: 'Select the email text to copy it manually.',
    getInTouch: 'Get in touch',
    chevron: '›',
    seeWork: 'See my work',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    resume: 'Resume',
    homeTitle: 'Selected work',
    viewProject: 'View project',
    homeProjectsLabel: 'Selected projects',
    backgroundTitle: 'Background',
    moreAboutMe: 'More about me',
    accountsTitle: 'Accounts',
    contactCloserTitle: 'Contact',
    opensInNewTab: 'opens in new tab',
    projectFallback: 'Project visual coming soon',
    portraitFallback: 'Portrait not supplied', // REVIEW: Honest fallback label for the owner-approved monogram.
    allProjects: 'All projects',
    backHome: 'Back to home',
    previousProject: 'Previous project',
    nextProject: 'Next project',
    problem: 'Problem',
    purpose: 'Purpose',
    solution: 'Solution',
    stack: 'Stack',
    technical: 'Technical details are coming in the next stage.',
    security: 'Security considerations are coming in the next stage.',
    aboutTitle: 'About',
    education: 'Education',
    certificates: 'Certificates',
    tools: 'Tools',
    whereStudy: 'Where I study',
    contactTitle: 'Contact',
    mapLoading: 'Loading the map…',
    loading: 'Loading view…',
    mapTitle: 'Where I study',
    mapLocations: 'University locations',
    mapRecenter: 'Recenter map on selected school',
    mapTilesUnavailable: 'Map tiles unavailable. Use the location link below.',
    mapOpenLocation: 'Open location in OpenStreetMap',
    routeHome: 'Home',
    routeProject: 'Project',
    routeAbout: 'About',
    routeContact: 'Contact',
  },
};

export const projects = [
  {
    slug: 'economind',
    initial: 'E',
    title: 'EconoMind',
    kind: 'web', // REVIEW: default kind from the redesign brief; confirm with supplied media.
    context: 'Machine learning · Bootcamp capstone, 2025',
    oneLiner: 'Forecasts Philippine household spending from socioeconomic data.',
    status: 'Bootcamp capstone · 2025',
    // REVIEW: Neutral placeholder until the real icon is supplied; no icon exists in public/assets yet.
    // TODO: Replace with the dominant colour from the supplied EconoMind icon when it exists.
    color: '#1F4FFF', // REVIEW: Restore the exact owner-reference project colour.
    onColor: '#FFFFFF',
    icon: null, // TODO: /assets/projects/economind/icon.png
    cover: null, // TODO: /assets/projects/economind/cover.png
    video: null,
    screens: [],
    gallery: [],
    links: {
      github: null, // TODO: add the project repository when supplied.
      demo: null, // TODO: add the live demo when supplied.
      playStore: null,
    },
    problem: 'Household spending data is complex. It can be difficult to see where everyday expenses are heading.',
    purpose: 'Turn Philippine socioeconomic data into a clearer picture of household expenditure trends.',
    solution: 'A forecasting tool that cleans economic data, reveals patterns, and predicts spending trends.',
    stack: ['Python', 'Data analytics', 'AI forecasting'],
    flow: ['Socioeconomic data', 'Cleaning', 'Visualization', 'Forecast model', 'Spending trends'],
    architecture: 'A Python data pipeline prepares and visualizes economic datasets before training a predictive model. Presented at the Uplift & Wells Fargo Data Bootcamp.',
    structures: 'Tabular socioeconomic datasets and model inputs. The source material does not specify the model family or exact libraries.',
    security: 'Security direction: validate data provenance and assess sensitive fields before expanding the dataset. No implemented security protocol is documented in this case study.',
  },
  {
    slug: 'pawi',
    initial: 'P',
    title: 'Pawi',
    kind: 'mobile', // REVIEW: default kind from the redesign brief; confirm with supplied media.
    context: 'Application development · Internal testing',
    oneLiner: 'An offline-first Android timer for students tracking focused study sessions.',
    status: 'Internal testing',
    // REVIEW: Neutral placeholder until the real icon is supplied; no icon exists in public/assets yet.
    // TODO: Replace with the dominant colour from the supplied Pawi icon when it exists.
    color: '#FF5A36', // REVIEW: Restore the exact owner-reference project colour.
    onColor: '#111111', // REVIEW: Restore the owner-reference dark text colour for this tile.
    icon: null, // TODO: /assets/projects/pawi/icon.png
    cover: null,
    video: null,
    screens: [], // TODO: add supplied phone screen paths.
    gallery: [],
    links: {
      github: null, // TODO: add the project repository when supplied.
      demo: null,
      playStore: null, // TODO: add the official store URL and badge when supplied.
    },
    problem: 'Study sessions need to be recorded reliably, even when there is no internet connection.',
    purpose: 'Help students build a study habit and understand how they spend their focus time.',
    solution: 'An offline-first Android timer that saves study sessions and turns them into useful statistics.',
    stack: ['Java', 'Android', 'Local database', 'Play Console'],
    flow: ['Study session', 'Timer logic', 'Local database', 'Statistics'],
    architecture: 'A local database stores sessions, historical statistics, and application state. Java timekeeping and data processing connect the timer to the offline data layer.',
    structures: 'Session records, historical statistics, and persisted application state. The database engine is not specified in the supplied material.',
    security: 'Reliability focus: background execution and concurrent processes are being tested to protect session continuity. Encryption and other security protocols are not documented.',
  },
  {
    slug: 'gesture-to-text',
    initial: 'G',
    title: 'From gesture to text',
    kind: 'vision', // REVIEW: default kind from the redesign brief; confirm with supplied media.
    context: 'Computer vision · Ongoing',
    oneLiner: 'Recognizes alphanumeric hand gestures and translates them into text.',
    status: 'Ongoing',
    // REVIEW: Neutral placeholder until the real icon is supplied; no icon exists in public/assets yet.
    // TODO: Replace with the dominant colour from the supplied From gesture to text icon when it exists.
    color: '#0FA37F', // REVIEW: Restore the exact owner-reference project colour.
    onColor: '#111111', // REVIEW: Restore the owner-reference dark text colour for this tile.
    icon: null, // TODO: /assets/projects/gesture-to-text/icon.png
    cover: null, // TODO: /assets/projects/gesture-to-text/cover.png
    video: null, // TODO: /assets/projects/gesture-to-text/demo.mp4
    screens: [],
    gallery: [],
    links: {
      github: null, // TODO: add the project repository when supplied.
      demo: null,
      playStore: null,
    },
    problem: 'Alphanumeric sign gestures are not understood by everyone, creating a communication barrier.',
    purpose: 'Explore how computer vision can make signed letters and numbers easier to understand.',
    solution: 'A live camera application that recognizes alphanumeric hand gestures and translates them into text.',
    stack: ['Python', 'OpenCV', 'MediaPipe'],
    flow: ['Camera', 'OpenCV', '21 hand landmarks', 'Spatial logic', 'Text'],
    architecture: 'OpenCV handles the live video input. MediaPipe maps 21 hand landmarks, and a custom finger-tracking algorithm applies spatial logic to distinguish gestures.',
    structures: 'Coordinate-based hand landmarks and spatial comparisons. This project recognizes alphanumeric gestures; it does not claim full sign-language translation.',
    security: 'Privacy direction: document camera permissions and frame retention before wider release. The supplied case study does not establish a storage or transmission policy.',
  },
];

export const about = {
  // REVIEW: Short first-person copy based only on the supplied profile and project material.
  paragraphs: [
    'I study computer science at the Technological University of the Philippines in Taguig.',
    'I work across machine learning, application development, and computer vision to understand how ideas become useful software.',
    'I am building a stronger foundation in mathematics, AI, and security one project at a time.',
  ],
  education: {
    school: 'Technological University of the Philippines',
    program: 'BS in Computer Science',
    years: '2025 — present',
    note: 'DOST-SEI Undergraduate Scholar · DataCamp Data x Engineering Pilipinas Scholar',
    scholarships: ['DOST-SEI Undergraduate Scholar', 'DataCamp Data x Engineering Pilipinas Scholar'],
    coordinates: [14.587079, 120.9844868],
  },
  tools: ['Python', 'C++', 'Java', 'Mathematics'],
};

export const education = [
  { id: 'tup', short: 'TUP', school: 'Technological University of the Philippines', program: 'BS in Computer Science', years: '2025 — present', coordinates: [14.587079, 120.9844868], note: 'DOST-SEI Undergraduate Scholar · DataCamp Data x Engineering Pilipinas Scholar' },
  { id: 'umak', short: 'UMak', school: 'University of Makati', program: 'Senior High School · STEM', years: '2023 — 2025', coordinates: [14.5633428, 121.0565387], note: 'Represented the university at NCR Math Whizz 2025, with a focus on Combinatorics.' },
];

export const certificates = [
  { title: 'CS50x', issuer: 'Harvard University · edX', year: 'In progress', url: null },
  { title: 'Python for Everybody', issuer: 'University of Michigan · Coursera', year: 'Mar 2026', url: null },
  { title: 'Cyber Security Fundamentals', issuer: 'IBM', year: 'Dec 2025', url: null },
  { title: 'Artificial Intelligence Fundamentals', issuer: 'IBM', year: 'Sep 2025', url: null },
  { title: 'Python for AI and Data', issuer: 'Wells Fargo & Uplift Code Camp', year: 'May 2025', url: null },
];
