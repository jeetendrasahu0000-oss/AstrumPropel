import mongoose from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { AdminUserSchema } from './schemas/admin-user.schema';
import { ServiceSchema } from './schemas/service.schema';
import { ProjectSchema } from './schemas/project.schema';
import { BlogAuthorSchema, BlogCategorySchema, BlogPostSchema, BlogTagSchema } from './schemas/blog.schema';
import { WebsiteSettingsSchema } from './schemas/website-settings.schema';

const DATABASE_URL = process.env.DATABASE_URL || 'mongodb://127.0.0.1:27017/astrumpropel';

const SERVICES = [
  {
    order: '01',
    slug: 'it-solutions',
    title: 'IT Solutions',
    iconKey: 'server',
    shortDescription:
      'Resilient cloud infrastructure, IT consulting, and enterprise system integration tailored for modern operations.',
    fullDescription:
      'AstrumPropel designs, deploys, and supports reliable IT ecosystems that keep growing organizations secure, agile, and connected.',
    features: ['IT Consulting', 'IT Infrastructure', 'Technical Support', 'Cloud Solutions', 'System Integration', 'Business IT Solutions'],
    benefits: ['Lower operational downtime', 'Scalable cloud-ready systems', 'Security-first architecture'],
    deliverables: ['Infrastructure architecture blueprint', 'Cloud migration pipeline', 'Security hardening checklist', 'Support handover'],
    faqs: [{ question: 'Do you support hybrid cloud setups?', answer: 'Yes, we design and integrate cloud, on-premise, and hybrid environments.' }],
    featured: true,
    published: true,
  },
  {
    order: '02',
    slug: 'robotics',
    title: 'Robotics & Automation',
    iconKey: 'robot',
    shortDescription: 'Industrial robotics, smart automation systems, IoT telemetry, and custom embedded robotic prototyping.',
    fullDescription: 'From autonomous prototypes to factory-floor automation, we integrate mechanical control, sensors, and intelligent software into dependable robotic systems.',
    features: ['Industrial Robotics', 'Smart Automation', 'Robotic Prototyping', 'IoT Solutions', 'Embedded Systems', 'Custom Robotics'],
    benefits: ['Repeatable precision automation', 'Real-time sensor telemetry', 'Rapid hardware iteration'],
    deliverables: ['System architecture & BOM', 'Firmware & control software', 'Prototype validation', 'Deployment guide'],
    faqs: [{ question: 'Can you build custom robotic prototypes?', answer: 'Yes, from concept architecture and embedded electronics to working test prototypes.' }],
    featured: true,
    published: true,
  },
  {
    order: '03',
    slug: 'pcb-design',
    title: 'PCB & Electronics',
    iconKey: 'chip',
    shortDescription: 'Precision multi-layer PCB design, circuit engineering, rapid prototyping, and embedded electronics development.',
    fullDescription: 'Our electronics engineering workflow covers schematic capture, signal integrity, layout optimization, prototyping, and manufacturing readiness.',
    features: ['PCB Design', 'PCB Development', 'PCB Prototyping', 'Circuit Design', 'Electronics Manufacturing Support', 'Embedded Electronics'],
    benefits: ['Clean signal integrity', 'Manufacturing-ready Gerbers', 'Reduced revision cycles'],
    deliverables: ['Schematics & Gerber package', 'Verified BOM', 'Bring-up test report', 'DFM notes'],
    faqs: [{ question: 'Do you provide manufacturing-ready Gerber files?', answer: 'Yes, every PCB engagement includes verified Gerbers, drill files, and a BOM.' }],
    featured: true,
    published: true,
  },
  {
    order: '04',
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    iconKey: 'brain',
    shortDescription: 'Custom AI systems, machine learning models, intelligent chatbots, computer vision, and workflow automation.',
    fullDescription: 'We build practical, production-oriented AI capabilities that automate repetitive operations, surface actionable insights, and elevate digital products.',
    features: ['AI Development', 'Machine Learning', 'AI Automation', 'AI Chatbots', 'Computer Vision', 'Custom AI Solutions'],
    benefits: ['Faster automated workflows', 'Actionable operational intelligence', 'Custom domain accuracy'],
    deliverables: ['Model evaluation report', 'Inference API service', 'Safety guardrail setup', 'Monitoring hooks'],
    faqs: [{ question: 'Can AI integrate into our existing software?', answer: 'Yes, we expose AI workflows through clean REST APIs and webhooks.' }],
    featured: true,
    published: true,
  },
  {
    order: '05',
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    iconKey: 'trending',
    shortDescription: 'Performance-driven SEO, Google Ads, social media growth, branding, and full-funnel digital strategy.',
    fullDescription: 'We combine technical SEO, clear brand positioning, and measurable acquisition campaigns to help technology and commercial brands grow sustainably.',
    features: ['Social Media Marketing', 'Search Engine Optimization', 'Google Ads', 'Branding', 'Content Marketing', 'Performance Marketing'],
    benefits: ['Higher search visibility', 'Measurable campaign attribution', 'Consistent brand voice'],
    deliverables: ['Channel strategy roadmap', 'Technical SEO implementation', 'Campaign creatives', 'Analytics review'],
    faqs: [{ question: 'Do you handle technical SEO as well as content?', answer: 'Yes, we align Core Web Vitals, schema markup, and editorial content strategy.' }],
    featured: true,
    published: true,
  },
  {
    order: '06',
    slug: '3d-printing',
    title: '3D Printing',
    iconKey: 'cube',
    shortDescription: 'High-precision 3D modeling, industrial additive manufacturing, and rapid physical prototyping.',
    fullDescription: 'Accelerate hardware iteration with engineered CAD modeling, custom enclosures, mechanical brackets, and functional rapid prototypes.',
    features: ['3D Modeling', 'Product Prototyping', 'Industrial 3D Printing', 'Custom 3D Design', 'Rapid Prototyping'],
    benefits: ['Faster design validation', 'No early tooling lock-in', 'Custom mechanical tolerances'],
    deliverables: ['Parametric CAD source files', 'Print-ready STL / STEP', 'Material spec sheet', 'Physical prototype'],
    faqs: [{ question: 'Can you design enclosures for custom PCBs?', answer: 'Yes, we model snug, ventilated enclosures directly from PCB STEP exports.' }],
    featured: true,
    published: true,
  },
  {
    order: '07',
    slug: 'app-development',
    title: 'App Development',
    iconKey: 'smartphone',
    shortDescription: 'Native Android, iOS, and cross-platform mobile applications engineered for speed and reliability.',
    fullDescription: 'We architect intuitive mobile experiences backed by secure APIs, real-time synchronization, and thoughtful UX across devices.',
    features: ['Android Applications', 'iOS Applications', 'Cross-Platform Apps', 'Business Applications', 'Custom App Development'],
    benefits: ['Consistent cross-device UX', 'Offline-resilient workflows', 'Secure API integration'],
    deliverables: ['UI/UX prototype', 'Production mobile codebase', 'API integration', 'Store release checklist'],
    faqs: [{ question: 'Do you build both Android and iOS apps?', answer: 'Yes, using native or modern cross-platform stacks depending on your goals.' }],
    featured: true,
    published: true,
  },
  {
    order: '08',
    slug: 'web-development',
    title: 'Web Development',
    iconKey: 'code',
    shortDescription: 'High-performance business websites, e-commerce platforms, SaaS products, and full-stack web apps.',
    fullDescription: 'Built on modern frameworks like Next.js and NestJS, our web platforms prioritize speed, accessibility, SEO structure, and maintainable architecture.',
    features: ['Business Websites', 'E-commerce Websites', 'Custom Web Applications', 'SaaS Platforms', 'Full-Stack Development'],
    benefits: ['Fast Core Web Vitals', 'SEO-ready SSR architecture', 'CMS-powered flexibility'],
    deliverables: ['Responsive design system', 'Full-stack codebase', 'API documentation', 'Deployment setup'],
    faqs: [{ question: 'Will our team be able to edit content without coding?', answer: 'Yes, our CMS-powered admin dashboard lets you manage pages, blog, media, and SEO.' }],
    featured: true,
    published: true,
  },
  {
    order: '09',
    slug: 'business-support',
    title: 'Business Support',
    iconKey: 'briefcase',
    shortDescription: 'Startup consulting, digital transformation, operational automation, and ongoing technical advisory.',
    fullDescription: 'Beyond shipping code and hardware, we partner with founders and teams to align technology investments with measurable business outcomes.',
    features: ['Startup Consulting', 'Business Automation', 'Digital Transformation', 'Technical Consulting', 'Business Growth Solutions'],
    benefits: ['Clear technical roadmaps', 'Reduced execution risk', 'Aligned growth metrics'],
    deliverables: ['Readiness assessment', 'Prioritized roadmap', 'Automation rollout', 'Advisory cadence'],
    faqs: [{ question: 'Do you work with early-stage startups?', answer: 'Yes, we help founders scope MVPs, select architectures, and plan scalable roadmaps.' }],
    featured: true,
    published: true,
  },
];

const BLOG_CATEGORIES = [
  { slug: 'artificial-intelligence', name: 'Artificial Intelligence', description: 'AI architectures, machine learning, and automation workflows.' },
  { slug: 'robotics', name: 'Robotics', description: 'Autonomous systems, embedded control, and industrial robotics.' },
  { slug: 'electronics-pcb', name: 'Electronics & PCB', description: 'Circuit engineering, multi-layer PCB design, and hardware testing.' },
  { slug: 'web-development', name: 'Web Development', description: 'Next.js, NestJS, TypeScript, and scalable cloud web apps.' },
  { slug: 'app-development', name: 'App Development', description: 'Android, iOS, and cross-platform mobile engineering.' },
  { slug: 'digital-marketing', name: 'Digital Marketing', description: 'Brand positioning, performance campaigns, and growth systems.' },
  { slug: 'seo-business-growth', name: 'SEO & Business Growth', description: 'Technical SEO, structured data, and organic search strategy.' },
  { slug: '3d-printing', name: '3D Printing', description: 'Rapid prototyping, CAD design, and industrial additive manufacturing.' },
  { slug: 'technology-news', name: 'Technology News', description: 'Industry perspectives and emerging technology shifts.' },
  { slug: 'tutorials', name: 'Tutorials', description: 'Practical engineering guides and technical walkthroughs.' },
  { slug: 'business-automation', name: 'Business Automation', description: 'Streamlining operations with intelligent software tools.' },
];

const PROJECTS = [
  {
    slug: 'neural-vision-inspector',
    title: 'Neural Vision Inspector (Demo)',
    category: 'AI & Automation',
    summary: 'Concept computer-vision pipeline for real-time PCB defect detection and automated quality alerts.',
    description: 'A demonstration showcase illustrating how AstrumPropel structures high-throughput visual inspection pipelines using edge inference and structured defect reporting.',
    challenge: 'Manual inspection of dense electronic assemblies is time-consuming and prone to variance across production runs.',
    solution: 'Designed a modular camera capture and lightweight inference workflow with instant anomaly tagging and operator dashboards.',
    technologies: ['Python', 'Computer Vision', 'FastAPI', 'Next.js', 'MongoDB'],
    isDemo: true,
    featured: true,
    published: true,
  },
  {
    slug: 'aegis-amr-prototype',
    title: 'Aegis AMR Control Stack (Demo)',
    category: 'Robotics',
    summary: 'Concept autonomous mobile robot navigation and fleet telemetry architecture for indoor logistics.',
    description: 'A reference architecture demo showing sensor fusion, obstacle avoidance coordination, and a low-latency monitoring console.',
    challenge: 'Coordinating embedded actuators, battery telemetry, and operator overrides reliably over local industrial networks.',
    solution: 'Built a decoupled control-layer blueprint with live WebSocket telemetry and safety watchdog hooks.',
    technologies: ['Embedded C++', 'ROS 2', 'MQTT', 'TypeScript', 'WebSockets'],
    isDemo: true,
    featured: true,
    published: true,
  },
  {
    slug: 'helios-sensor-node-pcb',
    title: 'Helios Multi-Layer Sensor PCB (Demo)',
    category: 'Electronics & PCB',
    summary: 'Compact 4-layer industrial IoT controller board with isolated power management and wireless telemetry.',
    description: 'A demonstration hardware engineering case covering low-noise analog routing, EMI shielding, and modular expansion headers.',
    challenge: 'Balancing ultra-low standby power draw with reliable wireless bursts inside a compact thermal enclosure.',
    solution: 'Engineered a 4-layer stackup with dedicated ground planes, efficient buck regulation, and field test points.',
    technologies: ['KiCad', 'STM32', 'LoRa / BLE', '4-Layer PCB', 'DFM'],
    isDemo: true,
    featured: true,
    published: true,
  },
  {
    slug: 'orbit-saas-platform',
    title: 'Orbit Operations SaaS (Demo)',
    category: 'Web Development',
    summary: 'Full-stack B2B SaaS blueprint featuring role-based access, dynamic CMS modules, and REST APIs.',
    description: 'A showcase platform highlighting AstrumPropel’s Next.js, NestJS, MongoDB, and Cloudinary engineering stack.',
    challenge: 'Delivering a fast SEO-friendly public site alongside a responsive authenticated CMS workspace.',
    solution: 'Combined App Router SSR with typed REST endpoints, Mongoose indexing, and glassmorphic data views.',
    technologies: ['Next.js', 'NestJS', 'MongoDB', 'Mongoose', 'Cloudinary'],
    isDemo: true,
    featured: false,
    published: true,
  },
  {
    slug: 'pulse-field-mobile',
    title: 'Pulse Field Service App (Demo)',
    category: 'Mobile Applications',
    summary: 'Cross-platform mobile companion concept for equipment diagnostics, QR tracking, and job sync.',
    description: 'A mobile demonstration built around offline-resilient checklists and clean technician workflows.',
    challenge: 'Field engineers often operate in low-connectivity zones where dropped submissions slow maintenance.',
    solution: 'Designed an optimistic local-queue sync model with clear conflict states.',
    technologies: ['React Native', 'TypeScript', 'REST API', 'Secure Storage'],
    isDemo: true,
    featured: false,
    published: true,
  },
  {
    slug: 'monolith-drone-enclosure',
    title: 'Monolith Rapid-Proto Enclosure (Demo)',
    category: '3D Printing',
    summary: 'Lightweight, snap-fit additive-manufactured chassis designed for rapid electronics field testing.',
    description: 'A CAD and rapid-prototyping demo focusing on airflow channels, recessed fasteners, and repeatable tolerances.',
    challenge: 'Iterating quickly on sensor geometry without committing early capital to injection tooling.',
    solution: 'Produced modular parametric CAD assemblies optimized for high-strength engineering filaments.',
    technologies: ['Parametric CAD', 'STEP / STL', 'Industrial FDM', 'Rapid Prototyping'],
    isDemo: true,
    featured: false,
    published: true,
  },
];

async function seed() {
  console.log(`Connecting to MongoDB: ${DATABASE_URL}`);
  await mongoose.connect(DATABASE_URL);

  const AdminUserModel = mongoose.model('AdminUser', AdminUserSchema);
  const ServiceModel = mongoose.model('Service', ServiceSchema);
  const ProjectModel = mongoose.model('Project', ProjectSchema);
  const CategoryModel = mongoose.model('BlogCategory', BlogCategorySchema);
  const TagModel = mongoose.model('BlogTag', BlogTagSchema);
  const AuthorModel = mongoose.model('BlogAuthor', BlogAuthorSchema);
  const PostModel = mongoose.model('BlogPost', BlogPostSchema);
  const SettingsModel = mongoose.model('WebsiteSettings', WebsiteSettingsSchema);

  for (const svc of SERVICES) {
    await ServiceModel.updateOne({ slug: svc.slug }, { $set: svc }, { upsert: true });
  }

  for (const prj of PROJECTS) {
    await ProjectModel.updateOne({ slug: prj.slug }, { $set: prj }, { upsert: true });
  }

  const categoryMap = new Map<string, mongoose.Types.ObjectId>();
  for (const cat of BLOG_CATEGORIES) {
    const doc = await CategoryModel.findOneAndUpdate(
      { slug: cat.slug },
      { $set: cat },
      { upsert: true, new: true },
    );
    categoryMap.set(cat.slug, doc._id as mongoose.Types.ObjectId);
  }

  const tagDoc = await TagModel.findOneAndUpdate(
    { slug: 'innovation' },
    { $set: { slug: 'innovation', name: 'Innovation' } },
    { upsert: true, new: true },
  );

  const authorDoc = await AuthorModel.findOneAndUpdate(
    { slug: 'astrumpropel-editorial' },
    {
      $set: {
        slug: 'astrumpropel-editorial',
        name: 'AstrumPropel Editorial',
        role: 'Engineering & Strategy Team',
        bio: 'Technical insights from the AstrumPropel IT, electronics, AI, and robotics engineering team.',
      },
    },
    { upsert: true, new: true },
  );

  const starterPosts = [
    {
      slug: 'what-is-artificial-intelligence',
      title: 'Practical Artificial Intelligence for Modern Businesses',
      excerpt:
        'A clear breakdown of how companies move from AI experimentation to dependable automation, computer vision, and intelligent workflows.',
      content:
        '<h2>Moving Beyond Hype</h2><p>Artificial intelligence creates the most value when it solves a concrete bottleneck—such as inspecting assemblies, routing customer requests, or summarizing operational telemetry.</p><h2>Core Building Blocks</h2><ul><li><strong>Clean Data Pipelines:</strong> Reliable inputs outperform overly complex models.</li><li><strong>API-First Integration:</strong> Expose inference behind secure, versioned endpoints.</li><li><strong>Human Review Loops:</strong> Keep people in control for high-stakes decisions.</li></ul><h2>Getting Started</h2><p>Start with a focused pilot, define clear evaluation metrics, and scale only after verifying real-world reliability.</p>',
      category: categoryMap.get('artificial-intelligence'),
      tags: [tagDoc._id],
      author: authorDoc._id,
      status: 'PUBLISHED',
      featured: true,
      readingTimeMinutes: 4,
      publishedAt: new Date(),
      featuredImageAlt: 'Practical AI architecture for modern businesses',
      seo: {
        metaTitle: 'Practical Artificial Intelligence for Modern Businesses | AstrumPropel',
        metaDescription:
          'Learn how businesses apply AI automation, computer vision, and API-first intelligence reliably.',
        focusKeyword: 'artificial intelligence for business',
      },
    },
    {
      slug: 'pcb-design-complete-guide',
      title: 'From Schematic to Production: A Modern PCB Design Workflow',
      excerpt:
        'Key engineering practices for clean multi-layer PCB routing, power integrity, BOM verification, and manufacturing readiness.',
      content:
        '<h2>Why Layout Discipline Matters</h2><p>Modern embedded products demand compact footprints without sacrificing thermal headroom or electromagnetic compatibility.</p><h2>Essential Checklist</h2><ol><li>Lock down requirements and power budgets before routing.</li><li>Keep dedicated ground reference planes for high-speed signals.</li><li>Place accessible test points for prototype bring-up.</li><li>Review design-for-manufacturing (DFM) rules with your fabricator early.</li></ol><blockquote><p>A reliable hardware product starts with a disciplined schematic and clear documentation.</p></blockquote>',
      category: categoryMap.get('electronics-pcb'),
      tags: [tagDoc._id],
      author: authorDoc._id,
      status: 'PUBLISHED',
      featured: false,
      readingTimeMinutes: 5,
      publishedAt: new Date(),
      featuredImageAlt: 'Modern multi-layer PCB design workflow',
      seo: {
        metaTitle: 'Modern PCB Design Workflow Guide | AstrumPropel',
        metaDescription:
          'From schematic capture to manufacturing-ready Gerber files — a practical PCB engineering checklist.',
        focusKeyword: 'PCB design guide',
      },
    },
  ];

  for (const post of starterPosts) {
    await PostModel.updateOne({ slug: post.slug }, { $setOnInsert: post }, { upsert: true });
  }

  await SettingsModel.updateOne(
    { key: 'global' },
    {
      $setOnInsert: {
        key: 'global',
        company: {
          name: 'AstrumPropel',
          tagline: 'Engineering Tomorrow. Empowering Innovation.',
          description:
            'IT, Electronics, Robotics, Artificial Intelligence, Software Development and Digital Business Solutions.',
          logoUrl: '/images/astrumpropel-logo.png',
          iconUrl: '/images/astrumpropel-icon.png',
          email: process.env.CONTACT_NOTIFICATION_TO || 'contact@astrumpropel.com',
          phone: process.env.NEXT_PUBLIC_COMPANY_PHONE || '',
          address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS || '',
          businessHours: 'Mon – Sat, 10:00 AM – 7:00 PM IST',
          socials: {},
        },
        theme: {
          preset: 'emerald-obsidian',
          primaryBg: '#020807',
          secondaryBg: '#041512',
          deepEmerald: '#003F35',
          teal: '#007F6B',
          electricGreen: '#00D6A0',
          textPrimary: '#FFFFFF',
          textMuted: '#A5B8B1',
          borderRadius: '16px',
        },
        homepage: {
          hero: {
            eyebrow: 'NEXT-GENERATION TECHNOLOGY COMPANY',
            heading: 'Powering The Future Through Intelligent Technology.',
            subheading:
              'From artificial intelligence and robotics to advanced electronics and digital innovation, AstrumPropel transforms ambitious ideas into powerful technological solutions.',
            imageUrl: '/images/hero-silhouette.jpg',
            primaryCtaLabel: 'Explore Our Services',
            primaryCtaHref: '/services',
            secondaryCtaLabel: 'Start Your Project',
            secondaryCtaHref: '/contact',
            pillars: ['Innovation', 'Technology', 'Intelligence', 'Excellence'],
            enableWaterEffect: true,
          },
          sectionOrder: [
            { id: 'hero', label: 'Hero', enabled: true },
            { id: 'services', label: 'Services', enabled: true },
            { id: 'about', label: 'About', enabled: true },
            { id: 'why-choose-us', label: 'Why Choose Us', enabled: true },
            { id: 'projects', label: 'Projects', enabled: true },
            { id: 'process', label: 'Process', enabled: true },
            { id: 'contact', label: 'Contact', enabled: true },
          ],
        },
        navigation: {
          items: [
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Services', href: '/services' },
            { label: 'Solutions', href: '/solutions' },
            { label: 'Projects', href: '/projects' },
            { label: 'Blog', href: '/blog' },
            { label: 'Contact', href: '/contact' },
          ],
          ctaLabel: "Let's Talk",
          ctaHref: '/contact',
        },
        footer: {
          description: 'Engineering Tomorrow. Empowering Innovation.',
          copyright: '© 2026 AstrumPropel. All Rights Reserved.',
          showNewsletter: true,
        },
        seo: {
          siteUrl: 'https://astrumpropel.com',
          defaultTitle: 'AstrumPropel — Engineering Tomorrow. Empowering Innovation.',
          defaultDescription:
            'IT, Electronics, Robotics, Artificial Intelligence, Software Development and Digital Business Solutions.',
          defaultOgImage: '/images/astrumpropel-brand-banner.jpg',
          robotsDisallow: ['/admin/', '/api/', '/dashboard/', '/private/'],
        },
      },
    },
    { upsert: true },
  );

  const adminEmail = process.env.ADMIN_SEED_EMAIL;
  const adminPassword = process.env.ADMIN_SEED_PASSWORD;
  if (adminEmail && adminPassword && adminPassword.length >= 10) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await AdminUserModel.updateOne(
      { email: adminEmail.toLowerCase() },
      {
        $setOnInsert: {
          email: adminEmail.toLowerCase(),
          name: process.env.ADMIN_SEED_NAME || 'AstrumPropel Super Admin',
          passwordHash,
          role: 'SUPER_ADMIN',
          active: true,
        },
      },
      { upsert: true },
    );
    console.log(`Seeded Super Admin: ${adminEmail}`);
  } else {
    console.log('Skipping AdminUser seed: set ADMIN_SEED_EMAIL & ADMIN_SEED_PASSWORD (>=10 chars).');
  }

  await mongoose.disconnect();
  console.log('AstrumPropel MongoDB seed completed.');
}

seed().catch((err) => {
  console.error('MongoDB seed error:', err);
  process.exit(1);
});
