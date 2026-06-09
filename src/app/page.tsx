'use client';

import { useState, useEffect } from 'react';

const NAV_ITEMS = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Certifications', 'Education', 'Contact'];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled]       = useState(false);
  const [menuOpen, setMenuOpen]           = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 60);
      const found = NAV_ITEMS.map(i => i.toLowerCase()).find(id => {
        const el = document.getElementById(id);
        if (!el) return false;
        const { top, bottom } = el.getBoundingClientRect();
        return top <= 120 && bottom >= 120;
      });
      if (found) setActiveSection(found);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goto = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div style={{ backgroundColor: '#030712', color: '#f1f5f9', minHeight: '100vh' }}>

      {/* ── NAV ─────────────────────────────────────────────── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        backgroundColor: isScrolled ? 'rgba(3,7,18,0.96)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        borderBottom: isScrolled ? '1px solid #1e293b' : '1px solid transparent',
        transition: 'all 0.3s ease',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={() => goto('home')} style={{ fontSize: 22, fontWeight: 900, background: 'linear-gradient(to right, #22d3ee, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', border: 'none', cursor: 'pointer' }}>
            OFO
          </button>

          {/* Desktop */}
          <div style={{ display: 'flex', gap: 4 }} className="hide-mobile">
            {NAV_ITEMS.map(item => {
              const active = activeSection === item.toLowerCase();
              return (
                <button key={item} onClick={() => goto(item.toLowerCase())} style={{
                  padding: '6px 12px', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer', border: 'none',
                  backgroundColor: active ? 'rgba(6,182,212,0.12)' : 'transparent',
                  color: active ? '#22d3ee' : '#94a3b8',
                  transition: 'all 0.2s',
                }}>
                  {item}
                </button>
              );
            })}
          </div>

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: 4 }} className="show-mobile">
            <svg width={22} height={22} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div style={{ backgroundColor: 'rgba(3,7,18,0.98)', borderTop: '1px solid #1e293b', padding: '12px 24px 16px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {NAV_ITEMS.map(item => (
              <button key={item} onClick={() => goto(item.toLowerCase())} style={{
                textAlign: 'left', padding: '10px 12px', borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: 'pointer', border: 'none',
                backgroundColor: activeSection === item.toLowerCase() ? 'rgba(6,182,212,0.1)' : 'transparent',
                color: activeSection === item.toLowerCase() ? '#22d3ee' : '#cbd5e1',
              }}>
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ────────────────────────────────────────────── */}
      <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', paddingTop: 64 }}>
        {/* glow blobs */}
        <div style={{ position: 'absolute', top: '20%', left: '15%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)' }} className="pulse-slow" />
        <div style={{ position: 'absolute', bottom: '15%', right: '10%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)' }} className="pulse-slow-delay" />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 780, margin: '0 auto', padding: '48px 24px', textAlign: 'center' }} className="fade-in-up">
          <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#22d3ee', marginBottom: 12 }}>
            AWS Certified · 2× Microsoft Certified · CCNA
          </p>
          <h1 style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 900, lineHeight: 1.1, marginBottom: 14, background: 'linear-gradient(135deg, #22d3ee 0%, #60a5fa 50%, #a78bfa 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Onyango Franklin Okoth
          </h1>
          <p style={{ fontSize: 'clamp(15px, 2vw, 19px)', color: '#e2e8f0', marginBottom: 6, fontWeight: 500 }}>
            Full-Stack Developer · Cloud Engineer · AI & Machine Learning
          </p>
          <p style={{ fontSize: 14, color: '#64748b', marginBottom: 5 }}>
            IT Support Engineer · Vibe-Coder · Founder of OFO TECH
          </p>
          <p style={{ fontSize: 14, color: '#64748b', marginBottom: 18 }}>📍 Nairobi, Kenya</p>
          <p style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.7, maxWidth: 560, margin: '0 auto 24px' }}>
            Innovative backend developer and IT specialist with proven success optimizing systems, enhancing security, and delivering scalable software solutions — achieving up to{' '}
            <span style={{ color: '#22d3ee', fontWeight: 600 }}>40% efficiency gains</span>.
          </p>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
            <button onClick={() => goto('projects')} style={{ padding: '12px 28px', borderRadius: 10, fontWeight: 600, fontSize: 15, cursor: 'pointer', border: 'none', background: 'linear-gradient(135deg, #06b6d4, #3b82f6)', color: '#fff', boxShadow: '0 4px 24px rgba(6,182,212,0.25)', transition: 'transform 0.2s, box-shadow 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.05)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 8px 32px rgba(6,182,212,0.4)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 24px rgba(6,182,212,0.25)'; }}>
              View Projects
            </button>
            <button onClick={() => goto('contact')} style={{ padding: '12px 28px', borderRadius: 10, fontWeight: 600, fontSize: 15, cursor: 'pointer', background: 'transparent', border: '1.5px solid rgba(6,182,212,0.5)', color: '#22d3ee', transition: 'all 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(6,182,212,0.08)'; (e.currentTarget as HTMLButtonElement).style.borderColor = '#22d3ee'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(6,182,212,0.5)'; }}>
              Contact Me
            </button>
          </div>

          <div style={{ display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { label: 'Credly', href: 'https://www.credly.com/users/onyango-franklin-okoth' },
              { label: 'LinkedIn', href: 'https://linkedin.com/in/franklin-okoth' },
              { label: 'GitHub', href: 'https://github.com/franklinokoth' },
              { label: 'Portfolio', href: 'https://mysite.com' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                style={{ fontSize: 13, color: '#64748b', textDecoration: 'underline', textUnderlineOffset: 3, transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#22d3ee')}
                onMouseLeave={e => (e.currentTarget.style.color = '#64748b')}>
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ───────────────────────────────────────────── */}
      <section id="about" style={{ padding: '56px 24px' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          <SectionTitle>About Me</SectionTitle>
          <div className="card">
            <p style={{ color: '#cbd5e1', lineHeight: 1.9, fontSize: 16, marginBottom: 16 }}>
              I am the <strong style={{ color: '#22d3ee' }}>Founder of OFO TECH</strong> and an{' '}
              <strong style={{ color: '#22d3ee' }}>AWS Certified Cloud Practitioner</strong> with a passion for building innovative, scalable technology solutions — blending technical expertise with strategic problem-solving.
            </p>
            <p style={{ color: '#94a3b8', lineHeight: 1.9, fontSize: 15, marginBottom: 20 }}>
              Full-Stack Developer with 2+ years experience designing, developing, and optimizing web and mobile applications. I build scalable backend systems, responsive front-end interfaces, and efficient database structures — skilled in API development, system security, and process automation.
            </p>
            <p style={{ color: '#64748b', fontSize: 14, marginBottom: 12 }}>Key highlights:</p>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                'Developed conversational AI system — Google Gemini API + Llama3 + SQL Server (30M+ records), natural language data retrieval',
                'Engineered synthetic training data generator (PIL) stamping 2.28M member records for ML augmentation',
                'Fine-tuned Microsoft Florence-2-large model on NSSF-specific document layouts',
                'Built AI-powered document analysis agent with automated workflows and intelligent recommendations',
                'Delivered POS systems, automation scripts, and performance-optimized apps — up to 40% efficiency gains',
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', color: '#94a3b8', fontSize: 14, lineHeight: 1.7 }}>
                  <span style={{ color: '#22d3ee', flexShrink: 0, marginTop: 2 }}>▹</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── SKILLS ──────────────────────────────────────────── */}
      <section id="skills" style={{ padding: '56px 24px', backgroundColor: '#060d1f' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <SectionTitle>Technical Skills</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
            {[
              { category: 'Languages & Web', skills: ['Python', 'C#', 'Java', 'PHP', 'JavaScript', 'HTML5', 'CSS3'] },
              { category: 'Frameworks', skills: ['.NET', 'Flask', 'Django', 'React', 'Flutter', 'Xamarin', 'October CMS'] },
              { category: 'Databases', skills: ['MySQL', 'SQL Server', 'DynamoDB', 'RDS', 'Redis', 'SQLAlchemy'] },
              { category: 'AWS Services', skills: ['EC2', 'S3', 'Lambda', 'CloudWatch', 'RDS', 'DynamoDB', 'SNS', 'VPC'] },
              { category: 'AI & Automation', skills: ['Google Gemini API', 'Llama3 / Ollama', 'n8n', 'Florence-2', 'RAG', 'NLP', 'PIL'] },
              { category: 'DevOps & Tools', skills: ['Git', 'Docker', 'CI/CD', 'Linux', 'Windows Server', 'Apache', 'XAMPP'] },
              { category: 'Networking & Security', skills: ['CCNA', 'LAN/WAN', 'CCTV', 'Cybersecurity', 'Network Defense', 'Ethical Hacking'] },
              { category: 'Data & Analytics', skills: ['pandas', 'matplotlib', 'Power BI', 'Data Visualization'] },
              { category: 'Connectivity & APIs', skills: ['REST APIs', 'CORS', 'SQLSRV', 'pyodbc', 'Microsoft 365', 'AnyDesk', 'TeamViewer'] },
            ].map((group, i) => (
              <div key={i} className="card">
                <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#22d3ee', marginBottom: 14 }}>{group.category}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                  {group.skills.map((s, j) => <span key={j} className="pill">{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ──────────────────────────────────────── */}
      <section id="experience" style={{ padding: '56px 24px' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          <SectionTitle>Professional Experience</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {[
              {
                title: 'IT Support & Software Developer',
                company: 'Digital Imaging and Scanning International (DISI GROUP)',
                companyLink: null,
                location: 'Nairobi, Kenya',
                period: 'Jan 2026 – Present',
                achievements: [
                  'Developed intelligent AI agent — Google Gemini API + SQL Server (30M+ records), enabling natural language data retrieval, saving 11+ hrs/week',
                  'Integrated Microsoft SQL Server with PHP via sqlsrv drivers for real-time retrieval from 5+ production databases',
                  'Built backend system managing document batch processing workflows across 30M+ records with zero data loss migration',
                  'Engineered synthetic training data generator (PIL) stamping 2.28M member records onto scanned templates for ML augmentation',
                  'Fine-tuned Microsoft Florence-2-large model on NSSF-specific document layouts for structured field extraction',
                ],
              },
              {
                title: 'CEO & Full-Stack Software Developer',
                company: 'OFO TECH',
                companyLink: 'https://mysite.com',
                location: 'Nairobi, Kenya',
                period: 'Ongoing',
                achievements: [
                  'Developed robust POS Management System — boosted inventory management efficiency and UX significantly',
                  'Built AI-powered agent automating document analysis and decision support with intelligent recommendations',
                  'Optimised system performance — reduced load times by 30% through strategic performance tuning',
                  'Delivered multiple client projects achieving up to 40% efficiency gains',
                ],
              },
              {
                title: 'Backend Developer (Contract)',
                company: 'Merxpress E-Marketing Mall',
                companyLink: null,
                location: 'Lusaka, Zambia',
                period: 'Jan 2025 – Aug 2025',
                achievements: [
                  'Normalised tables and applied indexing strategies — improved query performance by 35%',
                  'Implemented Redis caching and async message queues — improved request handling speed by 40%',
                  'Increased concurrent request capacity by 45% through API load balancing and database sharding',
                  'Reduced downtime by 55% using Sentry error monitoring and automated alerts',
                ],
              },
              {
                title: 'IT Support Engineer',
                company: 'BAM Shopping Center',
                companyLink: null,
                location: 'Mbale City, Uganda',
                period: 'Nov 2021 – Dec 2024',
                achievements: [
                  'Managed full IT infrastructure — routers, switches, access points, computers, printers',
                  'Installed and maintained CCTV systems, reducing operational downtime by 25%',
                  'Trained staff on EFRIS procedures and URA-verified invoice handling',
                  'Maintained digital records and audit trails supporting compliance reviews',
                  'Ensured data protection and backups throughout EFRIS migration',
                ],
              },
            ].map((job, i) => (
              <div key={i} className="card">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 18 }}>
                  <div>
                    <h3 style={{ fontSize: 18, fontWeight: 700, color: '#f1f5f9', marginBottom: 4 }}>{job.title}</h3>
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#22d3ee', marginBottom: 3 }}>
                      {job.companyLink
                        ? <a href={job.companyLink} target="_blank" rel="noopener noreferrer" style={{ color: '#22d3ee', textDecoration: 'underline', textUnderlineOffset: 3 }}>{job.company}</a>
                        : job.company}
                    </p>
                    <p style={{ fontSize: 13, color: '#475569' }}>📍 {job.location}</p>
                  </div>
                  <span style={{ fontSize: 12, color: '#64748b', backgroundColor: '#1e293b', border: '1px solid #334155', padding: '4px 12px', borderRadius: 999, whiteSpace: 'nowrap' }}>
                    {job.period}
                  </span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
                  {job.achievements.map((a, j) => (
                    <li key={j} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', color: '#94a3b8', fontSize: 14, lineHeight: 1.7 }}>
                      <span style={{ color: '#22d3ee', flexShrink: 0, marginTop: 2 }}>▹</span>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ────────────────────────────────────────── */}
      <section id="projects" style={{ padding: '56px 24px', backgroundColor: '#060d1f' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <SectionTitle>Featured Projects</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
            {[
              {
                title: 'Conversational AI Agent',
                description: 'AI system integrating Google Gemini API + Llama3 with SQL Server. Automated report generation, data queries, and multi-step workflows across 30M+ records.',
                tech: ['Python', 'Flask', 'Google Gemini', 'Ollama/Llama3', 'SQL Server', 'REST API', 'matplotlib'],
                highlights: ['30M+ records handled', 'Natural language querying', '11+ hrs/week saved'],
                link: null,
              },
              {
                title: 'POS Management System',
                description: 'Enterprise Point of Sale system with inventory management, sales tracking, and comprehensive reporting — boosting efficiency by up to 40%.',
                tech: ['C#', '.NET', 'SQL Server', 'REST APIs'],
                highlights: ['Real-time inventory', 'Multi-user support', '40% efficiency gain'],
                link: null,
              },
              {
                title: 'AI Document Analysis Agent',
                description: 'Automated document processing system that extracts key information and generates intelligent recommendations for decision support.',
                tech: ['n8n', 'AI/ML', 'JavaScript', 'APIs'],
                highlights: ['Intelligent parsing', 'Automated workflows', 'Decision support'],
                link: 'https://mysite.com',
              },
              {
                title: 'Florence-2 Fine-Tuning Pipeline',
                description: 'Synthetic training data generator using PIL — stamped 2.28M member records onto scanned templates with realistic scan artifacts for ML model training.',
                tech: ['Python', 'PIL', 'Florence-2-large', 'SQL Server', 'ML'],
                highlights: ['2.28M records processed', 'Scan artifact simulation', 'NSSF document layouts'],
                link: null,
              },
              {
                title: 'SQL Server + PHP Integration',
                description: 'Real-time data retrieval system connecting SQL Server with PHP via sqlsrv drivers, serving 5+ production databases with batch and quality control data.',
                tech: ['PHP', 'SQL Server', 'SQLSRV', 'REST API'],
                highlights: ['5+ production DBs', 'Real-time retrieval', 'Zero data loss migration'],
                link: null,
              },
              {
                title: 'Cloud-Based AWS Applications',
                description: 'Scalable cloud applications leveraging full AWS infrastructure — EC2, S3, Lambda, RDS — for high availability, auto-scaling, and cost optimisation.',
                tech: ['AWS', 'EC2', 'S3', 'Lambda', 'RDS', 'CloudWatch'],
                highlights: ['Auto-scaling', 'High availability', 'Cost optimisation'],
                link: null,
              },
            ].map((project, i) => (
              <div key={i} className="card" style={{ display: 'flex', flexDirection: 'column', transition: 'transform 0.2s, border-color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-4px)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9', marginBottom: 10 }}>{project.title}</h3>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.8, marginBottom: 14, flex: 1 }}>{project.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
                  {project.tech.map((t, j) => <span key={j} className="tag">{t}</span>)}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: project.link ? 14 : 0 }}>
                  {project.highlights.map((h, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: '#475569' }}>
                      <span style={{ color: '#06b6d4' }}>✓</span>{h}
                    </div>
                  ))}
                </div>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer"
                    style={{ fontSize: 13, color: '#22d3ee', textDecoration: 'underline', textUnderlineOffset: 3 }}>
                    View Project →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ──────────────────────────────────── */}
      <section id="certifications" style={{ padding: '56px 24px' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <SectionTitle>Certifications & Credentials</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
            {CERTS.map((cert, i) => (
              <a key={i} href={cert.link} target="_blank" rel="noopener noreferrer"
                className="card"
                style={{ display: 'block', textDecoration: 'none', transition: 'transform 0.2s, border-color 0.2s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-3px)'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(6,182,212,0.5)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLAnchorElement).style.borderColor = '#1e293b'; }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 4 }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0', lineHeight: 1.5 }}>{cert.name}</p>
                  <span style={{ fontSize: 11, color: '#475569', flexShrink: 0 }}>{cert.year}</span>
                </div>
                <p style={{ fontSize: 12, color: '#475569', marginBottom: 10 }}>{cert.issuer}</p>
                <p style={{ fontSize: 12, color: '#06b6d4' }}>View credential →</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATION ───────────────────────────────────────── */}
      <section id="education" style={{ padding: '56px 24px', backgroundColor: '#060d1f' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          <SectionTitle>Education</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              {
                degree: 'Bachelor of Science in Computer Science (BsCs)',
                institution: 'University of the People',
                institutionLink: 'https://www.uopeople.edu',
                location: 'California, USA (Online)',
                period: '2024 – 2026',
                gpa: 'GPA 3.44 · Second Class Honours, Division One',
                description: 'Fully online accredited degree covering programming, data structures, web development, algorithms, and software engineering.',
              },
              {
                degree: 'Diploma of Science — Computer Science & IT (DCIT)',
                institution: 'Islamic University in Uganda',
                institutionLink: null,
                location: 'Mbale City, Uganda',
                period: '2019 – 2022',
                gpa: 'GPA 3.64 · Second Class Honours, Division One',
                description: 'Comprehensive programme covering programming, databases, networking, and IT systems.',
              },
              {
                degree: 'Uganda Advanced Certificate of Education (UACE) — A Level',
                institution: 'Masaba Senior Secondary School',
                institutionLink: null,
                location: 'Sironko District, Uganda',
                period: '2017 – 2018',
                gpa: null,
                description: null,
              },
            ].map((edu, i) => (
              <div key={i} className="card">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: edu.description ? 12 : 0 }}>
                  <div>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: '#f1f5f9', marginBottom: 4 }}>{edu.degree}</h3>
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#22d3ee', marginBottom: 3 }}>
                      {edu.institutionLink
                        ? <a href={edu.institutionLink} target="_blank" rel="noopener noreferrer" style={{ color: '#22d3ee', textDecoration: 'underline', textUnderlineOffset: 3 }}>{edu.institution}</a>
                        : edu.institution}
                    </p>
                    <p style={{ fontSize: 13, color: '#475569', marginBottom: edu.gpa ? 4 : 0 }}>📍 {edu.location}</p>
                    {edu.gpa && <p style={{ fontSize: 12, color: '#4ade80', fontWeight: 600 }}>{edu.gpa}</p>}
                  </div>
                  <span style={{ fontSize: 12, color: '#64748b', backgroundColor: '#1e293b', border: '1px solid #334155', padding: '4px 12px', borderRadius: 999, whiteSpace: 'nowrap' }}>
                    {edu.period}
                  </span>
                </div>
                {edu.description && <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7 }}>{edu.description}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ─────────────────────────────────────────── */}
      <section id="contact" style={{ padding: '56px 24px' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <SectionTitle>Get In Touch</SectionTitle>
          <div className="card" style={{ padding: '40px' }}>
            <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: 16, lineHeight: 1.8, marginBottom: 36 }}>
              Open to new projects, collaborations, and opportunities. Let's build something great together.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 36 }}>
              {[
                { icon: '📧', label: 'Email', value: 'franklinokoth002@gmail.com', href: 'mailto:franklinokoth002@gmail.com' },
                { icon: '📱', label: 'Phone', value: '+254 708 719 615', href: 'tel:+254708719615' },
              ].map((c, i) => (
                <a key={i} href={c.href} style={{ display: 'flex', alignItems: 'center', gap: 14, backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: 10, padding: '16px 18px', textDecoration: 'none', transition: 'border-color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(6,182,212,0.45)')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = '#1e293b')}>
                  <span style={{ fontSize: 22 }}>{c.icon}</span>
                  <div>
                    <p style={{ fontSize: 11, color: '#475569', marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{c.label}</p>
                    <p style={{ fontSize: 13, color: '#22d3ee', fontWeight: 600 }}>{c.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div style={{ borderTop: '1px solid #1e293b', paddingTop: 28 }}>
              <p style={{ textAlign: 'center', fontSize: 12, color: '#475569', marginBottom: 18, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Connect</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
                {[
                  { name: 'Credly', url: 'https://www.credly.com/users/onyango-franklin-okoth', icon: '🏆' },
                  { name: 'LinkedIn', url: 'https://linkedin.com/in/franklin-okoth', icon: '💼' },
                  { name: 'GitHub', url: 'https://github.com/franklinokoth', icon: '💻' },
                  { name: 'Worksite', url: 'https://mysite.com', icon: '🌐' },
                  { name: 'Portfolio', url: 'https://mysite.com', icon: '📁' },
                ].map((s, i) => (
                  <a key={i} href={s.url} target="_blank" rel="noopener noreferrer"
                    style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '9px 16px', backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: 8, fontSize: 13, color: '#94a3b8', textDecoration: 'none', transition: 'all 0.2s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(6,182,212,0.5)'; (e.currentTarget as HTMLAnchorElement).style.color = '#22d3ee'; (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.05)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = '#1e293b'; (e.currentTarget as HTMLAnchorElement).style.color = '#94a3b8'; (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)'; }}>
                    <span>{s.icon}</span>
                    <span>{s.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer style={{ borderTop: '1px solid #0f172a', padding: '28px 24px', textAlign: 'center' }}>
        <p style={{ fontSize: 13, color: '#334155' }}>
          © 2026 Onyango Franklin Okoth · Founder of{' '}
          <a href="https://mysite.com" target="_blank" rel="noopener noreferrer" style={{ color: '#22d3ee', textDecoration: 'none' }}>OFO TECH</a>
          {' '}· Nairobi, Kenya
        </p>
      </footer>

      {/* Responsive helpers */}
      <style>{`
        .hide-mobile { display: flex; }
        .show-mobile { display: none; }
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{
      textAlign: 'center', marginBottom: 32, fontSize: 'clamp(24px, 3.5vw, 32px)', fontWeight: 900,
      background: 'linear-gradient(135deg, #22d3ee, #60a5fa)',
      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
    }}>
      {children}
    </h2>
  );
}

const CERTS = [
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2025', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'AWS Cloud Technical Essentials', issuer: 'Amazon Web Services', year: '2025', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Acyberschool Secure+ Certification', issuer: 'Africa Cybersecurity & AI Foundation', year: '2025', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Artificial Intelligence Training', issuer: 'ICT Authority Kenya', year: '2025', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Internet Governance', issuer: 'Internet Society', year: '2025', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'IBM Full-Stack Software Developer Assessment', issuer: 'IBM', year: '2025', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Python for Data Science, AI & Development', issuer: 'IBM', year: '2025', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Databases and SQL for Data Science (Python)', issuer: 'IBM', year: '2025', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Introduction to Cloud Computing', issuer: 'IBM', year: '2025', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Introduction to Web Dev — HTML, CSS, JS', issuer: 'IBM', year: '2025', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Getting Started with Git and GitHub', issuer: 'IBM', year: '2025', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'AI-Driven Certification (UOP)', issuer: 'IBM', year: '2024', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Google IT Security: Defense vs Digital Dark Arts', issuer: 'Google', year: '2025', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'System Administration & IT Infrastructure', issuer: 'Google', year: '2025', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Technical Support Fundamentals', issuer: 'Google', year: '2023', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'CCNAv7: Introduction to Networking', issuer: 'Cisco', year: '2022', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'CCNAv7: Enterprise Networking, Security & Automation', issuer: 'Cisco', year: '2023', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'CCNAv7: Network Security', issuer: 'Cisco', year: '2023', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Ethical Hacker', issuer: 'Cisco', year: '2023', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Junior Cybersecurity Analyst', issuer: 'Cisco', year: '2023', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Cyber Threat Management', issuer: 'Cisco', year: '2023', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Endpoint Security', issuer: 'Cisco', year: '2023', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Network Defense', issuer: 'Cisco', year: '2023', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Database Integration and Management', issuer: 'Microsoft', year: '2022', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Introduction to Microsoft Azure Cloud Services', issuer: 'Microsoft', year: '2021', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Health Information Technology Fundamentals', issuer: 'Johns Hopkins', year: '2025', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Security Fundamentals & Identity Management', issuer: 'Packt', year: '2025', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
  { name: 'Chinese Language Certification', issuer: 'Mahanaim College', year: '2025', link: 'https://www.credly.com/users/onyango-franklin-okoth' },
];
