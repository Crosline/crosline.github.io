// Content lives here, not welded into markup. Every figure below is sourced
// from PRODUCT.md "Evidence on Hand". Nothing is invented; nothing about
// Proto Division's internals goes beyond prose, per the disclosure ruling.

export const hero = {
  // Manual line break — the wordmark is a graphic object, never auto-wrapped.
  nameLines: ['İ. Çağkan', 'Çağlayanel'],
  role: 'Founding Unity Engineer at Proto Division',
  place: 'Ankara, Turkey',
  proof: {
    before: 'I build the core systems behind ',
    link: { label: 'Barfender', href: 'https://store.steampowered.com/app/4159680/Barfender/' },
    after: ', in Early Access since October 2026 and wishlisted 82,000+ times.'
  }
};

// Number and cause share a line, always. This is not a stat row.
export const highScore = [
  { figure: '82,000+', unit: 'wishlists', cause: 'on Steam', source: 'Barfender', now: true },
  { figure: '−80%', unit: '', cause: 'Unity build time', source: 'Panteon' },
  { figure: '+30%', unit: '', cause: 'revenue & retention', source: 'analytics SDK' },
  { figure: '2nd', unit: '/ 600', cause: 'MagaraJam#3', source: 'AT0S' }
];

export const work = [
  {
    company: 'Proto Division',
    role: 'Founding Unity Engineer',
    dates: 'Aug 2025 – present',
    current: true,
    scope: 'Technical owner of the core systems: networking, simulation, tooling, architecture.',
    bullets: [
      'AmberNet — a cross-platform C# networking stack: reliable UDP with fragmentation, TCP fallback, zero-allocation I/O.',
      '3 layers — data, logic, presentation — held apart by custom Roslyn analyzers.',
      'A quest framework of 36+ objective types, wired to physics and AI agents.'
    ],
    more: [
      'AmberNet reuses pooled buffers, and splits and rebuilds large packets on its own.',
      'Worked with design and production to turn their workflows into stable systems.'
    ]
  },
  {
    company: 'Panteon Games',
    role: 'Software Engineer',
    dates: 'Feb 2022 – Aug 2025',
    scope: "Built the studio's release pipeline and analytics tools.",
    bullets: [
      'A CI/CD and SCM pipeline tool with a React front end: parallel multi-repo testing, automated merges across 5 services.',
      'Rebuilt the Unity build pipeline — 80% faster.',
      'Runtime analytics, a monetization SDK and remote config — +30% revenue and retention.'
    ],
    more: [
      'Integrations across GitLab, Linear, Jira, Jenkins and Discord.',
      'A log tracking, remote console and crash reporting service.',
      'A package distribution service for in-house tools.',
      'Containerized the backend.',
      'Led maintenance of 8–10 older products.'
    ]
  },
  {
    company: 'Epic Frame',
    role: 'Animation Engineering Intern',
    dates: 'Nov – Dec 2021',
    scope:
      '50+ animation variants from motion capture, with 60% less prototyping work. Physics-aware effects, and Python tools for Blender.'
  },
  {
    company: 'DefTR',
    role: 'Software & Test Engineering Intern',
    dates: 'Jun – Nov 2021',
    scope: 'A drone prototype, ground control software, pathfinding and sensor testing.'
  },
  {
    company: 'Freelance',
    role: 'Software Developer',
    dates: 'Mar 2019 – Jan 2021',
    scope: 'A pre-school education app with 10,000+ downloads, used by private schools.'
  }
];

// Pressable panels. The proof, so the loudest interactive thing on the page.
// The first door is full width and takes three shots; the others take one.
export const doors = [
  {
    title: 'Barfender',
    href: 'https://store.steampowered.com/app/4159680/Barfender/',
    state: 'EARLY ACCESS',
    go: 'Open on Steam',
    blurb:
      'A physics-based co-op bar simulation for 1–4 players, on Steam. I am the technical owner of its core systems: networking, simulation, tooling and architecture. Wishlisted 82,000+ times.',
    shots: [
      {
        src: '/images/barfender.webp',
        alt: 'Barfender key art: a grinning bartender holds a round tray. Behind him a woman swings a bar stool, next to a falling man and a chicken.',
        width: 1232,
        height: 706
      },
      {
        src: '/images/barfender-brawl.webp',
        alt: 'Gameplay: a busy bar with customers knocked to the floor around the tables.',
        width: 960,
        height: 519
      },
      {
        src: '/images/barfender-boxing.webp',
        alt: 'Gameplay: a first-person boxing match in a ring, with “WHAM!” on screen.',
        width: 960,
        height: 519
      }
    ]
  },
  {
    title: 'Audio Sandbox',
    href: '/audio-sandbox/',
    state: 'LIVE',
    go: 'Open',
    blurb:
      'A browser DAW in Svelte 5. The audio engine is a separate package with no DOM imports, tested with Vitest and Playwright.',
    shots: [
      {
        src: '/images/audio-sandbox.webp',
        alt: 'Audio Sandbox: a timeline with a drum track and a keys track, their waveforms, and transport controls.',
        width: 1280,
        height: 690
      }
    ]
  },
  {
    title: 'Algorithm Visualizer',
    href: '/algorithm-visualizer/',
    state: 'LIVE',
    go: 'Open',
    blurb:
      'Twelve modules on one spine: pure step generators, a transport that plays them, a renderer that draws state. Pathfinding, wave function collapse, flow fields, boids — all steppable, scrubbable and tested headlessly.',
    shots: [
      {
        src: '/images/algorithm-visualizer.webp',
        alt: 'Algorithm Visualizer: an A* search part-way through a maze, with step controls and live counters.',
        width: 1280,
        height: 690
      }
    ]
  }
];

export const built = [
  {
    title: 'AT0S',
    year: '2021',
    note: '2nd of 600 — MagaraJam#3, built in 72 hours.',
    href: 'https://crosline.itch.io/at0s',
    img: '/images/at0s.png'
  },
  {
    title: 'VAGABOND',
    year: '2022',
    note: '4th of 500 — MagaraJam#4.',
    href: 'https://biaxthepanda.itch.io/vagabond',
    img: '/images/vagabond.png'
  },
  {
    title: 'The Last Session',
    year: '2022',
    note: '6th — MagaraJam#5. AI opponents, human Game Master.',
    href: 'https://crosline.itch.io/the-last-session',
    img: '/images/the-last-session.png'
  },
  {
    title: 'Kinesiophobia VR',
    year: '2023',
    note: 'Solo national VR project. +30% recovery speed in early trials.',
    href: null
  },
  {
    title: 'Lung X-ray classification',
    year: '2022',
    note: 'Above 95% accuracy.',
    href: 'https://github.com/Crosline/lung-xray-classification'
  },
  {
    title: 'Beat Menace',
    year: '2023',
    note: 'Rhythm hack and slash.',
    href: 'https://www.youtube.com/watch?v=0PnuUpA74LY'
  },
  {
    title: 'UniLibrary',
    year: '2022',
    note: 'Unity utility library.',
    href: 'https://github.com/Crosline/Library'
  }
];

// The résumé's real list. No bars, no percentages, no logo wall.
export const skills = [
  { group: 'Languages', items: 'C#, TypeScript, Python, Go, C++, C, Dart, Java, SQL, Bash' },
  { group: 'Client', items: 'Unity, Svelte, React, Flutter, Three.js, WebGL, HLSL, Shader Graph' },
  { group: 'Server', items: 'ASP.NET Core, Entity Framework, Node.js, PostgreSQL, MongoDB, SQLite' },
  { group: 'Delivery', items: 'Docker, Jenkins, GitLab CI, GCP, AWS, Firebase, Git, Perforce' }
];

export const spoken = 'English (professional) · Turkish (native) · German (B1) · Japanese (beginner)';

export const education =
  'BSc Computer Science Engineering, Hacettepe University, 2023.';

export const links = {
  github: 'https://github.com/crosline',
  linkedin: 'https://www.linkedin.com/in/crosline',
  itch: 'https://crosline.itch.io',
  email: 'mailto:cagkancaglayanel@gmail.com',
  resume: '/documents/i_cagkan_caglayanel-resume.pdf'
};
