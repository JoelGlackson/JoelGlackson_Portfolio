export type TechIconKey =
  | 'python'
  | 'django'
  | 'java'
  | 'c'
  | 'cpp'
  | 'sql'
  | 'javascript'
  | 'html'
  | 'css'
  | 'bootstrap'
  | 'react'
  | 'database'
  | 'numpy'
  | 'pandas'
  | 'sklearn'
  | 'matplotlib'
  | 'seaborn'

export type SkillCategoryId =
  | 'all'
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'database'
  | 'libraries'

export interface SkillItem {
  name: string
  detail: string
  icon: TechIconKey
  levelTag?: 'Primary Focus' | 'Entry-Level'
  featured?: boolean
}

export interface SkillCategory {
  id: Exclude<SkillCategoryId, 'all'>
  title: string
  subtitle: string
  items: SkillItem[]
}

export interface EducationEntry {
  id: string
  index: string
  institution: string
  qualification: string
  specialization?: string
  period: string
  status?: 'Currently Pursuing'
  highlights?: string
}

export interface ProjectStackGroup {
  label: string
  items: string[]
}

export interface ProjectItem {
  id: string
  index: string
  title: string
  shortTitle: string
  category: string
  status: string
  statusTone: 'amber' | 'emerald' | 'cyan'
  overview: string
  problem: string
  solution: string
  contribution: string[]
  roleLabel: string
  implementedFeatures?: string[]
  proposedFeatures?: string[]
  stackGroups?: ProjectStackGroup[]
  technologies: string[]
  hackathonMeta?: {
    event: string
    team: string
    teamSize: string
    venue: string
    dates: string
  }
  repoUrl: string | null
  liveUrl: string | null
  /**
   * Drop your screenshot inside `public/projects/` and set this path,
   * e.g. '/projects/nexus.png'. When null, the stylized preview renders.
   */
  previewImageUrl: string | null
  visualType: 'nexus' | 'family-tree' | 'videography'
  classificationNote?: string
}

export interface CodingProfileStat {
  label: string
  value: string
}

export interface CodingProfile {
  id: 'leetcode' | 'hackerrank'
  platform: string
  handle: string
  url: string
  description: string
  focusAreas: string[]
  /**
   * Optional: add verified statistics later (e.g. [{ label: 'Solved', value: '...' }]).
   * Left empty intentionally so no statistics are fabricated.
   */
  stats: CodingProfileStat[]
}

export interface CertificateItem {
  id: string
  index: string
  name: string
  issuer: string
  /**
   * Drop your certificate scan in `public/certificates/` and update this path,
   * e.g. '/certificates/masters-in-python.jpg'.
   */
  imageUrl: string | null
  /**
   * Optional verified metadata — leave null until you wish to add them.
   */
  date: string | null
  credentialId: string | null
  verifyUrl: string | null
}

export interface ExploringItem {
  name: string
  category: string
  note: string
}

export interface NavItem {
  id: string
  label: string
}

export const PORTFOLIO_DATA = {
  personal: {
    fullName: 'A Joel Glackson',
    displayName: 'Joel Glackson',
    brandWordmark: 'JOEL GLACKSON',
    monogram: 'JG',
    title: 'Full-Stack Python Developer',
    secondaryIdentities: [
      'Python Developer',
      'Backend Developer',
      'Web Developer',
      'MCA AI & ML Student',
      'Hackathon Participant',
      'Problem Solver',
    ],
    location: 'Bengaluru, Karnataka, India',
    email: 'joelglackson004@gmail.com',
    domain: 'joelglackson.me',
    brandMessage: 'Learning. Building. Solving. Evolving.',
    careerGoal:
      'To become a skilled Full-Stack Developer capable of building scalable, innovative and practical software solutions.',
    /**
     * To replace the profile placeholder with your photograph:
     * 1. Place your image at `public/profile.jpg`
     * 2. Change `null` below to `'/profile.jpg'`
     */
    profileImageUrl: '/profile.png' as string | null,
    socials: {
      github: 'https://github.com/JoelGlackson',
      leetcode: 'https://leetcode.com/u/Joel_Glackson/',
      hackerrank: 'https://www.hackerrank.com/profile/joelglackson004',
    },
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'hackathons', label: 'Hackathons' },
    { id: 'coding-profiles', label: 'Coding Profiles' },
    { id: 'contact', label: 'Contact' },
  ] satisfies NavItem[],

  hero: {
    greeting: "Hello, I'm Joel Glackson.",
    headlineLead: 'Turning Ideas Into',
    headlineAccent: 'Powerful Digital Experiences.',
    roles: [
      'Full-Stack Python Developer',
      'Backend Developer',
      'Web Developer',
      'Problem Solver',
    ],
    description:
      "I'm an MCA student passionate about software engineering, building practical applications and exploring innovative technologies.",
  },

  about: {
    eyebrow: 'About Me',
    title: 'Beyond The Code',
    paragraphs: [
      'I am Joel Glackson, an MCA student at Surana College (Autonomous), passionate about software development, technology and problem-solving.',
      'I enjoy building practical applications, exploring modern web technologies and developing innovative solutions.',
      'My technical interests include full-stack web development, Python, Django, React, databases, Artificial Intelligence and Internet of Things.',
      'I believe in learning through practical implementation, experimenting with new technologies and continuously improving my development skills.',
    ],
    pillars: [
      {
        index: '01',
        title: 'BUILD',
        description: 'Developing practical applications and web solutions.',
      },
      {
        index: '02',
        title: 'EXPLORE',
        description:
          'Experimenting with emerging technologies, frameworks and innovative ideas.',
      },
      {
        index: '03',
        title: 'SOLVE',
        description:
          'Strengthening programming and problem-solving abilities through practical implementation.',
      },
    ],
    interests: [
      'Software Development',
      'Python & Django',
      'Full-Stack Development',
      'Artificial Intelligence',
      'Machine Learning',
      'Web Technologies',
      'Databases',
      'Hackathons',
      'Internet of Things',
    ],
  },

  education: [
    {
      id: 'mca',
      index: '04',
      institution: 'Surana College (Autonomous)',
      qualification: 'Master of Computer Applications (MCA)',
      specialization: 'Artificial Intelligence and Machine Learning (AI & ML)',
      period: '2026–2028',
      status: 'Currently Pursuing',
      highlights:
        'Postgraduate focus on software engineering, AI & ML foundations, backend architecture and practical application building.',
    },
    {
      id: 'bca',
      index: '03',
      institution: 'Vidyavahini First Grade College',
      qualification: 'Bachelor of Computer Applications (BCA)',
      period: '2022–2026',
      highlights:
        'Built core computer application fundamentals across programming, web development and relational databases.',
    },
    {
      id: 'pu',
      index: '02',
      institution: 'Vidyavahini PU College',
      qualification: 'CEBA',
      period: '2020–2022',
    },
    {
      id: 'class-10',
      index: '01',
      institution: 'Vidyanjali Academy For Learning',
      qualification: 'CBSE – Class 10',
      period: '2020',
    },
  ] satisfies EducationEntry[],

  skills: {
    primaryFocus: {
      badge: 'Primary Specialization',
      title: 'Python & Django',
      description:
        'Focused on server-side software engineering, structured API development with Django REST Framework, clean relational data modeling and practical backend problem-solving.',
      stack: [
        {
          name: 'Python',
          detail: 'Core programming language for backend engineering, scripting, data analysis & AI/ML exploration.',
          icon: 'python' as TechIconKey,
        },
        {
          name: 'Django',
          detail: 'Primary web framework for building structured backend services, MVT applications and REST APIs.',
          icon: 'django' as TechIconKey,
        },
      ],
    },
    categories: [
      {
        id: 'languages',
        title: 'Programming Languages',
        subtitle: 'Languages used across coursework, problem-solving and projects.',
        items: [
          {
            name: 'Python',
            detail: 'Core language, backend & data workflows',
            icon: 'python',
            levelTag: 'Primary Focus',
            featured: true,
          },
          {
            name: 'Java',
            detail: 'Object-oriented fundamentals',
            icon: 'java',
          },
          {
            name: 'C',
            detail: 'Structured programming basics',
            icon: 'c',
          },
          {
            name: 'C++',
            detail: 'Programming & DSA practice',
            icon: 'cpp',
          },
          {
            name: 'SQL',
            detail: 'Queries, joins & schema design',
            icon: 'sql',
          },
          {
            name: 'JavaScript',
            detail: 'Interactive frontend logic',
            icon: 'javascript',
          },
        ],
      },
      {
        id: 'frontend',
        title: 'Frontend Development',
        subtitle: 'Crafting responsive, structured and interactive web interfaces.',
        items: [
          {
            name: 'HTML5',
            detail: 'Semantic document architecture',
            icon: 'html',
          },
          {
            name: 'CSS3',
            detail: 'Responsive layouts & visual design',
            icon: 'css',
          },
          {
            name: 'JavaScript',
            detail: 'DOM manipulation & interactivity',
            icon: 'javascript',
          },
          {
            name: 'Bootstrap',
            detail: 'Grid systems & UI components',
            icon: 'bootstrap',
          },
          {
            name: 'React',
            detail: 'Component-driven UI development',
            icon: 'react',
          },
        ],
      },
      {
        id: 'backend',
        title: 'Backend Development',
        subtitle: 'Server-side logic, data modeling and RESTful architecture.',
        items: [
          {
            name: 'Python',
            detail: 'Application logic & API engineering',
            icon: 'python',
            levelTag: 'Primary Focus',
            featured: true,
          },
          {
            name: 'Django',
            detail: 'MVT architecture & Django REST Framework',
            icon: 'django',
            levelTag: 'Primary Focus',
            featured: true,
          },
        ],
      },
      {
        id: 'database',
        title: 'Database Systems',
        subtitle: 'Organizing and querying structured application data.',
        items: [
          {
            name: 'Relational Databases',
            detail: 'Tables, keys, relationships & normalization',
            icon: 'database',
          },
          {
            name: 'SQL',
            detail: 'Data querying & manipulation',
            icon: 'sql',
          },
        ] as SkillItem[],
      },
      {
        id: 'libraries',
        title: 'Python Libraries',
        subtitle: 'Foundational data science and visualization ecosystem.',
        items: [
          {
            name: 'NumPy',
            detail: 'Numerical arrays & computation',
            icon: 'numpy',
          },
          {
            name: 'Pandas',
            detail: 'DataFrames, cleaning & analysis',
            icon: 'pandas',
          },
          {
            name: 'Scikit-learn',
            detail: 'Core machine learning workflows',
            icon: 'sklearn',
          },
          {
            name: 'Matplotlib',
            detail: 'Data plotting & visual diagnostics',
            icon: 'matplotlib',
          },
          {
            name: 'Seaborn',
            detail: 'Statistical data visualization',
            icon: 'seaborn',
          },
        ] as SkillItem[],
      },
    ] as SkillCategory[],
  },

  projects: [
    {
      id: 'nexus',
      index: '01',
      title: 'NEXUS — THE DUNDER MIFFLIN SUPPLY CHAIN DISASTER',
      shortTitle: 'NEXUS',
      category: 'Smart Supply Chain Management System',
      status: 'Hackathon Project',
      statusTone: 'amber',
      roleLabel: 'Backend Developer',
      overview:
        'A smart supply chain management project focused on improving shipment visibility, delivery monitoring, operational analytics and decision-making.',
      problem:
        'A shipment of paper has gone missing, suppliers are delaying deliveries and customers are threatening to cancel orders. Operations teams need clearer visibility and faster decision support across supply routes.',
      solution:
        'Designed a centralized backend API and supply chain dashboard concept to track shipment lifecycles, surface delivery delays and lay the groundwork for analytics and route-optimization features.',
      contribution: [
        'Developed the backend foundation using Python, Django (6.1.4) and Django REST Framework (3.18.3).',
        'Modeled Shipment records with Pending, In Transit, Delivered and Delayed statuses persisted in SQLite.',
        'Implemented RESTful CRUD endpoints (/api/shipments/ and /api/shipments/<id>/) for shipment tracking.',
        'Wired the initial supply chain dashboard view to expose shipment management workflows.',
      ],
      implementedFeatures: [
        'Django + Django REST Framework backend verified in repository',
        'SQLite database configuration (db.sqlite3)',
        'Shipment model (ID, origin, destination, status, expected delivery, timestamps)',
        'Full CRUD REST API endpoints for shipment records',
        'Initial HTML dashboard view template',
      ],
      proposedFeatures: [
        'React + TypeScript + Vite interactive analytics dashboard',
        'AI-based delay predictions',
        'Smart route recommendations',
        'Distribution centre management',
        'Interactive delivery maps (React Leaflet / Leaflet / OpenStreetMap)',
        'Delivery performance monitoring visualizations',
      ],
      stackGroups: [
        {
          label: 'Backend (Implemented)',
          items: ['Python', 'Django', 'Django REST Framework', 'SQLite'],
        },
        {
          label: 'Frontend & Mapping (Planned / Stack)',
          items: [
            'React.js',
            'TypeScript',
            'JavaScript',
            'HTML5',
            'CSS3',
            'Vite',
            'Axios',
            'React Leaflet',
            'Leaflet',
            'OpenStreetMap',
            'Lucide React',
          ],
        },
        {
          label: 'Tools & Workflow',
          items: ['Git', 'GitHub', 'Visual Studio Code', 'npm'],
        },
      ],
      technologies: [
        'Python',
        'Django',
        'Django REST Framework',
        'SQLite',
        'React',
        'TypeScript',
        'Leaflet',
      ],
      hackathonMeta: {
        event: 'EXCEPTIONS 26',
        team: 'Binary Brains',
        teamSize: '4 Members',
        venue: 'R. V. College of Engineering',
        dates: '17–18 December 2026',
      },
      /**
       * Add your real GitHub repository URL here when ready.
       * The GitHub button automatically stays hidden while this is null.
       */
      repoUrl: null,
      liveUrl: null,
      previewImageUrl: null,
      visualType: 'nexus',
    },
    {
      id: 'family-tree',
      index: '02',
      title: 'Family Tree — Interactive Family Tree Management System',
      shortTitle: 'Family Tree',
      category: 'Web Development | Academic Project',
      status: 'Academic Project — Completed',
      statusTone: 'emerald',
      roleLabel: 'Frontend Developer',
      overview:
        'An interactive Family Tree web application that allows users to explore and visualize family relationships in a structured digital format.',
      problem:
        'Traditional family information is often scattered across notes, photos or word-of-mouth records, making generational connections difficult to organize and explore.',
      solution:
        'Built a clean, structured web-based family tree interface that turns generational relationships into an easy-to-browse visual layout with interactive exploration.',
      contribution: [
        'Designed and developed the website interface.',
        'Implemented frontend functionality.',
        'Created the family tree visualization and structured layout.',
        'Used JavaScript for interactive features.',
        'Worked on responsive styling and overall user experience.',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript'],
      repoUrl: null,
      liveUrl: 'https://ajoelglackson-familytree-project-bca.netlify.app/',
      previewImageUrl: '/projects/family-tree.jpg',
      visualType: 'family-tree',
    },
    {
      id: 'videography',
      index: '03',
      title: 'Videography — Creative Videography Website',
      shortTitle: 'Videography',
      category: 'Web Development | Academic / Personal Project',
      status: 'Completed',
      statusTone: 'cyan',
      roleLabel: 'Web Designer & Developer',
      overview:
        'A dedicated website focused on videography built using HTML and CSS, crafted to present visual work in a clean, organized layout.',
      problem:
        'Creative videography content needs a focused online platform to showcase visual work clearly and offer visitors an organized viewing experience.',
      solution:
        'Structured and styled a multi-section videography showcase with deliberate visual hierarchy, curated media organization and clean presentation.',
      contribution: [
        'Designed and developed the website end-to-end.',
        'Created semantic webpage structure using HTML.',
        'Styled the visual presentation and layout using CSS.',
        'Organized website assets and image resources.',
      ],
      technologies: ['HTML', 'CSS'],
      repoUrl: 'https://github.com/JoelGlackson/Videography',
      liveUrl: 'https://first-project-videography.netlify.app/',
      previewImageUrl: '/projects/videography.jpg',
      visualType: 'videography',
      classificationNote: 'Academic / Personal Project',
    },
  ] satisfies ProjectItem[],

  hackathon: {
    eyebrow: 'Hackathon Experience',
    title: 'Building Beyond Boundaries',
    event: 'EXCEPTIONS 26',
    venue: 'R. V. College of Engineering',
    dates: '17–18 December 2026',
    team: 'Binary Brains',
    teamSize: '4 Members',
    role: 'Backend Developer',
    projectName: 'THE DUNDER MIFFLIN SUPPLY CHAIN DISASTER',
    context:
      'A shipment of paper has gone missing, suppliers are delaying deliveries and customers are threatening to cancel orders. The objective is to develop a technology solution to improve supply chain visibility and operational decision-making.',
    contribution:
      'Backend development using Python, Django and Django REST Framework — building the Shipment data model, SQLite persistence layer and RESTful CRUD API endpoints supporting supply chain visibility.',
    technologies: [
      'Python',
      'Django',
      'Django REST Framework',
      'SQLite',
      'React.js',
      'TypeScript',
      'Vite',
      'Axios',
      'React Leaflet',
      'OpenStreetMap',
      'Git & GitHub',
    ],
    futureGoals:
      "I'm passionate about participating in upcoming hackathons, exploring innovative technologies, collaborating with like-minded individuals and developing creative solutions to real-world problems.",
  },

  codingProfiles: {
    eyebrow: 'Problem Solving',
    title: 'Code. Practice. Improve.',
    profiles: [
      {
        id: 'leetcode',
        platform: 'LeetCode',
        handle: '@Joel_Glackson',
        url: 'https://leetcode.com/u/Joel_Glackson/',
        description:
          'Algorithmic problem-solving, data structures and coding practice.',
        focusAreas: ['Algorithms', 'Data Structures', 'Python Practice'],
        stats: [] as CodingProfileStat[],
      },
      {
        id: 'hackerrank',
        platform: 'HackerRank',
        handle: '@joelglackson004',
        url: 'https://www.hackerrank.com/profile/joelglackson004',
        description:
          'Programming challenges, technical skills and coding practice.',
        focusAreas: ['Programming Logic', 'SQL & Core Skills', 'Challenges'],
        stats: [] as CodingProfileStat[],
      },
    ] as CodingProfile[],
  },

  certifications: {
    eyebrow: 'Credentials',
    title: 'Learning & Certifications',
    items: [
      {
        id: 'masters-python',
        index: '01',
        name: "Master's in Python",
        issuer: 'Pumo Technovation',
        imageUrl: null,
        date: null,
        credentialId: null,
        verifyUrl: null,
      },
      {
        id: 'python-surana',
        index: '02',
        name: 'Python',
        issuer: 'Surana College (Autonomous)',
        imageUrl: null,
        date: null,
        credentialId: null,
        verifyUrl: null,
      },
      {
        id: 'linux-surana',
        index: '03',
        name: 'Linux',
        issuer: 'Surana College (Autonomous)',
        imageUrl: null,
        date: null,
        credentialId: null,
        verifyUrl: null,
      },
    ] satisfies CertificateItem[],
  },

  activities: {
    eyebrow: 'College Activities',
    title: 'Beyond Academics',
    club: {
      name: 'SADHANA IT CLUB',
      institution: 'Surana College (Autonomous)',
      description:
        'Member association with the college technical club — providing a space to engage with peers, follow technical discussions and grow alongside upcoming workshops, coding sessions and campus events.',
      futureSlots: [
        'Technical Workshops',
        'Peer Learning Sessions',
        'Campus Tech Events',
      ],
    },
  },

  exploring: {
    eyebrow: 'Currently Exploring',
    title: 'Always Learning. Always Building.',
    items: [
      { name: 'Python', category: 'Core', note: 'Clean architecture & idioms' },
      { name: 'Django', category: 'Backend', note: 'REST APIs & scalable views' },
      { name: 'Full-Stack Development', category: 'Engineering', note: 'End-to-end delivery' },
      { name: 'Artificial Intelligence', category: 'AI & ML', note: 'Applied intelligence' },
      { name: 'Machine Learning', category: 'AI & ML', note: 'Models & evaluation' },
      { name: 'React', category: 'Frontend', note: 'Modern UI components' },
      { name: 'Data Structures and Algorithms', category: 'CS Core', note: 'Structured efficiency' },
      { name: 'Problem Solving', category: 'Mindset', note: 'Breaking down complexity' },
      { name: 'Hackathons', category: 'Building', note: 'Rapid prototyping in teams' },
      { name: 'Modern Web Technologies', category: 'Web', note: 'Tooling & standards' },
    ] satisfies ExploringItem[],
  },

  contact: {
    eyebrow: 'Get In Touch',
    title: "Have an Idea? Let's Build Something.",
    description:
      "I'm always open to learning, collaboration and exploring opportunities to build meaningful technology solutions.",
    endpoint: '/api/contact',
  },
} as const
