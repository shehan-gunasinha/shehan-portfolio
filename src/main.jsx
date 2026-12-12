import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail, MessageCircle, Download, Code2, Server, Workflow, Database, Terminal, Sparkles, BriefcaseBusiness, GraduationCap, ExternalLink, Award, Play, X, ChevronLeft, ChevronRight, Menu } from 'lucide-react';
import './style.css';

// Files in /public are referenced through this helper so they work on any hosting path.
const asset = (p) => (/^(https?:)?\/\//.test(p) ? p : import.meta.env.BASE_URL + p.replace(/^\//, ''));

// True on touch devices and for people who asked their OS to reduce motion.
const prefersCalm = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches;

const PROFILE = {
  photo: 'profile/profile.jpg',
//   video: 'profile/profile-video.mp4',
  initials: 'SG',
  name: 'Shehan Gunasinha',
  role: 'Software Engineer',
  intro: 'I build useful software, reliable backend systems, and practical automation. I enjoy turning ideas and real-world problems into clean, maintainable solutions.',
  email: 'shehangunasinha814@gmail.com',
  github: 'https://github.com/shehan-gunasinha',
  linkedin: 'https://www.linkedin.com/in/shehan-gunasinha-13b754290/',
  // Keep this filename in sync with /public/profile.
  resume: 'profile/Shehan_gunasinha_CV.pdf'
};

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'activities', label: 'Activities' },
  { id: 'certifications', label: 'Certifications' }
];

const contactLinks = [
  { label: 'GitHub', value: 'github.com/shehan-gunasinha', hint: 'Browse my projects and repositories', icon: Github, href: PROFILE.github, external: true },
  { label: 'LinkedIn', value: 'linkedin.com/in/shehan-gunasinha', hint: 'Connect with me professionally', icon: Linkedin, href: PROFILE.linkedin, external: true },
  { label: 'Email', value: PROFILE.email, hint: 'Send me a message directly', icon: Mail, href: `mailto:${PROFILE.email}`, external: false },
  { label: 'WhatsApp', value: '+94 75 526 8711', hint: 'Chat with me on WhatsApp', icon: MessageCircle, href: 'https://wa.me/94755268711', external: true },
  ];

// Only list tools you are comfortable being asked about in an interview.
const skills = [
  { icon: Code2, title: 'Languages & Frontend', items: ['Java', 'JavaScript', 'React', 'HTML', 'CSS'] },
  { icon: Server, title: 'Backend & Frameworks', items: ['Spring Boot', 'REST APIs', 'Microservices', 'JPA / Hibernate'] },
  { icon: Database, title: 'Data, Caching & Messaging', items: ['PostgreSQL', 'MySQL', 'SQL', 'Kafka', 'Redis', 'Infinispan'] },
  { icon: Workflow, title: 'Tools & Automation', items: ['Git', 'Docker', 'n8n', 'Maven', 'IntelliJ IDEA'] }
];

const projects = [
  {
    number: '01',
    title: 'CareerMate AI',
    type: 'AI · Career Management Platform',
    desc: 'An AI-powered career management platform designed to simplify the job search process. It helps job seekers discover relevant opportunities, identify skill gaps, manage applications, and improve their resumes through AI-assisted career guidance.',
    role: 'Full-Stack Developer',
    tech: ['React', 'Spring Boot', 'PostgreSQL', 'AI Integration'],
    features: [
      'AI-powered job recommendations',
      'Resume creation and ATS optimization',
      'Skill gap analysis',
      'Job application tracking',
      'AI career assistant'
    ],
    challenges: [
      'Integrating AI capabilities into a career management workflow',
      'Designing a centralized platform for multiple job-search activities'
    ],
    status: 'In Progress',
    github: 'https://github.com/shehan-gunasinha/careermate-AI',
    demo: '',
    media: [
      { type: 'image', src: 'projects/careermat-ai/cm1.png' },
      { type: 'image', src: 'projects/careermat-ai/cm2.png' },
      { type: 'image', src: 'projects/careermat-ai/cm3.png' },
      { type: 'video', src: 'projects/careermat-ai/cm_demo.mp4', caption: 'Project Demo' }
    ]
  },
  {
    number: '02',
    title: 'Smart Canteen Management',
    type: 'Full-Stack · IoT Application',
    desc: 'A smart canteen management system designed to streamline food ordering, payments, and daily canteen operations. Integrates RFID-based payments, fingerprint authentication, ESP32-CAM queue monitoring, and a Flutter mobile application for convenient and efficient canteen services.',
    role: 'Team Project · Full-Stack & IoT Development',
    tech: ['Java', 'Spring Boot', 'Flutter', 'MariaDB', 'ESP32', 'RFID', 'IoT'],
    features: [
      'RFID-based cashless payments',
      'Fingerprint-based authentication',
      'ESP32-CAM queue monitoring',
      'Mobile food ordering',
      'Budget and balance management',
      'Real-time canteen congestion monitoring'
    ],
    challenges: [
      'Integrating hardware components with the software platform',
      'Coordinating real-time data between the mobile application and backend'
    ],
    status: 'Completed',
    github: 'https://github.com/shehan-gunasinha/e20-3yp-Smart-Canteen-Management-System',
    demo: '',
    media: [
      { type: 'image', src: 'projects/3yp/cms1.jpg' },
      { type: 'image', src: 'projects/3yp/cms2.jpg' },
      { type: 'image', src: 'projects/3yp/cms3.jpg' },
      { type: 'image', src: 'projects/3yp/cms4.jpg' }
    ]
  },
  {
    number: '03',
    title: 'JobMagnet',
    type: 'Web Application',
    desc: 'A web-based job management platform designed to simplify the job search process by helping users explore job opportunities, organize applications, and manage their career-search activities through a centralized interface.',
    role: 'Developer',
    tech: ['JavaScript', 'Web Development', 'API Integration'],
    features: [
      'Job opportunity management',
      'Centralized job-search workflow',
      'Application organization'
    ],
    challenges: [
      'Building a user-friendly interface for managing job-search activities'
    ],
    status: 'Completed',
    github: 'https://github.com/shehan-gunasinha/jobMagnet',
    demo: '',
    media: [
      { type: 'image', src: 'projects/jobmagnet/jm1.jpeg' },
      { type: 'image', src: 'projects/jobmagnet/jm2.jpeg' },
      { type: 'image', src: 'projects/jobmagnet/jm3.jpeg' },
      { type: 'image', src: 'projects/jobmagnet/jm4.jpeg' }
    ]
  },
  {
    number: '04',
    title: 'Watermark Removal',
    type: 'Python · Computer Vision',
    desc: 'An image processing application that identifies and removes unwanted watermarks using two approaches: automatic watermark detection and removal, and manual removal through user-selected regions. Developed using Python and OpenCV image processing techniques.',
    role: 'Developer',
    tech: ['Python', 'OpenCV', 'Computer Vision', 'Image Processing'],
    features: [
      'Automatic watermark detection',
      'Automatic watermark removal',
      'Manual watermark region selection',
      'Image inpainting and restoration'
    ],
    challenges: [
      'Identifying watermark regions accurately',
      'Restoring image areas while minimizing visible artifacts'
    ],
    status: 'Completed',
    github: 'https://github.com/shehan-gunasinha/water-mark-removal',
    demo: '',
    media: [
      { type: 'image', src: 'projects/watermark/wm1.jpeg', caption: 'Automatic Watermark Removal' },
      { type: 'image', src: 'projects/watermark/wm2.jpeg', caption: 'Manual Watermark Removal' },
      { type: 'video', src: 'projects/watermark/demo.mp4', caption: 'Project Demo' }
    ]
  },
  {
    number: '05',
    title: 'Distributed Cache Invalidation',
    type: 'Backend · Distributed Systems',
    desc: 'Designed and implemented a Kafka-based distributed cache invalidation mechanism for a multi-instance application environment. Uses event broadcasting to synchronize cache-clearing operations across application instances, helping maintain cache consistency without requiring direct instance-to-instance communication.',
    role: 'Backend Developer',
    tech: ['Java', 'Spring Boot', 'Apache Kafka', 'Infinispan', 'Distributed Systems'],
    features: [
      'Kafka-based event broadcasting',
      'Cross-instance cache invalidation',
      'Tenant-aware cache clearing',
      'Event-driven synchronization',
      'Configurable cache invalidation'
    ],
    challenges: [
      'Maintaining cache consistency across multiple application instances',
      'Designing a reliable event-based communication mechanism',
      'Handling cache invalidation events across distributed services'
    ],
    status: 'Implemented',
    note: 'Built during my internship. Source code is proprietary and not publicly available.',
    github: '',
    demo: '',
    media: []
  }
];

// Newest first.
const certifications = [
  { title: 'Artificial Intelligence for Cybersecurity', issuer: 'LinkedIn', date: 'Dec-2026', image: 'certificates/cert4.jpg', credential: 'https://www.linkedin.com/learning/certificates/a5372a98c09c6dcfc7ea737da23fd7280996d42de331cc6213e1ac6a4325520a' },
  { title: 'DevOps Foundations', issuer: 'LinkedIn', date: 'Nov-2026', image: 'certificates/cert1.jpg', credential: 'https://www.linkedin.com/learning/certificates/8ead7a65a7dbd982af899631c66928de806b350d00962b38c4ac8ad1d1b5fd7e' },
  { title: 'Advanced Prompt Engineering', issuer: 'Simplilearn', date: 'Nov-2026', image: 'certificates/cert3.jpg', credential: 'https://simpli-web.app.link/e/xErjbc5WK7b' },
  { title: 'AWS Cloud Practitioner Essentials', issuer: 'Amazon Web Services (AWS)', date: 'Nov-2026', image: 'certificates/cert2.jpg', credential: '' },
  { title: 'n8n Academy - N8N101 Foundations Course',issuer: 'n8n',date: 'Dec-2026',image: 'certificates/cert5.jpg',credential: 'https://badges.n8n.io/1bf3a3a2-6c84-46c5-9392-e038daaad57c#acc.SdAcQ5Hi'},
  { title: 'Claude Academy: Claude 101',issuer: 'Anthropic',date: 'Dec-2026',image: 'certificates/cert6.jpg',credential: 'https://academy.claude.com/verify/eb40ed59af53b40d2834cdb3528ce9d8'},
  { title: 'Anthropic Claude Certified Associate Foundations (CCAO-F) Cert Prep',issuer: 'LinkedIn',date: 'Dec-2026',image: 'certificates/cert7.jpg',credential: 'https://www.linkedin.com/learning/certificates/536ccd9a9fea9732e19827108ce912c12af6cfafd8015aa94ea0656ad91ad178'},
  { title: 'Practical GitHub Actions',issuer: 'LinkedIn',date: 'Dec-2026',image: 'certificates/cert8.jpg',credential: 'https://www.linkedin.com/learning/certificates/822e864d9a3d592c6360e1ec5e0f128eea4c6c58f98ae311edeb013e581132b0'},
  { title: 'From Basics to GenAI Practice',issuer: 'NVIDIA',date: 'Dec-2026',image: 'certificates/cert9.jpg',credential:''},

];

// Add real numbers to these bullets where you have them (instances, test counts, etc.).
const experience = [{
  role: 'Software Engineering Intern',
  company: 'Finexa Tech (Pvt) Ltd',
  period: '2026',
  details: [
    'Worked on the Order Management System (OMS) of an electronic trading platform, using Java, Spring-based services, and messaging-oriented architecture.',
    'Designed a Kafka-based cache invalidation mechanism that keeps Infinispan caches consistent across application instances without direct instance-to-instance calls.',
    'Investigated production-style issues in end-of-day and pre-open processing and implemented fixes with a focus on reliability and maintainability.',
    'Wrote integration tests for FIX order forwarding and execution flows, and took part in code reviews.'
  ]
}];
const education = [{ title: 'Bachelor of Science in Engineering — Computer Engineering', place: 'University of Peradeniya', period: '2022 – 2026' }];

const services = [
  { icon: Server, title: 'Backend Development', desc: 'REST APIs, Spring Boot services, and reliable data workflows built for maintainability.' },
  { icon: Code2, title: 'Full-Stack Applications', desc: 'Practical web apps with clean React interfaces connected to solid backend systems.' },
  { icon: Sparkles, title: 'Automation & AI', desc: 'Workflow automation and AI-assisted tools that reduce repetitive work.' },
  { icon: Database, title: 'Data & Messaging', desc: 'Database design and event-driven flows using SQL, Kafka, and distributed patterns.' }
];

const highlights = [
  { value: `${projects.length}`, label: 'Projects & experiments' },
  { value: `${certifications.length}`, label: 'Certifications earned' },
  { value: `${experience.length}`, label: 'Internship experience' },
  { value: `${skills.length}`, label: 'Core skill areas' }
];

const reveal = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } };

// Ambient glow that follows the cursor. Skipped on touch devices and for reduced motion.
function CursorGlow() {
  useEffect(() => {
    if (prefersCalm()) return;
    const root = document.documentElement;
    const selector = '.skill-card,.service-card,.cert-card,.contact-card,.stat,.project-card,.media-thumb,.button';
    const onMove = (e) => {
      root.style.setProperty('--mx', `${e.clientX}px`);
      root.style.setProperty('--my', `${e.clientY}px`);
      const el = e.target.closest?.(selector);
      if (el) {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--gx', `${e.clientX - r.left}px`);
        el.style.setProperty('--gy', `${e.clientY - r.top}px`);
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
  return <div className="cursor-glow" aria-hidden="true" />;
}

// Thin gradient bar showing how far the page has been scrolled.
function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? (doc.scrollTop / max) * 100 : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return <div className="scroll-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>;
}

// Tracks which section is in the middle of the viewport so the nav can highlight it.
function useActiveSection(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return active;
}

function SectionTitle({ eyebrow, title, text }) { return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div> }

function ContactLinks() {
  return <div className="contact-links">
    {contactLinks.map(({ label, value, hint, icon: Icon, href, external }) => <a className="contact-card" key={label} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      <span className="contact-icon"><Icon size={22} /></span>
      <span className="contact-card-body"><strong>{label}</strong><span>{value}</span><small>{hint}</small></span>
      <ArrowUpRight className="contact-card-arrow" size={18} />
    </a>)}
  </div>;
}

function Portrait() {
  const [ok, setOk] = useState(true);
  return <div className="portrait">
    <div className="portrait-frame">
      {ok
        ? <img src={asset(PROFILE.photo)} alt={`Portrait of ${PROFILE.name}`} onError={() => setOk(false)} />
        : <div className="portrait-fallback"><span className="gradient-text">{PROFILE.initials}</span></div>}
    </div>
    <div className="portrait-badge"><span className="code-purple">const</span> <span className="code-blue">me</span> = <span className="code-green">'builder'</span>;</div>
  </div>;
}

// Background video is skipped on phones and for reduced motion to save bandwidth.
function HeroBackdrop() {
  const [ok, setOk] = useState(
    () => !window.matchMedia('(max-width: 768px), (prefers-reduced-motion: reduce)').matches
  );
  if (!PROFILE.video || !ok) return null;
  return <div className="hero-video" aria-hidden="true">
    <video autoPlay muted loop playsInline preload="metadata" onError={() => setOk(false)}>
      <source src={asset(PROFILE.video)} type="video/mp4" />
    </video>
    <span className="hero-video-shade" />
  </div>;
}

const thumbOf = (m) => m.type === 'youtube' ? `https://img.youtube.com/vi/${m.src}/hqdefault.jpg` : m.poster ? asset(m.poster) : asset(m.src);

function MediaStrip({ items, label, open }) {
  return <div className="media-strip" aria-label={`${label} media`}>
    {items.map((m, i) => <button className="media-thumb" key={m.src} onClick={(e) => { e.stopPropagation(); open(i); }} aria-label={`Open ${m.caption || m.type} for ${label}`}>
      {m.type === 'video' && !m.poster ? <video src={asset(m.src)} preload="metadata" muted playsInline /> : <img src={thumbOf(m)} alt="" loading="lazy" />}
      {m.type !== 'image' && <span className="media-play"><Play size={16} fill="currentColor" /></span>}
      {m.caption && <span className="media-cap">{m.caption}</span>}
    </button>)}
  </div>;
}

function ProjectDetails({ project }) {
  return <div className="project-details" onClick={(e) => e.stopPropagation()}>
    <div className="detail-meta">
      <span className={`status status-${project.status.trim().toLowerCase().replace(/\s+/g, '-')}`}>{project.status.trim()}</span>
      <span>{project.role}</span>
    </div>
    <div className="detail-cols">
      <div><h4>Key features</h4><ul>{project.features.map((f) => <li key={f}>{f}</li>)}</ul></div>
      <div><h4>Challenges solved</h4><ul>{project.challenges.map((c) => <li key={c}>{c}</li>)}</ul></div>
    </div>
    {project.note && <p className="detail-note">{project.note}</p>}
  </div>;
}

function Lightbox({ state, onChange }) {
  const close = () => onChange(null);
  const go = (d) => onChange({ ...state, index: (state.index + d + state.items.length) % state.items.length });
  useEffect(() => {
    if (!state) return;
    const key = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', key);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', key); };
  }, [state]);
  if (!state) return null;
  const m = state.items[state.index];
  return <div className="lightbox" role="dialog" aria-modal="true" aria-label={state.title} onClick={close}>
    <button className="lb-btn lb-close" onClick={close} aria-label="Close"><X size={20} /></button>
    {state.items.length > 1 && <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous"><ChevronLeft size={22} /></button>}
    <div className="lb-stage" onClick={(e) => e.stopPropagation()}>
      {m.type === 'image' && <img src={asset(m.src)} alt={m.caption || state.title} />}
      {m.type === 'video' && <video key={m.src} src={asset(m.src)} controls autoPlay playsInline />}
      {m.type === 'youtube' && <iframe key={m.src} src={`https://www.youtube-nocookie.com/embed/${m.src}?autoplay=1`} title={state.title} allow="autoplay; encrypted-media" allowFullScreen />}
      <div className="lb-cap"><strong>{state.title}</strong>{m.caption && <span> · {m.caption}</span>}<em>{state.index + 1} / {state.items.length}</em></div>
    </div>
    {state.items.length > 1 && <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next"><ChevronRight size={22} /></button>}
  </div>;
}

function App() {
  const [lb, setLb] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(navLinks.map((l) => l.id));
  const toggleProject = (title) => setSelectedProject((current) => current === title ? null : title);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return <>
    <CursorGlow />
    <ScrollProgress />
    <div className="site-shell">
      <header className="nav">
        <a className="brand" href="#home"><span className="brand-mark">SG</span><span>Shehan<span className="accent">.</span></span></a>
        <button className="nav-toggle" onClick={() => setMenuOpen((o) => !o)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="primary-nav">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="primary-nav" className={menuOpen ? 'is-open' : ''}>
          {navLinks.map((l) => <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'active' : ''} aria-current={active === l.id ? 'true' : undefined} onClick={() => setMenuOpen(false)}>{l.label}</a>)}
          <a href="#contact" className="nav-contact" onClick={() => setMenuOpen(false)}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>
      <main>
        <section id="home" className="hero">
          <HeroBackdrop />
          <div className="hero-grid">
            <motion.div initial="hidden" animate="visible" variants={reveal}>
              <div className="availability"><span className="pulse" /> Open to opportunities</div>
              <h1>Software engineer building <span className="gradient-text">reliable systems.</span></h1>
              <p className="hero-copy">Hi, I'm <strong>{PROFILE.name}</strong>, a computer engineering graduate with hands-on experience in electronic trading systems. I work with Java, Spring Boot, and Kafka, and I enjoy full-stack work and practical automation.</p>
              <div className="hero-actions">
                <a className="button primary" href="#projects">View my work <ArrowUpRight size={17} /></a>
                <a className="button secondary" href={asset(PROFILE.resume)} download="Shehan_Gunasinha_CV.pdf"><Download size={16} /> Download CV</a>
              </div>
              <div className="socials">{contactLinks.map(({ label, icon: Icon, href, external }) => <a key={label} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}><Icon size={18} /> {label}</a>)}</div>
            </motion.div>
            <motion.div className="hero-art" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8 }}>
              <div className="orb orb-one" /><div className="orb orb-two" />
              <Portrait />
              <div className="floating-chip chip-top"><Terminal size={16} /> Backend Development</div>
              <div className="floating-chip chip-bottom"><Workflow size={16} /> Automation & AI</div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="section about">
          <SectionTitle eyebrow="ABOUT ME" title="Curiosity drives my code." />
          <div className="about-layout">
            <p className="about-large">I’m a computer engineering graduate who likes understanding how systems work, then making them more reliable.</p>
            <div className="about-text">
              <p>During my internship I worked on the Order Management System of an electronic trading platform, where correctness and consistency matter. My interests span backend engineering, distributed systems, modern web development, and workflow automation.</p>
              <p>I'm looking for a software engineering role where I can contribute to a team, learn from experienced engineers, and keep growing.</p>
              <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="stats-row">{highlights.map((h) => <div className="stat" key={h.label}><strong>{h.value}</strong><span>{h.label}</span></div>)}</div>
        </section>

        <section id="services" className="section services">
          <SectionTitle eyebrow="HOW I CAN HELP" title="What I do." text="A few ways I can contribute to a team or project." />
          <div className="service-grid">{services.map((s, i) => <motion.article className="service-card" key={s.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .07 }}><div className="service-icon"><s.icon size={20} /></div><h3>{s.title}</h3><p>{s.desc}</p><span className="service-line" /></motion.article>)}</div>
        </section>

        <section id="skills" className="section skills">
          <SectionTitle eyebrow="MY TOOLKIT" title="Technologies I work with." text="Tools I've used across coursework, personal projects, and my internship." />
          <div className="skill-grid">{skills.map((s, i) => <motion.article className="skill-card" key={s.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .07 }}><div className="skill-icon"><s.icon size={20} /></div><h3>{s.title}</h3><div className="tags">{s.items.map((item) => <span key={item}>{item}</span>)}</div></motion.article>)}</div>
        </section>

        <section id="projects" className="section projects">
          <SectionTitle eyebrow="SELECTED WORK" title="Projects & experiments." text="Select a project to see its features and the problems it solved." />
          <div className="project-list">{projects.map((p) => {
            const isOpen = selectedProject === p.title;
            return <motion.article className={`project-card${isOpen ? ' is-selected' : ''}`} key={p.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} tabIndex={0} onClick={() => toggleProject(p.title)} onKeyDown={(e) => { if (e.target !== e.currentTarget) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleProject(p.title); } }}>
              <div className="project-number">{p.number}</div>
              <div className="project-main">
                <span className="project-type">{p.type}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="tags">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
                {p.media.length > 0 && <MediaStrip items={p.media} label={p.title} open={(i) => setLb({ items: p.media, index: i, title: p.title })} />}
                {isOpen && <ProjectDetails project={p} />}
              </div>
              <div className="project-links" onClick={(e) => e.stopPropagation()}>
                {p.github && <a href={p.github} target="_blank" rel="noreferrer" aria-label={`GitHub ${p.title}`}><Github size={18} /></a>}
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" aria-label={`Demo ${p.title}`}><ExternalLink size={18} /></a>}
                <span className="project-arrow"><ArrowUpRight size={20} /></span>
              </div>
            </motion.article>;
          })}</div>
        </section>

        <section id="experience" className="section experience">
          <SectionTitle eyebrow="MY JOURNEY" title="Experience & education." />
          <div className="timeline">
            <div className="timeline-label"><BriefcaseBusiness size={18} /> Experience</div>
            {experience.map((e) => <article className="timeline-item" key={e.company}><div className="timeline-dot" /><div className="timeline-top"><h3>{e.role}</h3><span>{e.period}</span></div><h4>{e.company}</h4><ul>{e.details.map((d) => <li key={d}>{d}</li>)}</ul></article>)}
            <div className="timeline-label education-label"><GraduationCap size={18} /> Education</div>
            {education.map((e) => <article className="timeline-item" key={e.place}><div className="timeline-dot" /><div className="timeline-top"><h3>{e.title}</h3><span>{e.period}</span></div><h4>{e.place}</h4></article>)}
          </div>
        </section>

        <section id="activities" className="section activities">
          <SectionTitle
            eyebrow="BEYOND THE CLASSROOM"
            title="University activities."
            text="Communities and activities I've been part of during my university journey."
          />

          <div className="activity-grid">
            <motion.article
              className="activity-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="activity-logo">
                <img
                  src={asset('organizations/hackers-club.jpeg')}
                  alt="Hackers Club logo"
                  loading="lazy"
                />
              </div>

              <div className="activity-content">
                <span className="activity-category">UNIVERSITY COMMUNITY</span>
                <h3>Hackers Club (2024-2025)</h3>
                <h4>University of Peradeniya</h4>
                <span className="activity-role">Member</span>

                <p>
                  Member of the Hackers Club at the University of Peradeniya,
                  engaging with the university's technology and computing
                  community.
                </p>
              </div>

              <div className="activity-number">01</div>
            </motion.article>
          </div>
        </section>

        <section id="certifications" className="section certs">
          <SectionTitle eyebrow="PROOF OF LEARNING" title="Certifications." text="Courses and credentials that back up the skills above. Select a certificate to view it." />
          <div className="cert-grid">{certifications.map((c, i) => <motion.article className="cert-card" key={c.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .07 }}>
            {c.image
              ? <button className="cert-preview" onClick={() => setLb({ items: [{ type: 'image', src: c.image }], index: 0, title: c.title })} aria-label={`View ${c.title} certificate`}><img src={asset(c.image)} alt="" loading="lazy" /></button>
              : <div className="cert-preview empty"><Award size={34} /></div>}
            <div className="cert-body"><span className="cert-date">{c.date}</span><h3>{c.title}</h3><p>{c.issuer}</p>{c.credential && <a className="text-link" href={c.credential} target="_blank" rel="noreferrer">Verify credential <ExternalLink size={14} /></a>}</div>
          </motion.article>)}</div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-box"><span className="eyebrow">HAVE A ROLE OR PROJECT IN MIND?</span><h2>Let's build something<br /><span className="gradient-text">meaningful.</span></h2><p>I'm open to new opportunities and conversations. Feel free to reach out.</p><a className="button primary" href={`mailto:${PROFILE.email}`}>Email me <Mail size={17} /></a></div>
          <div className="contact-links-heading"><span className="eyebrow">FIND ME ONLINE</span><h3>Choose the best way to reach me.</h3></div>
          <ContactLinks />
        </section>
      </main>
      <footer>
        <a className="brand" href="#home"><span className="brand-mark">SG</span><span>Shehan<span className="accent">.</span></span></a>
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <div className="footer-social">{contactLinks.map(({ label, icon: Icon, href, external }) => <a key={label} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}><Icon size={17} /> {label}</a>)}</div>
      </footer>
      <Lightbox state={lb} onChange={setLb} />
    </div>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);

const preloader = document.getElementById('preloader');
if (preloader) {
  const wait = Math.max(0, 900 - performance.now());
  requestAnimationFrame(() => requestAnimationFrame(() => {
    setTimeout(() => {
      preloader.classList.add('is-hidden');
      setTimeout(() => preloader.remove(), 700);
    }, wait);
  }));
}