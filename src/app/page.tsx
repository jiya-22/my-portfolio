'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness,
  Boxes, BrainCircuit, Check, Code2, Database, Download, ExternalLink,
  FileText, GraduationCap, Mail, Menu, Moon, Send, Server, Sparkles, Sun,
  Workflow, X, type LucideIcon,
} from 'lucide-react'

const profile = {
  github: 'https://github.com/jiya-22',
  linkedin: 'https://www.linkedin.com/in/-92341000ji/',
  leetcode: 'https://leetcode.com/u/jiya22/',
  email: 'jiya220205@gmail.com',
}

type PortfolioProject = {
  name: string
  type: string
  description: string
  impact: string
  features: string[]
  stack: string[]
  repo: string
  repoName: string
  demo: string | null
}

const projects: PortfolioProject[] = [
  {
    name: 'Interview Intelligence Platform', type: 'FULL-STACK PRODUCT',
    description: 'An interview-preparation platform to practice curated questions, explore companies, share interview experiences, and save useful content.',
    impact: 'Built with security and discovery at its core',
    features: ['JWT auth with httpOnly refresh cookies', 'Searchable, filterable & paginated APIs', 'Admin analytics with MongoDB aggregation', 'Cloudinary profile images & PDF resumes'],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Cloudinary'],
    repo: 'https://github.com/jiya-22/interview-intelligence-platform',
    repoName: 'interview-intelligence-platform',
    demo: null,
  },
  {
    name: 'SAIL-VRS Portal', type: 'INDUSTRIAL TRAINING · SAIL-CET',
    description: 'A centralized employee Voluntary Retirement Scheme portal built to digitize retirement applications and replace manual administrative workflows.',
    impact: 'Digitizing complex employee retirement workflows',
    features: ['Eligibility & ACP verification', 'Compensation using Formulas A and B', 'Role-based Employee and Admin access', 'FCFS processing & status tracking'],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MySQL'],
    repo: 'https://github.com/jiya-22/sail-vrs-portal',
    repoName: 'sail-vrs-portal',
    demo: null,
  },
]

type SkillItem = { name: string; logo?: string; conceptIcon?: LucideIcon }

const skillGroups: { title: string; icon: LucideIcon; items: SkillItem[] }[] = [
  { title: 'Programming languages', icon: Code2, items: [
    { name: 'C', logo: 'c' }, { name: 'C++', logo: 'cplusplus' }, { name: 'Java', logo: 'java' },
    { name: 'Python', logo: 'python' }, { name: 'TypeScript', logo: 'typescript' }, { name: 'JavaScript', logo: 'javascript' },
  ] },
  { title: 'Core computer science', icon: Sparkles, items: [
    { name: 'Data Structures & Algorithms (C++)', conceptIcon: Workflow },
    { name: 'Object-Oriented Programming', conceptIcon: Boxes }, { name: 'DBMS', conceptIcon: Database },
  ] },
  { title: 'Web development', icon: Code2, items: [
    { name: 'React', logo: 'react' }, { name: 'HTML', logo: 'html5' }, { name: 'CSS', logo: 'css3' },
    { name: 'Backend Development', conceptIcon: Server },
  ] },
  { title: 'Databases & tools', icon: BriefcaseBusiness, items: [
    { name: 'SQL', conceptIcon: Database }, { name: 'Git', logo: 'git' }, { name: 'GitHub', logo: 'github' }, { name: 'Electron', logo: 'electron' },
  ] },
  { title: 'AI / machine learning', icon: Sparkles, items: [
    { name: 'Supervised Learning', conceptIcon: BrainCircuit }, { name: 'PyTorch', logo: 'pytorch' },
    { name: 'TensorFlow', logo: 'tensorflow' }, { name: 'FastAPI', logo: 'fastapi' }, { name: 'Ollama', logo: 'ollama' },
  ] },
]

const milestones = [
  ['Logitech AI/ML Quiz', 'Demonstrated AI/ML fundamentals and problem-solving knowledge.'],
  ['Smart India Hackathon', 'Qualified in the internal round.'],
  ['Flipkart GRiD 5.0', 'Cleared initial screening rounds.'],
  ['Girls Wanna Code', 'Cleared initial screening rounds.'],
  ['Hack JNU 4.0', 'Participated in a 48-hour software development hackathon focused on rapid MVP prototyping.'],
]

const navItems = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience'], ['Education', '#education'], ['Contact', '#contact']]

type Repo = { name: string; description: string | null; html_url: string; language: string | null; stargazers_count: number; fork: boolean }

const featuredRepositories: Repo[] = [
  { name: 'interview-intelligence-platform', description: 'Full-stack interview preparation platform for questions, companies, interview experiences, resumes, and activity tracking.', html_url: 'https://github.com/jiya-22/interview-intelligence-platform', language: 'JavaScript', stargazers_count: 0, fork: false },
  { name: 'sail-vrs-portal', description: 'Full-stack SAIL VRS workflow portal with eligibility, compensation, applications, and role-based administration.', html_url: 'https://github.com/jiya-22/sail-vrs-portal', language: 'TypeScript', stargazers_count: 0, fork: false },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [repos, setRepos] = useState<Repo[]>(featuredRepositories)
  const [repoStatus, setRepoStatus] = useState<'loading' | 'ready'>('loading')
  const [sent, setSent] = useState(false)
  const [comingSoon, setComingSoon] = useState<string | null>(null)

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') {
      document.documentElement.dataset.theme = savedTheme
    }
  }, [])

  function toggleTheme() {
    const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = nextTheme
    window.localStorage.setItem('portfolio-theme', nextTheme)
  }

  useEffect(() => {
    fetch('https://api.github.com/users/jiya-22/repos?sort=updated&per_page=100')
      .then((response) => { if (!response.ok) throw new Error('GitHub API unavailable'); return response.json() as Promise<Repo[]> })
      .then((data) => {
        const selected = data.filter((repo) => !repo.fork && ['interview-intelligence-platform', 'sail-vrs-portal', 'Fake_newsDetection'].includes(repo.name))
        if (selected.length > 0) setRepos(selected)
        setRepoStatus('ready')
      })
      .catch(() => setRepoStatus('ready'))
  }, [])

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio inquiry from ${String(form.get('name'))}`)
    const body = encodeURIComponent(`From: ${String(form.get('name'))} (${String(form.get('email'))})\n\n${String(form.get('message'))}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <>
      <header className="site-header">
        <a href="#home" className="wordmark" aria-label="Jiya Kumari home">JK<span>.</span></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Toggle light and dark color theme" title="Toggle light and dark color theme">
          <Sun className="theme-icon--sun" size={17} aria-hidden="true" />
          <Moon className="theme-icon--moon" size={17} aria-hidden="true" />
        </button>
        <a className="nav-resume" href="/resume.pdf" download="Jiya-Kumari-Resume.pdf">Download Resume <Download size={14} /></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}><span className="status-dot" /> COMPUTER SCIENCE · MAIT DELHI</motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .08 }}>Building thoughtful<br />digital <span>experiences.</span></motion.h1>
            <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .25 }}>I’m <strong>Jiya Kumari</strong> — a Computer Science student, full-stack developer, and AI/ML enthusiast turning complex ideas into useful products.</motion.p>
            <div className="social-row">
              <a className="social-link social-link--github" href={profile.github} target="_blank" rel="noreferrer">
                <span className="social-icon" aria-hidden="true" /><span>GitHub</span><ArrowUpRight className="social-link-arrow" size={13} aria-hidden="true" />
              </a>
              <a className="social-link social-link--linkedin" href={profile.linkedin} target="_blank" rel="noreferrer">
                <span className="social-icon" aria-hidden="true" /><span>LinkedIn</span><ArrowUpRight className="social-link-arrow" size={13} aria-hidden="true" />
              </a>
              <a className="social-link social-link--leetcode" href={profile.leetcode} target="_blank" rel="noreferrer">
                <span className="social-icon" aria-hidden="true" /><span>LeetCode</span><ArrowUpRight className="social-link-arrow" size={13} aria-hidden="true" />
              </a>
            </div>
            <a className="email-link social-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={13} /></a>
          </div>
          <a className="scroll-hint" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <div className="ticker" aria-label="Areas of interest"><div className="ticker-track">{Array.from({ length: 2 }, (_, i) => <div className="ticker-set" key={i}><span>FULL-STACK DEVELOPMENT</span><i>✳</i><span>ARTIFICIAL INTELLIGENCE</span><i>✳</i><span>PRODUCT THINKING</span><i>✳</i><span>PROBLEM SOLVING</span><i>✳</i></div>)}</div></div>

        <section className="section-wrap section-pad about-section" id="about">
          <SectionLabel number="01" title="A little about me" />
          <div className="about-grid"><h2>Curiosity first.<br /><span>Engineering always.</span></h2><div className="about-copy"><p>I’m pursuing a B.Tech in Computer Science and Technology at <strong>Maharaja Agrasen Institute of Technology (MAIT), Delhi</strong>. I enjoy working across the stack—from designing clear interfaces to building reliable back-end systems.</p><p>My projects include an interview-preparation platform and an employee VRS portal developed during industrial training at SAIL-CET, Ranchi. I’m also exploring machine learning and sharpening my problem-solving skills through coding contests.</p><a className="text-link" href="#experience">More about my journey <ArrowRight size={15} /></a></div></div>
          <div className="stat-strip"><div><span>8.85</span><small>Current CGPA / 10</small></div><div><span>250<span className="plus">+</span></span><small>LeetCode problems</small></div><div><span>2024</span><small>Started at MAIT</small></div></div>
        </section>

        <section className="section-wrap section-pad skills-section" id="skills">
          <SectionLabel number="02" title="The toolkit" />
          <div className="section-heading-row"><h2>Tools I use to<br /><span>make things work.</span></h2><p>Technologies and concepts I’ve worked with across coursework, projects, and hands-on experience.</p></div>
          <div className="skills-grid">{skillGroups.map(({ title, icon: Icon, items }, i) => <motion.article className="skill-card" key={title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: i * .06 }}><div className="skill-card-head"><span className="skill-icon"><Icon size={17} /></span><span className="skill-index">0{i + 1}</span></div><h3>{title}</h3><div className="skill-tags">{items.map((item) => { const ConceptIcon = item.conceptIcon; return <span className="skill-tag" key={item.name}>{item.logo ? <i className={`skill-logo skill-logo--${item.logo}`} style={{ backgroundImage: `url(/skills/${item.logo}.svg)` }} aria-hidden="true" /> : ConceptIcon ? <ConceptIcon className="skill-concept-icon" size={14} aria-hidden="true" /> : null}{item.name}</span> })}</div></motion.article>)}</div>
        </section>

        <section className="section-wrap section-pad projects-section" id="projects">
          <SectionLabel number="03" title="Selected work" />
          <div className="section-heading-row projects-heading"><h2>Ideas made<br /><span>into real things.</span></h2></div>
          <div className="project-list">{projects.map((project) => <motion.article className="project-card" key={project.name} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .5 }}>
            <div className="project-detail">
              <span className="project-kicker">{project.type}</span>
              <div className="project-title-row"><h3>{project.name}</h3>{project.demo ? <a className="round-arrow" href={project.demo} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live demo`}><ArrowUpRight size={19} /></a> : <div className="project-arrow-wrap"><button className="round-arrow" type="button" aria-label={`${project.name} deployment coming soon`} aria-expanded={comingSoon === project.name} onClick={() => setComingSoon(comingSoon === project.name ? null : project.name)}><ArrowUpRight size={19} /></button>{comingSoon === project.name && <motion.span className="coming-soon-note" role="status" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>Deployment coming soon!</motion.span>}</div>}</div>
              <span className="project-demo-status">DEMO · COMING SOON</span>
              <p>{project.description}</p>
              <div className="project-subhead">HIGHLIGHTS</div>
              <ul className="feature-list">{project.features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul>
              <div className="project-bottom"><div className="stack-list">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div><a className="repo-link" href={project.repo} target="_blank" rel="noreferrer"><Code2 size={15} /> {project.repoName} <ExternalLink size={12} /></a></div>
            </div>
          </motion.article>)}</div>
        </section>

        <section className="section-wrap section-pad github-section" id="github">
          <SectionLabel number="04" title="Around GitHub" />
          <div className="github-head"><div><h2>Open work.<br /><span>Public repos.</span></h2><p>Selected public repositories, loaded directly from GitHub.</p></div><a className="button button-outline" href={profile.github} target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={15} /></a></div>
          {repoStatus === 'loading' && <div className="repo-grid"><p className="repo-message">Fetching public repositories…</p></div>}
          {repoStatus === 'ready' && <div className="repo-grid">{repos.map((repo) => <a className="repo-card" key={repo.name} href={repo.html_url} target="_blank" rel="noreferrer"><div className="repo-card-top"><Code2 size={17} /><ArrowUpRight size={15} /></div><h3>{repo.name.replaceAll('_', ' ')}</h3><p>{repo.description || 'Public repository by Jiya Kumari.'}</p><div className="repo-meta"><span>{repo.language || 'Repository'}</span><span>View repository <ArrowRight size={12} /></span></div></a>)}</div>}
        </section>

        <section className="section-wrap section-pad experience-section" id="experience">
          <SectionLabel number="05" title="Experience" />
          <div className="timeline">
            <article className="timeline-item"><div className="timeline-date">JUN 2026 — JUL 2026</div><div className="timeline-marker"><span /></div><div className="timeline-content"><div className="timeline-type">INDUSTRIAL TRAINING</div><h3>Summer Intern <span>· SAIL</span></h3><p className="timeline-org">Steel Authority of India Limited · SAIL-CET, Ranchi</p><p>Worked on a full-stack employee Voluntary Retirement Scheme portal. Contributed to role-based access, document verification, employee eligibility and ACP checks, compensation calculations, and application status tracking.</p><a className="text-link" href="https://github.com/jiya-22/sail-vrs-portal" target="_blank" rel="noreferrer">Explore the project <ArrowUpRight size={14} /></a></div></article>
            <article className="timeline-item leadership"><div className="timeline-date">SEP 2024 – PRESENT</div><div className="timeline-marker"><span /></div><div className="timeline-content"><div className="timeline-type">GRAPHICS LEADERSHIP</div><h3>Graphics Head</h3><p className="timeline-org">IETE Society, MAIT</p><p>Leading graphics-related activities and design work. Contributing to the visual identity and creative requirements of the society. Coordinating graphics-related tasks and supporting society initiatives.</p></div></article>
            <article className="timeline-item leadership"><div className="timeline-date">2025 – PRESENT</div><div className="timeline-marker"><span /></div><div className="timeline-content"><div className="timeline-type">GRAPHICS TEAM COORDINATION</div><h3>Graphics Team Coordinator</h3><p className="timeline-org">TechXtract, MAIT</p><p>Working as part of the graphics team. Coordinating graphics-related activities and design tasks. Contributing to visual content and creative requirements. Collaborating with team members to deliver graphics for TechXtract initiatives.</p></div></article>
          </div>
        </section>

        <section className="section-wrap section-pad education-section" id="education">
          <SectionLabel number="06" title="Education" />
          <div className="education-panel"><div className="education-emblem"><GraduationCap size={25} /></div><div><span className="timeline-type">2024 — PRESENT</span><h2>Bachelor of Technology</h2><p>Computer Science and Technology</p><strong>Maharaja Agrasen Institute of Technology (MAIT), Delhi</strong></div><div className="education-score"><span>CGPA</span><strong>8.85 <small>/ 10</small></strong></div></div>
        </section>

        <section className="section-wrap section-pad wins-section" id="achievements">
          <SectionLabel number="07" title="Beyond the build" />
          <div className="wins-grid"><div className="contest-card"><div className="contest-head"><span className="contest-icon">⌁</span><span>COMPETITIVE PROGRAMMING</span></div><div className="contest-number">250<span>+</span></div><div className="contest-label">problems solved on LeetCode</div><div className="rating-line"><span>MAX CONTEST RATING</span><strong>1443</strong></div><p>Participated in timed coding contests on LeetCode, CodeChef, and Codeforces to practice algorithmic problem-solving.</p><a className="text-link" href={profile.leetcode} target="_blank" rel="noreferrer">View LeetCode profile <ArrowUpRight size={14} /></a></div>
            <div className="hackathons"><h2>Curious by nature.<br /><span>Competitive by choice.</span></h2><div className="achievement-list">{milestones.map(([name, detail], i) => <div className="achievement-row" key={name}><span className="achievement-index">0{i + 1}</span><div><h3>{name}</h3><p>{detail}</p></div><Sparkles size={15} /></div>)}</div></div></div>
        </section>

        <section className="section-wrap section-pad resume-section" id="resume">
          <SectionLabel number="08" title="Résumé" />
          <div className="resume-card"><div className="resume-icon"><FileText size={24} /></div><div className="resume-copy"><span className="project-kicker">ONE PAGE · PDF</span><h2>A closer look at my journey.</h2><p>View the original résumé in your browser or download the PDF.</p></div><div className="resume-actions"><a className="button button-primary" href="/resume.pdf" target="_blank" rel="noreferrer"><FileText size={15} /> View Resume</a><a className="button button-quiet" href="/resume.pdf" download="Jiya-Kumari-Resume.pdf"><Download size={15} /> Download PDF</a></div></div>
          <div className="resume-preview"><iframe src="/resume.pdf#view=FitH" title="Jiya Kumari résumé PDF preview" /></div>
        </section>

        <section className="contact-section" id="contact"><div className="contact-glow" /><div className="section-wrap contact-inner"><SectionLabel number="09" title="Let’s connect" /><div className="contact-grid"><div><h2>Have something<br />good in <span>mind?</span></h2><p>I’m always glad to connect about engineering, thoughtful products, or opportunities to learn and contribute.</p><div className="contact-links"><a href={`mailto:${profile.email}`}><Mail size={16} />{profile.email}<ArrowUpRight size={14} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><span className="contact-linkedin">in</span>LinkedIn<ArrowUpRight size={14} /></a></div></div><form className="contact-form" onSubmit={submitContact}><div className="form-row"><label>Your name<input name="name" required minLength={2} autoComplete="name" placeholder="Jane Doe" /></label><label>Email address<input name="email" type="email" required autoComplete="email" placeholder="jane@example.com" /></label></div><label>What’s on your mind?<textarea name="message" required minLength={10} rows={4} placeholder="Tell me a little about it…" /></label><div className="form-bottom"><span>{sent ? 'Your email app should open with your message.' : 'Opens your email app to send directly.'}</span><button className="button button-primary" type="submit">Send a message <Send size={14} /></button></div></form></div></div></section>
      </main>

      <footer className="site-footer"><div className="section-wrap footer-inner"><a href="#home" className="wordmark">JK<span>.</span></a><span>Designed & built with care by Jiya Kumari</span><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={13} /></a></div></footer>
    </>
  )
}

function SectionLabel({ number, title }: { number: string; title: string }) {
  return <div className="section-label"><span>{number}</span><span className="label-line" /><span>{title}</span></div>
}

export default App
