export interface ServiceItem {
  id: string;
  order: string;
  slug: string;
  title: string;
  iconKey: string;
  imageUrl?: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  deliverables: string[];
  featured: boolean;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  challenge: string;
  solution: string;
  technologies: string[];
  imageUrl?: string | null;
  isDemo: boolean;
  featured: boolean;
}

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'svc-01',
    order: '01',
    slug: 'it-solutions',
    title: 'IT Solutions',
    iconKey: 'server',
    shortDescription:
      'Resilient cloud infrastructure, IT consulting, and enterprise system integration tailored for modern operations.',
    fullDescription:
      'AstrumPropel designs, deploys, and supports reliable IT ecosystems that keep growing organizations secure, agile, and connected across cloud and on-premise environments.',
    features: [
      'IT Consulting',
      'IT Infrastructure',
      'Technical Support',
      'Cloud Solutions',
      'System Integration',
      'Business IT Solutions',
    ],
    deliverables: [
      'Infrastructure architecture blueprint',
      'Cloud migration & deployment pipeline',
      'Security & access hardening checklist',
      'Ongoing monitoring & support handover',
    ],
    featured: true,
  },
  {
    id: 'svc-02',
    order: '02',
    slug: 'robotics',
    title: 'Robotics & Automation',
    iconKey: 'robot',
    shortDescription:
      'Industrial robotics, smart automation systems, IoT telemetry, and custom embedded robotic prototyping.',
    fullDescription:
      'From autonomous prototypes to factory-floor automation, we integrate mechanical control, sensors, and intelligent software into dependable robotic systems.',
    features: [
      'Industrial Robotics',
      'Smart Automation',
      'Robotic Prototyping',
      'IoT Solutions',
      'Embedded Systems',
      'Custom Robotics',
    ],
    deliverables: [
      'System architecture & BOM specification',
      'Firmware & control software repository',
      'Working hardware prototype validation',
      'Calibration & field deployment guide',
    ],
    featured: true,
  },
  {
    id: 'svc-03',
    order: '03',
    slug: 'pcb-design',
    title: 'PCB & Electronics',
    iconKey: 'chip',
    shortDescription:
      'Precision multi-layer PCB design, circuit engineering, rapid prototyping, and embedded electronics development.',
    fullDescription:
      'Our electronics engineering workflow covers schematic capture, signal integrity, layout optimization, prototyping, and manufacturing readiness.',
    features: [
      'PCB Design',
      'PCB Development',
      'PCB Prototyping',
      'Circuit Design',
      'Electronics Manufacturing Support',
      'Embedded Electronics',
    ],
    deliverables: [
      'Schematics & Gerber manufacturing package',
      'Verified bill of materials (BOM)',
      'Prototype bring-up & testing report',
      'DFM optimization notes for production',
    ],
    featured: true,
  },
  {
    id: 'svc-04',
    order: '04',
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    iconKey: 'brain',
    shortDescription:
      'Custom AI systems, machine learning models, intelligent chatbots, computer vision, and workflow automation.',
    fullDescription:
      'We build practical, production-oriented AI capabilities that automate repetitive operations, surface actionable insights, and elevate digital products.',
    features: [
      'AI Development',
      'Machine Learning',
      'AI Automation',
      'AI Chatbots',
      'Computer Vision',
      'Custom AI Solutions',
    ],
    deliverables: [
      'Model evaluation & benchmark report',
      'Containerized inference API service',
      'Prompt & safety guardrail configuration',
      'Integration guide & monitoring hooks',
    ],
    featured: true,
  },
  {
    id: 'svc-05',
    order: '05',
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    iconKey: 'trending',
    shortDescription:
      'Performance-driven SEO, Google Ads, social media growth, branding, and full-funnel digital strategy.',
    fullDescription:
      'We combine technical SEO, clear brand positioning, and measurable acquisition campaigns to help technology and commercial brands grow sustainably.',
    features: [
      'Social Media Marketing',
      'Search Engine Optimization',
      'Google Ads',
      'Branding',
      'Content Marketing',
      'Performance Marketing',
    ],
    deliverables: [
      'Channel strategy & audience roadmap',
      'Technical & on-page SEO implementation',
      'Campaign creatives & tracking setup',
      'Monthly performance analytics review',
    ],
    featured: true,
  },
  {
    id: 'svc-06',
    order: '06',
    slug: '3d-printing',
    title: '3D Printing',
    iconKey: 'cube',
    shortDescription:
      'High-precision 3D modeling, industrial additive manufacturing, and rapid physical prototyping.',
    fullDescription:
      'Accelerate hardware iteration with engineered CAD modeling, custom enclosures, mechanical brackets, and functional rapid prototypes.',
    features: [
      '3D Modeling',
      'Product Prototyping',
      'Industrial 3D Printing',
      'Custom 3D Design',
      'Rapid Prototyping',
    ],
    deliverables: [
      'Parametric CAD source files',
      'Print-ready STL / STEP meshes',
      'Material & tolerance specification sheet',
      'Finished physical prototype inspection',
    ],
    featured: true,
  },
  {
    id: 'svc-07',
    order: '07',
    slug: 'app-development',
    title: 'App Development',
    iconKey: 'smartphone',
    shortDescription:
      'Native Android, iOS, and cross-platform mobile applications engineered for speed and reliability.',
    fullDescription:
      'We architect intuitive mobile experiences backed by secure APIs, real-time synchronization, and thoughtful UX across devices.',
    features: [
      'Android Applications',
      'iOS Applications',
      'Cross-Platform Apps',
      'Business Applications',
      'Custom App Development',
    ],
    deliverables: [
      'Interactive UI/UX prototype',
      'Production mobile app source code',
      'API integration & offline handling',
      'Store submission & release checklist',
    ],
    featured: true,
  },
  {
    id: 'svc-08',
    order: '08',
    slug: 'web-development',
    title: 'Web Development',
    iconKey: 'code',
    shortDescription:
      'High-performance business websites, e-commerce platforms, SaaS products, and full-stack web apps.',
    fullDescription:
      'Built on modern frameworks like Next.js and NestJS, our web platforms prioritize speed, accessibility, SEO structure, and maintainable architecture.',
    features: [
      'Business Websites',
      'E-commerce Websites',
      'Custom Web Applications',
      'SaaS Platforms',
      'Full-Stack Development',
    ],
    deliverables: [
      'Responsive UI design system',
      'SEO-optimized full-stack codebase',
      'Database schema & API documentation',
      'Deployment & CI/CD configuration',
    ],
    featured: true,
  },
  {
    id: 'svc-09',
    order: '09',
    slug: 'business-support',
    title: 'Business Support',
    iconKey: 'briefcase',
    shortDescription:
      'Startup consulting, digital transformation, operational automation, and ongoing technical advisory.',
    fullDescription:
      'Beyond shipping code and hardware, we partner with founders and teams to align technology investments with measurable business outcomes.',
    features: [
      'Startup Consulting',
      'Business Automation',
      'Digital Transformation',
      'Technical Consulting',
      'Business Growth Solutions',
    ],
    deliverables: [
      'Technology readiness assessment',
      'Prioritized execution roadmap',
      'Process automation implementation',
      'Dedicated advisory & support cadence',
    ],
    featured: true,
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'AI & Automation',
  'Robotics',
  'Electronics & PCB',
  'Web Development',
  'Mobile Applications',
  '3D Printing',
] as const;

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'prj-01',
    slug: 'neural-vision-inspector',
    title: 'Neural Vision Inspector (Demo)',
    category: 'AI & Automation',
    summary:
      'Concept computer-vision pipeline for real-time PCB defect detection and automated quality alerts.',
    description:
      'A demonstration showcase illustrating how AstrumPropel structures high-throughput visual inspection pipelines using edge inference and structured defect reporting.',
    challenge:
      'Manual inspection of dense electronic assemblies is time-consuming and prone to fatigue-related variance across production runs.',
    solution:
      'Designed a modular camera capture and lightweight inference workflow with instant anomaly tagging, audit logs, and operator review dashboards.',
    technologies: ['Python', 'Computer Vision', 'FastAPI', 'Next.js', 'PostgreSQL'],
    isDemo: true,
    featured: true,
  },
  {
    id: 'prj-02',
    slug: 'aegis-amr-prototype',
    title: 'Aegis AMR Control Stack (Demo)',
    category: 'Robotics',
    summary:
      'Concept autonomous mobile robot navigation and fleet telemetry architecture for indoor logistics.',
    description:
      'A reference architecture demo showing sensor fusion, obstacle avoidance coordination, and a low-latency browser monitoring console for robotic platforms.',
    challenge:
      'Coordinating embedded actuators, battery health telemetry, and operator override controls reliably over local industrial networks.',
    solution:
      'Built a decoupled control-layer blueprint with live WebSocket telemetry, safety watchdog hooks, and route visualization.',
    technologies: ['Embedded C++', 'ROS 2', 'MQTT', 'TypeScript', 'WebSockets'],
    isDemo: true,
    featured: true,
  },
  {
    id: 'prj-03',
    slug: 'helios-sensor-node-pcb',
    title: 'Helios Multi-Layer Sensor PCB (Demo)',
    category: 'Electronics & PCB',
    summary:
      'Compact 4-layer industrial IoT controller board with isolated power management and wireless telemetry.',
    description:
      'A demonstration hardware engineering case covering low-noise analog routing, EMI shielding guidelines, and modular sensor expansion headers.',
    challenge:
      'Balancing ultra-low standby power draw with reliable wireless bursts inside a compact thermal enclosure.',
    solution:
      'Engineered a 4-layer stackup with dedicated ground planes, high-efficiency buck regulation, and field-serviceable test points.',
    technologies: ['KiCad', 'STM32', 'LoRa / BLE', '4-Layer PCB', 'DFM'],
    isDemo: true,
    featured: true,
  },
  {
    id: 'prj-04',
    slug: 'orbit-saas-platform',
    title: 'Orbit Operations SaaS (Demo)',
    category: 'Web Development',
    summary:
      'Full-stack B2B SaaS blueprint featuring role-based access, analytics views, and modular REST APIs.',
    description:
      'A showcase web platform highlighting AstrumPropel’s approach to clean Next.js interfaces, strict NestJS backend validation, and PostgreSQL data modeling.',
    challenge:
      'Delivering a fast, SEO-friendly public presence alongside a responsive authenticated workspace for operations teams.',
    solution:
      'Combined App Router server rendering with typed REST endpoints, Prisma migrations, and glassmorphic data visualization components.',
    technologies: ['Next.js', 'NestJS', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    isDemo: true,
    featured: false,
  },
  {
    id: 'prj-05',
    slug: 'pulse-field-mobile',
    title: 'Pulse Field Service App (Demo)',
    category: 'Mobile Applications',
    summary:
      'Cross-platform mobile companion concept for equipment diagnostics, QR asset tracking, and job sync.',
    description:
      'A mobile application demonstration built around offline-resilient checklists, instant photo attachments, and clean technician workflows.',
    challenge:
      'Field engineers often operate in low-connectivity industrial zones where dropped form submissions slow down maintenance.',
    solution:
      'Designed an optimistic local-queue sync model with clear conflict states and compact touch-friendly controls.',
    technologies: ['React Native', 'TypeScript', 'REST API', 'Secure Storage'],
    isDemo: true,
    featured: false,
  },
  {
    id: 'prj-06',
    slug: 'monolith-drone-enclosure',
    title: 'Monolith Rapid-Proto Enclosure (Demo)',
    category: '3D Printing',
    summary:
      'Lightweight, snap-fit additive-manufactured chassis designed for rapid electronics field testing.',
    description:
      'A CAD and rapid-prototyping demonstration focusing on airflow channels, recessed fastener bosses, and repeatable tolerances.',
    challenge:
      'Iterating quickly on sensor mounting geometry without committing early capital to injection-molding tooling.',
    solution:
      'Produced modular parametric CAD assemblies optimized for high-strength engineering filaments and quick part swaps.',
    technologies: ['Parametric CAD', 'STEP / STL', 'Industrial FDM', 'Rapid Prototyping'],
    isDemo: true,
    featured: false,
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand the client’s goals, technical requirements, and operational context.',
  },
  {
    step: '02',
    title: 'Strategize',
    description: 'Define the right architecture, hardware/software stack, and delivery roadmap.',
  },
  {
    step: '03',
    title: 'Design',
    description: 'Craft intuitive interfaces, schematics, CAD models, and modular system blueprints.',
  },
  {
    step: '04',
    title: 'Develop',
    description: 'Engineer with modern frameworks, clean code standards, and rigorous iteration.',
  },
  {
    step: '05',
    title: 'Deliver',
    description: 'Validate performance, test thoroughly, and launch smoothly into production.',
  },
  {
    step: '06',
    title: 'Support',
    description: 'Provide ongoing technical support, optimization, and scaling guidance.',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Innovation First',
    description:
      'Every architecture, circuit, and interface is approached with forward-looking engineering judgment.',
    iconKey: 'sparkles',
  },
  {
    title: 'Complete Technology Solutions',
    description:
      'Software, AI, electronics, PCB, robotics, 3D prototyping, and growth unified under one partner.',
    iconKey: 'layers',
  },
  {
    title: 'Custom-Built Solutions',
    description:
      'Tailored systems engineered around your exact requirements instead of rigid off-the-shelf templates.',
    iconKey: 'settings',
  },
  {
    title: 'Future-Ready Technology',
    description:
      'Modern TypeScript, cloud-ready APIs, scalable data models, and modular hardware design.',
    iconKey: 'cpu',
  },
  {
    title: 'Reliable Technical Support',
    description:
      'Structured communication, clear documentation, and dependable post-launch maintenance.',
    iconKey: 'shield',
  },
  {
    title: 'Business-Focused Approach',
    description:
      'Technology decisions aligned with usability, speed to market, and sustainable growth.',
    iconKey: 'target',
  },
];
