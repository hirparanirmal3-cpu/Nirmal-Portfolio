export interface ProjectScreenshot {
  url: string;
  caption: string;
}

export interface ProjectLinks {
  demoUrl?: string;
  repoUrl?: string;
  storeUrl?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  overview: string;
  thumbnailUrl: string;
  contributions: string[];
  screenshots: ProjectScreenshot[];
  /** Set to a YouTube embed URL, Vimeo embed URL, or direct .mp4 path when available. */
  videoUrl: string;
  links: ProjectLinks;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  iconName: 'gamepad' | 'cpu' | 'wrench';
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export const SITE_CONFIG = {
  "brand": "Nirmal.dev",
  "name": "Nirmal Hirpara",
  "role": "Unity Game Developer | Gameplay Programmer",
  "heroDescription": "I develop engaging games and interactive experiences using Unity and C#, with a focus on gameplay mechanics, interactive systems and optimized performance.",
  "resumeUrl": "/resume/Black-and-White-Modern-Administrative-Resume.pdf",
  "email": "hirparanirmal3@gmail.com",
  "location": "Surat, Gujarat, India",
  "socials": {
    "linkedin": "https://www.linkedin.com/in/nirmal-hirpara-b48158239/",
    "github": ""
  }
};

export const HERO_STATS = [
  {
    "value": "1 Year 7 Months",
    "label": "of Experience"
  },
  {
    "value": "15+",
    "label": "Game Projects"
  },
  {
    "value": "2D & 3D",
    "label": "Game Development"
  }
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I am a Unity Game Developer with 1 year and 7 months of professional experience developing 2D/3D games and interactive applications using Unity and C#.",
  "My experience includes gameplay programming, AR development, multiplayer systems, Firebase integration, GPS-based simulations, vehicle physics and mobile game optimization.",
  "I enjoy building engaging gameplay mechanics, solving technical challenges and creating smooth player experiences."
];

export const PROJECTS: Project[] = [
  {
    "slug": "the-nation-land",
    "title": "The Nation Land",
    "category": "City-Building Simulation",
    "shortDescription": "Contributed to city-building features and urban environment development for the game's promotional trailer.",
    "overview": "The Nation Land is a city-building simulation project focused on constructing and arranging urban environments. My work centered on building city-building features and developing urban environment scenes used for the game's promotional trailer.",
    "thumbnailUrl": "/assets/projects/The-Nation-Land-Golden-City-Emblem.png",
    "contributions": [
      "Developed NPC and vehicle AI with automatic pathfinding and navigation.",
      "Contributed to multiplayer functionality, allowing players to visit and explore other players' cities.",
      "Assisted in developing the grid-based building and house placement system.",
      "Developed and assembled urban environments for the game's promotional trailer."
    ],
    "screenshots": [],
    "videoUrl": "https://www.youtube.com/watch?v=lov6IWVzQoI",
    "links": {
      "demoUrl": "",
      "repoUrl": "",
      "storeUrl": ""
    }
  },
  {
    "slug": "project-curvecalm",
    "title": "Project CurveCalm",
    "category": "GPS-Based Motorcycle Simulation",
    "shortDescription": "Developed real-world route generation from the user's current location to their destination and synchronized virtual motorcycle movement with real-world movement.",
    "overview": "Project CurveCalm is a GPS-based motorcycle simulation experience built in Unity. It connects real-world navigation with an in-game motorcycle environment by generating routes from the user's current location to a chosen destination and mirroring real-world movement in real time.",
    "thumbnailUrl": "/assets/projects/project-curvecalm.svg",
    "contributions": [
      "Implemented real-world route generation from the user's current GPS location to their destination.",
      "Synchronized virtual motorcycle movement with real-world GPS movement and progression.",
      "Built Unity systems to translate real-world location updates into smooth in-game simulation behavior."
    ],
    "screenshots": [],
    "videoUrl": "",
    "links": {
      "demoUrl": "",
      "repoUrl": "",
      "storeUrl": ""
    }
  },
  {
    "slug": "west-virginia-car-game",
    "title": "West Virginia Car Game",
    "category": "3D Driving Simulation",
    "shortDescription": "Worked on driving environments inspired by West Virginia and integrated steering-wheel controller support.",
    "overview": "West Virginia Car Game is a 3D driving simulation set across environments inspired by West Virginia. Development focused on crafting realistic driving spaces and integrating physical steering-wheel controller hardware for responsive vehicle control.",
    "thumbnailUrl": "/assets/projects/Shenandoah-River-Racing-Drive.png",
    "contributions": [
      "Developed and refined vehicle physics, handling, and driving mechanics for a realistic driving experience.",
      "Integrated real-world steering wheel hardware support, including Logitech and MOZA Racing controllers.",
      "Tuned vehicle controls and steering responsiveness for hardware-based driving inputs.",
      "Improved graphical quality, environmental visuals, and overall game performance through optimization."
    ],
    "screenshots": [],
    "videoUrl": "https://www.youtube.com/watch?v=SoKzZ_u4-j0",
    "links": {
      "demoUrl": "",
      "repoUrl": "",
      "storeUrl": ""
    }
  },
  {
    "slug": "legends-of-hearts",
    "title": "Legends of Hearts",
    "category": "2.5D Co-op Platformer",
    "shortDescription": "Worked on cooperative gameplay mechanics, two-player interactions, item collection and obstacle-based challenges.",
    "overview": "Legends of Hearts is a 2.5D cooperative platformer built around shared progression. Players work together through obstacle-based stages using coordinated two-player interactions and item collection mechanics.",
    "thumbnailUrl": "/assets/projects/header--1-.jpg",
    "contributions": [
      "Implemented local co-op multiplayer functionality in the existing game.",
      "Integrated gamepad and controller support for two-player gameplay.",
      "Adapted existing gameplay and input systems to support local cooperative play."
    ],
    "screenshots": [],
    "videoUrl": "https://www.youtube.com/watch?v=oSM_xEZ1_Us",
    "links": {
      "demoUrl": "",
      "repoUrl": "",
      "storeUrl": "https://store.steampowered.com/app/5203690/Legends_of_Hearts/"
    }
  },
  {
    "slug": "wall-ball",
    "title": "Wall Ball",
    "category": "Sports & Physics-Based Game",
    "shortDescription": "Developed lacrosse-inspired gameplay mechanics involving catching a ball with a stick and throwing it against a wall.",
    "overview": "Wall Ball is a sports and physics-based game inspired by lacrosse wall-ball drills. The core loop revolves around responsive physics interactions for catching a ball with a stick and throwing it against a wall.",
    "thumbnailUrl": "/assets/projects/Glossy-Lacrosse-Icon-Adventure.png",
    "contributions": [
      "Developed lacrosse-inspired stick catching and throwing mechanics.",
      "Implemented physics-based ball rebound and trajectory behavior against the wall.",
      "Refined player input feel for consistent catching and throwing timing."
    ],
    "screenshots": [
      {
        "url": "/assets/projects/unnamed--2-.webp",
        "caption": "Gameplay screenshot"
      },
      {
        "url": "/assets/projects/unnamed--3-.webp",
        "caption": "Gameplay screenshot"
      },
      {
        "url": "/assets/projects/unnamed--1-.webp",
        "caption": "Gameplay screenshot"
      },
      {
        "url": "/assets/projects/unnamed.webp",
        "caption": "Gameplay screenshot"
      }
    ],
    "videoUrl": "",
    "links": {
      "demoUrl": "",
      "repoUrl": "",
      "storeUrl": "https://play.google.com/store/apps/details?id=com.Lacrosse.WallBaller&hl=en_IN"
    }
  },
  {
    "slug": "new-project-7",
    "title": "Journey Treasures",
    "category": "Puzzle",
    "shortDescription": "A casual mobile puzzle game combining block-based challenges, treasure collection, and world exploration with engaging progression mechanics.",
    "overview": "Journey Treasures is a casual mobile puzzle game where players solve grid-based puzzles, explore different destinations, and collect unique artifacts. The game combines strategic puzzle-solving with treasure chests, collectible albums, boosters, and reward systems to create an engaging progression experience. Developed using Unity and C#, the game is designed for mobile devices with intuitive controls and accessible gameplay.",
    "thumbnailUrl": "/assets/projects/Journey-Treasures_-Golden-Map-Icon.png",
    "contributions": [
      "implemented core gameplay and also did ui work too and also Implemented core puzzle gameplay mechanics and game logic using Unity and C#.",
      "Developed and integrated user interface elements for gameplay and menus.",
      "Connected UI interactions with gameplay systems to ensure a smooth user experience."
    ],
    "screenshots": [
      {
        "url": "/assets/projects/unnamed--8-.webp",
        "caption": ""
      },
      {
        "url": "/assets/projects/unnamed--7-.webp",
        "caption": ""
      },
      {
        "url": "/assets/projects/unnamed--6-.webp",
        "caption": ""
      },
      {
        "url": "/assets/projects/unnamed--5-.webp",
        "caption": ""
      }
    ],
    "videoUrl": "https://www.youtube.com/watch?v=fsBe1ZsnNwo&t=2s",
    "links": {
      "demoUrl": "",
      "repoUrl": "",
      "storeUrl": ""
    }
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    "role": "Unity Game Developer",
    "company": "Dynotech Games",
    "period": "May 2025 – Dec 2026",
    "highlights": [
      "Worked on 15+ Unity game projects across multiple genres.",
      "Developed gameplay mechanics, UI systems and interactive features using Unity and C#.",
      "Integrated Firebase, database functionality and multiplayer features.",
      "Worked on vehicle physics, steering-wheel controls and city-building environments.",
      "Developed GPS-based simulations and AR features.",
      "Optimized game performance using Unity Profiler.",
      "Built and tested games for Android and iOS, including store publishing support."
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    "title": "Game Development",
    "iconName": "gamepad",
    "skills": [
      "Unity 2D/3D",
      "C#",
      "Gameplay Programming",
      "Game Mechanics & Physics"
    ]
  },
  {
    "title": "Technologies",
    "iconName": "cpu",
    "skills": [
      "AR Development",
      "Multiplayer Integration",
      "Firebase & Database",
      "GPS Integration"
    ]
  },
  {
    "title": "Tools & Platforms",
    "iconName": "wrench",
    "skills": [
      "Unity UI / UGUI",
      "Unity Profiler",
      "Mobile Game Optimization",
      "Android & iOS",
      "Git & GitHub"
    ]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    "degree": "Master of Science in Information Technology (M.Sc. IT)",
    "institution": "Saurashtra University",
    "period": "2024–2026"
  },
  {
    "degree": "Bachelor of Computer Applications",
    "institution": "Saurashtra University",
    "period": "2022–2024"
  },
  {
    "degree": "Unity Game Development Course",
    "institution": "Creative Design & Multimedia Institute",
    "period": "2024–2025"
  }
];
