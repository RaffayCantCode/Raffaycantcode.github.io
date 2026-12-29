import ironKnuckleImg from '../assets/iron-knuckle.webp';
import ironKnuckleBgImg from '../assets/iron-knuckle-bg.webp';
import cinestream1Img from '../assets/cinestream1.webp';
import cinestream2Img from '../assets/cinestream2.webp';
import cinestream3Img from '../assets/cinestream3.webp';
import nerdvaultImg from '../assets/nerdvault.webp';
import zombieImg from '../assets/zombie-shooter.webp';
import zombieVid from '../assets/zombie-gameplay.mp4';
import courseImg from '../assets/course_registration.webp';
import smartwriteImg from '../assets/smartwrite.webp';
import zoltrakImg from '../assets/zoltrak.webp';

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'game', label: 'Games' },
  { id: 'web', label: 'Web' },
  { id: 'ai', label: 'AI & Tools' },
];

export const categoryLabels = {
  game: 'Game Development',
  web: 'Web & Full-Stack',
  ai: 'AI & Tools',
};

export const projects = [
  {
    id: 'iron-knuckle',
    isNew: true,
    category: 'game',
    year: '2026',
    status: 'Playable on itch.io',
    title: 'Iron Knuckle: Debt Collector',
    type: 'Unity 6 · Street Boxing Brawler',
    image: ironKnuckleImg,
    backdrop: ironKnuckleBgImg,
    extraImages: [ironKnuckleImg, ironKnuckleBgImg],
    shortDescription:
      'A fast, stylized street boxing game built in Unity 6 for mobile and browser — featuring three stances, five escalating chapters, boss fights, and a Fight Shop upgrade loop.',
    description:
      'Iron Knuckle: Debt Collector is a colourful top-down street boxing game built in Unity 6 (URP) for portrait mobile, Windows, and HTML5 browser play. Move with one thumb or WASD while your boxer throws punches automatically, switching between Jab, Hook, and Uppercut to handle different enemy types across five chapters.',
    details: {
      summary: [
        'Built as a full game loop from menu to credits: fight across five turfs — Back Alley, Underground Gym, Parking Garage, Nightclub VIP, and Penthouse — unlocking Fog-of-War wave rooms, grabbing keycards, and facing a 1v1 boss at the end of every chapter.',
        'Cash earned during runs goes into a ScriptableObject-driven Fight Shop where upgrading Punch Power visually evolves your boxer across three tiers, from street tape wraps to iron brass knuckles to champion gold.',
      ],
      highlight:
        'Shipped with async scene loading across 6 Unity scenes, object pooling for VFX and loot, dual-redundant saves (JSON + PlayerPrefs), and a procedural audio system.',
    },
    highlights: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Campaign', value: '5 Chapters · 6 Scenes' },
      { label: 'Systems', value: '3 Stances + Perks' },
      { label: 'Platforms', value: 'WebGL · Android · PC' },
    ],
    contributions: [
      'Built top-down auto-boxing gameplay with three switchable stances (Jab, Hook, Uppercut) and in-run roguelite perk drafts.',
      'Created five sequentially unlocked chapters with async scene loading, Fog-of-War wave doors, keycard side rooms, checkpoints, explosive barrels, and 1v1 bosses.',
      'Designed a ScriptableObject Fight Shop with exponential upgrade scaling and 3-tier visual glove progression.',
      'Implemented dual-redundant saves (JSON + PlayerPrefs), ObjectPool<T> recycling for effects and pickups, and a procedural soundtrack with 23 synthesized SFX.',
    ],
    controls: [
      { action: 'Move', input: 'Virtual joystick · WASD / Arrow keys' },
      { action: 'Switch stance', input: 'Tap Jab / Hook / Upper · 1 / 2 / 3' },
      { action: 'Pick augment', input: 'Tap perk card · 1 / 2 / 3' },
      { action: 'Pause / Retry', input: 'Esc or P · R' },
    ],
    tags: ['Unity 6', 'C#', 'URP', 'HLSL', 'WebGL'],
    links: [
      { text: 'Play on itch.io', url: 'https://ranco101.itch.io/iron-knuckle', primary: true, kind: 'play' },
      { text: 'View Repository', url: 'https://github.com/RaffayCantCode/Iron-Knuckle', primary: false, kind: 'github' },
    ],
  },
  {
    id: 'zombie-shooter',
    category: 'game',
    year: '2025',
    status: 'UE5 Prototype',
    title: 'Nakht der Un Utoten',
    type: 'Unreal Engine 5 · Zombie Survival FPS',
    image: zombieImg,
    imageFit: 'cover',
    video: zombieVid,
    videoSpeed: 3.0,
    shortDescription:
      'A zombie survival prototype built in Unreal Engine 5 — featuring a custom-designed map, pursuing enemy AI, and core FPS survival mechanics.',
    description:
      'A zombie survival prototype built in Unreal Engine with enemy behavior, health mechanics, level flow, and player interactions. Created for my Game Design Principles course.',
    details: {
      summary: [
        "Developed for the Game Design Principles course, 'Nakht der Un Utoten' was my deep dive into Unreal Engine 5 — focusing on level architecture, enemy AI, and game feel.",
      ],
      highlight:
        "I crafted the game map for flow and tension, and coded the AI driving the zombies' pursuit and attack behaviors.",
    },
    contributions: [
      'Designed and built the entire game map in Unreal Engine 5.',
      'Programmed the AI behavior that drives zombie pursuit and attacks.',
      'Implemented core FPS gameplay mechanics and player feedback loops.',
    ],
    tags: ['Unreal Engine 5', 'C++', 'Gameplay Systems', 'AI'],
    links: [
      {
        text: 'Videos & Documentation',
        url: 'https://drive.google.com/drive/u/0/folders/1bL4pwMdt9cHrfYgn4VeDagw4dz4mYtwg',
        primary: true,
        kind: 'docs',
      },
    ],
  },
  {
    id: 'nerdvault',
    category: 'web',
    year: '2025',
    status: 'Live Site',
    title: 'NerdVault Media Platform',
    type: 'Full-Stack Web Platform',
    image: nerdvaultImg,
    imageFit: 'cover',
    shortDescription:
      'A media discovery platform for movies, TV shows, anime, and manga — with search, watchlists, trending feeds, and personalized browsing.',
    description:
      'A media discovery platform for movies, TV shows, anime, and manga with search, watchlists, trending content, and personalized browsing. Built as a personal passion project outside coursework.',
    details: {
      summary: [
        'NerdVault is a personal passion project built to make finding details on movies, TV shows, anime, and manga fast and enjoyable in one unified interface.',
      ],
      highlight:
        'Challenged me to master third-party API integration and optimize UI responsiveness for dynamic media catalogs.',
    },
    contributions: [
      'Built responsive discovery and detail views for entertainment content.',
      'Implemented watchlists, search flows, and user-focused browsing features.',
      'Improved performance and interface responsiveness for a smoother experience.',
    ],
    tags: ['JavaScript', 'API Integration', 'Responsive UI'],
    links: [
      { text: 'Open Live Site', url: 'https://nerdvault.site', primary: true, kind: 'live' },
      { text: 'View Repository', url: 'https://github.com/RaffayCantCode/Nerd-Vault', primary: false, kind: 'github' },
    ],
  },
  {
    id: 'cinestream',
    category: 'web',
    year: '2025',
    status: 'Live Site',
    title: 'CineStream',
    type: 'Decentralized Media Aggregator',
    image: cinestream1Img,
    imageFit: 'cover',
    extraImages: [cinestream1Img, cinestream2Img, cinestream3Img],
    shortDescription:
      'A fast, ad-free streaming interface that scrapes and indexes open-source media links for movies, TV shows, and anime.',
    description:
      'CineStream is a decentralized media aggregator that scrapes and indexes open-source streaming links, giving users a seamless, ad-free interface to discover and watch global entertainment.',
    details: {
      summary: [
        'CineStream solves the fragmentation of open-source media. I designed the architecture to fetch, parse, and serve streams inside a clean, distraction-free interface.',
      ],
      highlight:
        'Combines dynamic web scraping and API aggregation into a single search engine and custom player for decentralized video.',
    },
    contributions: [
      'Engineered a dynamic scraper to parse and aggregate video links from decentralized open-source servers.',
      'Designed a sleek streaming interface for effortless content discovery.',
      'Built custom video player integrations to support open-source streaming protocols.',
    ],
    tags: ['React', 'API Integration', 'Web Scraping', 'Video Streaming'],
    links: [
      { text: 'Open Live Site', url: 'https://cine-stream.site/', primary: true, kind: 'live' },
      { text: 'View Repository', url: 'https://github.com/RaffayCantCode/Cine-Stream', primary: false, kind: 'github' },
    ],
  },
  {
    id: 'zoltrak-tournament',
    category: 'web',
    year: '2025',
    status: 'Live Site',
    title: 'Zoltrak Tournament',
    type: 'Tournament & Bracket Platform',
    image: zoltrakImg,
    imageFit: 'cover',
    shortDescription:
      'A gaming tournament website with bracket management and player registration — designed and developed solo.',
    description: 'A comprehensive tournament organization platform created solo for my Web Application course.',
    details: {
      summary: [
        'Zoltrak Tournament was built completely solo for my Web Application course, covering both visual design and interactive bracket functionality.',
      ],
      highlight:
        'Owned the entire stack from initial gaming-focused concept through bracket logic and registration flows.',
    },
    contributions: [
      'Designed and developed the entire application solo.',
      'Implemented a clean, gaming-focused user interface.',
      'Built tournament bracket logic and player registration systems.',
    ],
    tags: ['React', 'Web App', 'UI/UX', 'Solo Project'],
    links: [
      { text: 'Visit Live Site', url: 'https://zoltraktournament.netlify.app/', primary: true, kind: 'live' },
    ],
  },
  {
    id: 'course-registration',
    category: 'web',
    year: '2025',
    status: 'Full-Stack SQL',
    title: 'Course Registration System',
    type: 'Database-Backed Web Application',
    image: courseImg,
    imageFit: 'contain',
    shortDescription:
      'A university registration platform with student and admin dashboards, authentication, enrollment management, waitlists, and filtering.',
    description:
      'A university course registration platform with student and admin dashboards, authentication, enrollment management, waitlists, and filtering.',
    details: {
      summary: [
        'Built to handle concurrent course enrollments and strict academic constraints with reliable data retrieval for both students and instructors.',
      ],
      highlight: 'Built both the complete frontend website and the underlying MySQL schema and queries for student and teacher portals.',
    },
    contributions: [
      'Created the entire website frontend and user interface.',
      'Designed the SQL database architecture and queries for student and teacher portals.',
      'Built course filtering, enrollment, and waitlist workflows.',
    ],
    tags: ['SQL', 'MySQL', 'Authentication', 'Full Stack'],
    links: [
      {
        text: 'See Project Details',
        url: 'https://drive.google.com/drive/folders/1V8VI07qtOlmctbhiHLZIsTtu9eLaUB6m?usp=sharing',
        primary: true,
        kind: 'docs',
      },
    ],
  },
  {
    id: 'smartwrite',
    category: 'ai',
    year: '2024',
    status: 'Open Source',
    title: 'SmartWrite AI Assistant',
    type: 'Desktop Application · Python',
    image: smartwriteImg,
    imageFit: 'contain',
    shortDescription:
      'A lightweight desktop writing assistant with typo detection, grammar correction, and suggestions that learn from your edits.',
    description:
      'A desktop assistant for real-time writing improvement with typo detection, grammar correction, and short writing suggestions.',
    details: {
      summary: [
        'SmartWrite was an exploration into practical, lightweight AI — built on an efficient ruleset rather than heavy cloud models so it runs cleanly alongside any desktop app.',
      ],
      highlight:
        'Detects user overrides and learns from corrections to continuously refine future suggestions.',
    },
    contributions: [
      'Created a ruleset for real-time typo and grammar detection.',
      'Implemented a learning mechanism where the assistant improves from user corrections.',
      'Designed a lightweight desktop UI that works alongside other software.',
    ],
    tags: ['Python', 'AI Tools', 'Desktop UI'],
    links: [
      { text: 'View Repository', url: 'https://github.com/RaffayCantCode/SmartWrite-AI-', primary: true, kind: 'github' },
    ],
  },
].map((p, i) => ({ ...p, index: String(i + 1).padStart(2, '0') }));
