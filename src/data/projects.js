import ironKnuckleImg from '../assets/iron-knuckle.webp';
import ironKnuckleBgImg from '../assets/iron-knuckle-bg.webp';
import cinestreamHomeImg from '../assets/cinestream/home.webp';
import cinestreamMoviesImg from '../assets/cinestream/movies.webp';
import cinestreamAnimeImg from '../assets/cinestream/anime.webp';
import cinestreamMangaImg from '../assets/cinestream/manga.webp';
import cinestreamDetailsImg from '../assets/cinestream/details.webp';
import cinestreamLogoImg from '../assets/cinestream/logo.svg';
import nerdvaultImg from '../assets/nerdvault.webp';
import zombieImg from '../assets/zombie-shooter.webp';
import zombieVid from '../assets/zombie-gameplay.mp4';
import courseImg from '../assets/course_registration.webp';
import smartwriteImg from '../assets/smartwrite.webp';
import zoltrakImg from '../assets/zoltrak.webp';
import rikoChatGif from '../assets/riko/riko-chat-demo.gif';
import rikoMenuGif from '../assets/riko/riko-menu-demo.gif';
import rikoWorldGif from '../assets/riko/riko-world-demo.gif';
import rikoLogoImg from '../assets/riko/riko-logo.png';
import smartCheckerTriageImg from '../assets/smart-checker-triage.svg';
import smartCheckerDiffImg from '../assets/smart-checker-diff.svg';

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

export const cartridgeTypes = {
  game: { code: 'ARCADE ROM', tone: 'primary' },
  ai: { code: 'AI CORE', tone: 'secondary' },
  web: { code: 'NET-LINK', tone: 'tertiary' },
};

export const projects = [
  {
    id: 'riko-ai',
    isNew: true,
    inDevelopment: true,
    featured: true,
    category: 'ai',
    year: '2026 – Present',
    status: 'Open Source · v1.2.0',
    title: 'Riko AI',
    type: 'Godot 4.8 · Local AI Companion & RAG Workbench',
    image: rikoChatGif,
    logo: rikoLogoImg,
    pixelArt: true,
    imageFit: 'cover',
    extraImages: [
      {
        src: rikoChatGif,
        caption:
          "Toss-a-Note Dialogue — type anywhere to arc a sparkling note into Riko's room and get live RPG-bubble replies.",
      },
      {
        src: rikoMenuGif,
        caption:
          'Cozy Pixel-Art Launcher — resumable local model downloader, Ollama/GGUF switcher, and zero-setup startup.',
      },
      {
        src: rikoWorldGif,
        caption:
          'Living Room Day/Night Cycle — real-time transitions from morning sunbeams through golden evening to a starry night.',
      },
    ],
    shortDescription:
      'A cozy, 100% local open-source AI companion living in his own pixel-art home — and a private local AI & RAG workbench underneath. Feed him PDFs, docs, and manga, chat offline, or swap in any local GGUF/Ollama model.',
    description:
      'Riko AI is a tiny, open-source desktop companion who lives his own life inside a cozy top-down pixel-art room — a stylized 3D Blender chibi blended into 2D pixel art in Godot 4.8. On the surface he is a chill digital roommate; underneath he is a private, fully offline AI workbench where you can feed documents, build persistent memory, and drop in any local model.',
    details: {
      summary: [
        'When you are not chatting, Riko wanders, gazes out his window, checks his plants, reads in his armchair, doodles at his desk, and climbs into bed when he gets sleepy. Start typing anywhere and press Enter — your message arcs across the room as a parchment note, and he replies in paginated RPG speech bubbles with retro voice chirps. You can even pick him up and playfully toss him around his room.',
        'Under the hood, a Python + FastAPI brain runs Llama 3.2 3B (4-bit) through Ollama/GGUF with automatic Vulkan GPU / CPU fallback. A living bookshelf ingests .pdf, .docx, .md, .txt, .cbz, and manga folders into a SQLite FTS5 RAG index, with local OCR and optional local vision models — and Riko reads at his own pace, so no spoilers.',
      ],
      highlight:
        'Actively developed — built for low-end PCs via Godot GL Compatibility at 30 FPS (8 FPS when unfocused), 8-bit KV caching, resumable parallel model downloads, and zero cloud accounts or tracking.',
    },
    highlights: [
      { label: 'Engine', value: 'Godot 4.8 · Blender' },
      { label: 'AI Runtime', value: 'Ollama · GGUF · Llama 3.2' },
      { label: 'Knowledge', value: 'SQLite FTS5 RAG + OCR/Vision' },
      { label: 'Privacy', value: '100% Local & Offline (MIT)' },
    ],
    contributions: [
      'Built a cozy top-down pixel-art life-sim in Godot 4.8 blending a 3D Blender chibi with 2D pixel art, autonomous room behaviours, grab-and-toss physics, and an independent day/night cycle with a real-time day counter.',
      'Engineered a local Python/FastAPI AI backend powered by Ollama/GGUF with 8-bit KV caching, Vulkan/CPU fallback, and a resumable parallel model downloader for a zero-setup first run.',
      'Implemented a living-bookshelf RAG pipeline on SQLite FTS5 supporting drag-and-drop PDF, DOCX, Markdown, TXT, CBZ, and manga folders with gradual reading state and optional local vision models (qwen2.5vl, moondream).',
      'Designed a strict local-first privacy architecture — memory, knowledge indexes, and config live in Documents\\Riko AI — with one-click Windows ZIP release packaging.',
    ],
    controls: [
      { action: 'Toss a note', input: 'Type anywhere + Enter' },
      { action: 'Pick up / toss Riko', input: 'Hover + click & hold / flick' },
      { action: 'Add books / manga', input: 'Click bookshelf · drag & drop files' },
      { action: 'Inspect a book', input: 'Hover over any book spine' },
      { action: 'Record / Zoom / Private / Time', input: 'F2 · F3 · F4 · F5' },
    ],
    tags: ['Godot 4.8', 'GDScript', 'Python', 'FastAPI', 'Ollama / GGUF', 'SQLite RAG', 'Blender'],
    links: [
      {
        text: 'Download v1.2.0 (Windows)',
        url: 'https://github.com/RaffayCantCode/Riko-AI/releases/latest',
        primary: true,
        kind: 'download',
      },
      { text: 'View Repository', url: 'https://github.com/RaffayCantCode/Riko-AI', primary: false, kind: 'github' },
    ],
  },
  {
    id: 'iron-knuckle',
    featured: true,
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
    tags: ['Unreal Engine 5', 'C++', 'Gameplay Systems', 'Game AI'],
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
    id: 'cinestream',
    inDevelopment: true,
    featured: true,
    category: 'web',
    year: '2025 – Present',
    status: 'Live PWA · AGPL-3.0',
    title: 'CineStream',
    type: 'Next.js 15 · Edge Media Discovery & Aggregator UI',
    image: cinestreamHomeImg,
    logo: cinestreamLogoImg,
    imageFit: 'cover',
    extraImages: [
      {
        src: cinestreamHomeImg,
        caption:
          'Homepage Spotlight — adaptive ambient theming, unified fuzzy search, and Continue Watching / Reading sync across movies, TV, anime, and manga.',
      },
      {
        src: cinestreamMoviesImg,
        caption:
          'Movie & TV Hub — TMDB-powered catalogs, full season & episode selectors, HLS.js playback, OpenSubtitles support, and multi-source failover.',
      },
      {
        src: cinestreamAnimeImg,
        caption:
          'Anime Hub — enriched with AniList, Kitsu, and AniZip metadata featuring sub/dub switching and episode availability tracking.',
      },
      {
        src: cinestreamMangaImg,
        caption:
          'Manga, Manhwa & Manhua Reader — high-resolution chapter viewer with smooth page navigation and synced exact chapter/page history.',
      },
      {
        src: cinestreamDetailsImg,
        caption:
          'Rich Detail Views — dynamic banner-driven color palettes, cast filmographies, franchise collections, and 6 built-in themes plus a custom theme builder.',
      },
    ],
    shortDescription:
      'An open-source, edge-deployed media discovery and third-party aggregator UI for movies, TV shows, anime, and manga — built with Next.js 15, React 19, TypeScript, Drizzle ORM, and Cloudflare D1 as an installable PWA (no media hosted).',
    description:
      'CineStream is an open-source media discovery client and customizable frontend UI that unifies Movies, TV Shows, Anime, and Manga/Manhwa catalogs into one fast, edge-deployed interface on Cloudflare Pages. Focused purely on discovery, metadata browsing, adaptive theming, and synced personal progress tracking — CineStream hosts no media and interfaces cleanly with public metadata APIs and independent third-party aggregators.',
    details: {
      summary: [
        'Engineered on Next.js 15 (App Router), React 19, TypeScript 5.7, Tailwind CSS, Radix UI, Framer Motion, and TanStack Query — backed by Drizzle ORM on Cloudflare D1 Edge SQL and NextAuth.js v5 (credentials + Google/GitHub OAuth) for synced watchlists, watch history, and exact manga chapter/page progress.',
        'Ships as a full installable PWA with service worker caching, Window Controls Overlay support, HLS.js playback with multi-source failover & DNS pre-warming, unified fuzzy search across TMDB/AniList/Kitsu/AniZip, and 6 handcrafted themes (Global Dynamic Ambient, Glass, OLED, Cinema, Wisteria, Solaris) plus an account-synced custom theme builder.',
      ],
      highlight:
        'Actively developed under AGPL-3.0 — deployed on Cloudflare Pages with D1 edge SQL migrations, zero hosted media, and multi-source resilient playback/reading UX.',
    },
    highlights: [
      { label: 'Frontend', value: 'Next.js 15 · React 19 · TS' },
      { label: 'Edge Data', value: 'Cloudflare D1 · Drizzle ORM' },
      { label: 'Auth & PWA', value: 'NextAuth v5 · Installable PWA' },
      { label: 'Theming', value: '6 Built-in + Custom Builder' },
    ],
    contributions: [
      'Architected a unified Next.js 15 + React 19 + TypeScript discovery interface spanning TMDB (movies/TV), AniList/Kitsu/AniZip (anime), and a high-resolution manga/manhwa chapter reader.',
      'Built resilient playback and reading flows featuring multi-source failover, DNS pre-warming, HLS.js playback, OpenSubtitles integration, and automatic Continue Watching & Reading progress sync.',
      'Implemented NextAuth.js v5 authentication (bcrypt credentials + Google/GitHub OAuth) with Drizzle ORM migrations on Cloudflare D1 Edge SQL and full installable PWA support.',
      'Designed 6 adaptive visual themes (including dynamic banner-reactive ambient theming and OLED mode) plus an account-synced custom theme builder.',
    ],
    tags: ['Next.js 15', 'React', 'TypeScript', 'Cloudflare D1', 'Drizzle ORM', 'PWA', 'API Integration'],
    links: [
      { text: 'Open Live Site', url: 'https://cine-stream.site/', primary: true, kind: 'live' },
      { text: 'View Repository', url: 'https://github.com/RaffayCantCode/Cine-Stream', primary: false, kind: 'github' },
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
    id: 'smart-assignment-checker',
    category: 'ai',
    year: '2026',
    status: 'Standalone Windows App',
    title: 'Smart Assignment Cross-Checking App',
    type: 'PySide6 (Qt 6) · Sentence-Transformers & OCR Desktop Suite',
    image: smartCheckerTriageImg,
    imageFit: 'cover',
    extraImages: [
      {
        src: smartCheckerTriageImg,
        caption:
          'One-to-Many Batch Triage Dashboard — evaluate 1 reference sheet against up to 50 student submissions with risk-band filtering, OCR support, and fault-isolated processing.',
      },
      {
        src: smartCheckerDiffImg,
        caption:
          'Three-Pane Side-by-Side Diff Report — synchronized exact, partial, and semantic paraphrase span highlighting with one-click A4 PDF & HTML export.',
      },
    ],
    shortDescription:
      'An offline-first PySide6 desktop application for semantic assignment cross-checking (One-to-One & One-to-Many up to 50 submissions), multi-threaded Tesseract OCR for scanned PDFs, side-by-side diff reports, and A4 PDF/HTML export.',
    description:
      'Developed during my AI/ML Internship at Air University, Smart Assignment Cross-Checking App is a native Qt 6 desktop tool powered by Sentence-Transformers (all-MiniLM-L6-v2) and scikit-learn TF-IDF fallback. It enables instructors and academic reviewers to detect both verbatim copying and paraphrased semantic overlap across digital DOCX/PDF files and scanned image-based PDFs — 100% offline on local hardware.',
    details: {
      summary: [
        'I created the initial PySide6 application template and architected the complete One-to-Many cross-checking structure: instructors drop a reference sheet and up to 50 student submissions into dynamic batch slots, where each document is extracted (via PyMuPDF, python-docx, or automatic 2× rasterized Tesseract OCR) and evaluated in fault-isolated worker pipelines.',
        'Results open in a sticky One-to-Many triage dashboard with High / Medium / Low risk classification, metadata integrity checks (duplicate student IDs & filenames), search/sort, and paginated drill-down into a three-pane side-by-side viewer using difflib sub-sentence span refinement and PyMuPDF-paginated A4 PDF exports.',
      ],
      highlight:
        'Shipped with a full standalone Windows installer pipeline (build_setup.py + PyInstaller + Inno Setup lzma2 compression + fallback PySide6 setup wizard and clean uninstaller) bundling the entire AI/ML runtime into a single setup.exe.',
    },
    highlights: [
      { label: 'UI Framework', value: 'PySide6 (Qt 6)' },
      { label: 'AI Engine', value: 'all-MiniLM-L6-v2 + TF-IDF' },
      { label: 'Batch Scale', value: 'One-to-One & 1-to-50 Triage' },
      { label: 'Packaging', value: 'PyInstaller · Inno Setup .exe' },
    ],
    contributions: [
      'Created the initial application template and PySide6 (Qt 6) UI foundation, establishing the multi-screen navigation, Zinc Dark / Slate Light theme engine, and modular backend architecture.',
      'Architected and built the complete One-to-Many cross-checking pipeline and triage dashboard — supporting batches of 1 to 50 student submissions with fault isolation, risk-band filtering, student ID/name extraction, and paginated drill-down into side-by-side diff reports.',
      'Integrated offline semantic similarity (all-MiniLM-L6-v2 Sentence-Transformers with embedding cache + automatic TF-IDF fallback), multi-threaded Tesseract OCR for scanned PDFs, and publication-grade A4 PDF/HTML report generation.',
      'Engineered the standalone Windows installer pipeline (build_setup.py, PyInstaller spec bundling, Inno Setup compiler script, fallback GUI wizard, and uninstaller).',
    ],
    tags: ['Python', 'PySide6 (Qt 6)', 'PyTorch', 'Sentence-Transformers', 'Tesseract OCR', 'Inno Setup'],
    links: [
      {
        text: 'View Repository',
        url: 'https://github.com/RaffayCantCode/Smart-Assignment-Cross-Checking-App',
        primary: true,
        kind: 'github',
      },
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
      highlight:
        'Built both the complete frontend website and the underlying MySQL schema and queries for student and teacher portals.',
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
    pixelArt: false,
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
