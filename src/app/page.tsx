'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BriefcaseBusiness,
  Check, Code2, Download, ExternalLink, FileText, GraduationCap,
  Mail, Menu, Phone, Send, Sparkles, X,
} from 'lucide-react'

const profile = {
  github: 'https://github.com/jiya-22',
  linkedin: 'https://www.linkedin.com/in/-92341000ji/',
  leetcode: 'https://leetcode.com/u/jiya22/',
  email: 'jiya220205@gmail.com',
  phone: '+91 9234173918',
}

const projects = [
  {
    number: '01', name: 'Interview Intelligence Platform', type: 'FULL-STACK PRODUCT',
    description: 'An interview-preparation platform to practice curated questions, explore companies, share interview experiences, and save useful content.',
    impact: 'Built with security and discovery at its core',
    features: ['JWT auth with httpOnly refresh cookies', 'Searchable, filterable & paginated APIs', 'Admin analytics with MongoDB aggregation', 'Cloudinary profile images & PDF resumes'],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Cloudinary'],
    repo: 'https://github.com/jiya-22/interview-intelligence-platform',
    visual: 'interview',
  },
  {
    number: '02', name: 'SAIL-VRS Portal', type: 'INDUSTRIAL TRAINING · SAIL-CET',
    description: 'A centralized employee Voluntary Retirement Scheme portal built to digitize retirement applications and replace manual administrative workflows.',
    impact: 'Digitizing complex employee retirement workflows',
    features: ['Eligibility & ACP verification', 'Compensation using Formulas A and B', 'Role-based Employee and Admin access', 'FCFS processing & status tracking'],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MySQL'],
    repo: 'https://github.com/jiya-22/sail-vrs-portal',
    visual: 'sail',
  },
]

const skillGroups = [
  { title: 'Programming languages', icon: Code2, items: ['C', 'C++', 'Java', 'Python', 'TypeScript', 'JavaScript'] },
  { title: 'Core computer science', icon: Sparkles, items: ['Data Structures & Algorithms (C++)', 'Object-Oriented Programming', 'DBMS'] },
  { title: 'Web development', icon: Code2, items: ['React', 'HTML', 'CSS', 'Backend Development'] },
  { title: 'Databases & tools', icon: BriefcaseBusiness, items: ['SQL', 'Git', 'GitHub', 'Electron'] },
  { title: 'AI / machine learning', icon: Sparkles, items: ['Supervised Learning', 'PyTorch', 'TensorFlow', 'FastAPI', 'Ollama'] },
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
        <a className="nav-resume" href="/resume.pdf" download="Jiya-Kumari-Resume.pdf">Download Resume <Download size={14} /></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}><span className="status-dot" /> COMPUTER SCIENCE · MAIT DELHI</motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .08 }}>Building thoughtful<br />digital <span>experiences.</span></motion.h1>
            <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .25 }}>I’m <strong>Jiya Kumari</strong> — a Computer Science student, full-stack developer, and AI/ML enthusiast turning complex ideas into useful products.</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35 }}>
              <a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17} /></a>
              <a className="button button-quiet" href="/resume.pdf" download="Jiya-Kumari-Resume.pdf"><Download size={16} /> Download Resume</a>
            </motion.div>
            <div className="social-row">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 size={17} /></a>
              <a className="linkedin-mark" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
              <a className="leetcode-mark" href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode">LC</a>
              <span className="social-divider" />
              <a className="email-link" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={13} /></a>
            </div>
          </div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="hero-glow" />
            <div className="code-window">
              <div className="window-bar"><div className="window-dots"><i /><i /><i /></div><span>jiya.tsx</span><span className="window-lock">⌘</span></div>
              <div className="code-content"><span className="code-muted">01</span><span><b>const</b> developer = {'{'}</span><span className="code-muted">02</span><span className="indent">name: <em>&apos;Jiya Kumari&apos;</em>,</span><span className="code-muted">03</span><span className="indent">focus: [</span><span className="code-muted">04</span><span className="indent2"><em>&apos;Full-stack&apos;</em>,</span><span className="code-muted">05</span><span className="indent2"><em>&apos;AI / ML&apos;</em>,</span><span className="code-muted">06</span><span className="indent2"><em>&apos;Problem solving&apos;</em></span><span className="code-muted">07</span><span className="indent">],</span><span className="code-muted">08</span><span className="indent">building: <b className="code-bool">true</b></span><span className="code-muted">09</span><span>{'}'};<i className="cursor" /></span></div>
              <div className="code-footer"><span><span className="live-dot" /> BUILDING WITH INTENTION</span><span>DELHI, IN</span></div>
            </div>
            <div className="float-chip chip-top"><span className="chip-icon purple">✳</span><span><b>8.85 / 10</b><small>CGPA at MAIT</small></span></div>
            <div className="float-chip chip-bottom"><span className="chip-icon blue">⌘</span><span><b>250+ solved</b><small>LeetCode problems</small></span></div>
            <div className="art-caption">CODE WITH PURPOSE <span>✦</span></div>
          </motion.div>
          <a className="scroll-hint" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <div className="ticker" aria-label="Areas of interest"><div className="ticker-track">{Array.from({ length: 2 }, (_, i) => <div className="ticker-set" key={i}><span>FULL-STACK DEVELOPMENT</span><i>✳</i><span>ARTIFICIAL INTELLIGENCE</span><i>✳</i><span>PRODUCT THINKING</span><i>✳</i><span>PROBLEM SOLVING</span><i>✳</i></div>)}</div></div>

        <section className="section-wrap section-pad about-section" id="about">
          <SectionLabel number="01" title="A little about me" />
          <div className="about-grid"><h2>Curiosity first.<br /><span>Engineering always.</span></h2><div className="about-copy"><p>I’m pursuing a B.Tech in Computer Science and Technology at <strong>Maharaja Agrasen Institute of Technology (MAIT), Delhi</strong>. I enjoy working across the stack—from designing clear interfaces to building reliable back-end systems.</p><p>My projects include an interview-preparation platform and an employee VRS portal developed during industrial training at SAIL-CET, Ranchi. I’m also exploring machine learning and sharpening my problem-solving skills through coding contests.</p><a className="text-link" href="#experience">More about my journey <ArrowRight size={15} /></a></div></div>
          <div className="stat-strip"><div><span>02</span><small>Featured projects</small></div><div><span>8.85</span><small>Current CGPA / 10</small></div><div><span>250<span className="plus">+</span></span><small>LeetCode problems</small></div><div><span>2024</span><small>Started at MAIT</small></div></div>
        </section>

        <section className="section-wrap section-pad skills-section" id="skills">
          <SectionLabel number="02" title="The toolkit" />
          <div className="section-heading-row"><h2>Tools I use to<br /><span>make things work.</span></h2><p>Technologies and concepts I’ve worked with across coursework, projects, and hands-on experience.</p></div>
          <div className="skills-grid">{skillGroups.map(({ title, icon: Icon, items }, i) => <motion.article className="skill-card" key={title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: i * .06 }}><div className="skill-card-head"><span className="skill-icon"><Icon size={17} /></span><span className="skill-index">0{i + 1}</span></div><h3>{title}</h3><div className="skill-tags">{items.map((item) => <span key={item}>{item}</span>)}</div></motion.article>)}</div>
        </section>

        <section className="section-wrap section-pad projects-section" id="projects">
          <SectionLabel number="03" title="Selected work" />
          <div className="section-heading-row"><h2>Ideas made<br /><span>into real things.</span></h2><p>End-to-end projects built to solve practical problems, with a focus on thoughtful workflows and dependable foundations.</p></div>
          <div className="project-list">{projects.map((project) => <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .5 }}>
            <div className={`project-visual ${project.visual}`}><div className="visual-glow" />{project.visual === 'interview' ? <InterviewVisual /> : <SailVisual />}<span className="visual-number">{project.number}</span><span className="visual-type">{project.type}</span></div>
            <div className="project-detail"><div className="project-title-row"><div><span className="project-kicker">{project.type}</span><h3>{project.name}</h3></div><a className="round-arrow" href={project.repo} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} GitHub repository`}><ArrowUpRight size={19} /></a></div><p>{project.description}</p><div className="project-subhead">HIGHLIGHTS</div><ul className="feature-list">{project.features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul><div className="project-bottom"><div className="stack-list">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div><a className="repo-link" href={project.repo} target="_blank" rel="noreferrer"><Code2 size={15} /> Source code <ExternalLink size={12} /></a></div></div>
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
            <article className="timeline-item"><div className="timeline-date">MAIT · CAMPUS</div><div className="timeline-marker"><span /></div><div className="timeline-content"><div className="timeline-type">TECHNICAL EXPERIENCE</div><h3>IETE Society <span>· TechXtract</span></h3><p className="timeline-org">Graphic Designing Department</p><p>Contributed to finance coordination, technical event execution, and Vision IAS volunteering initiatives; collaborated with teams on event operations.</p></div></article>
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

        <section className="contact-section" id="contact"><div className="contact-glow" /><div className="section-wrap contact-inner"><SectionLabel number="09" title="Let’s connect" /><div className="contact-grid"><div><h2>Have something<br />good in <span>mind?</span></h2><p>I’m always glad to connect about engineering, thoughtful products, or opportunities to learn and contribute.</p><div className="contact-links"><a href={`mailto:${profile.email}`}><Mail size={16} />{profile.email}<ArrowUpRight size={14} /></a><a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone size={16} />{profile.phone}<ArrowUpRight size={14} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><span className="contact-linkedin">in</span>LinkedIn<ArrowUpRight size={14} /></a></div></div><form className="contact-form" onSubmit={submitContact}><div className="form-row"><label>Your name<input name="name" required minLength={2} autoComplete="name" placeholder="Jane Doe" /></label><label>Email address<input name="email" type="email" required autoComplete="email" placeholder="jane@example.com" /></label></div><label>What’s on your mind?<textarea name="message" required minLength={10} rows={4} placeholder="Tell me a little about it…" /></label><div className="form-bottom"><span>{sent ? 'Your email app should open with your message.' : 'Opens your email app to send directly.'}</span><button className="button button-primary" type="submit">Send a message <Send size={14} /></button></div></form></div></div></section>
      </main>

      <footer className="site-footer"><div className="section-wrap footer-inner"><a href="#home" className="wordmark">JK<span>.</span></a><span>Designed & built with care by Jiya Kumari</span><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={13} /></a></div></footer>
    </>
  )
}

function SectionLabel({ number, title }: { number: string; title: string }) {
  return <div className="section-label"><span>{number}</span><span className="label-line" /><span>{title}</span></div>
}

function InterviewVisual() {
  return <div className="dashboard-mock"><div className="mock-sidebar"><i /><i /><i /><i /></div><div className="mock-main"><div className="mock-heading"><b>Interview preparation</b><span>✳</span></div><div className="mock-sub">Practice, explore, and share.</div><div className="mock-stats"><div><small>DISCOVER</small><b>Questions</b></div><div><small>EXPLORE</small><b>Companies</b></div><div><small>CONNECT</small><b>Stories</b></div></div><div className="mock-list"><span><i /> Curated questions <b>Browse</b></span><span><i /> Company interviews <b>Explore</b></span><span><i /> Saved content <b>Review</b></span></div></div></div>
}

function SailVisual() {
  return <div className="sail-mock"><div className="sail-top"><span className="sail-emblem">S</span><span>SAIL <small>VRS PORTAL</small></span><span className="admin-pill">EMPLOYEE PORTAL</span></div><div className="sail-welcome">Voluntary Retirement Scheme <span>Application dashboard</span></div><div className="sail-progress"><div><small>APPLICATION STATUS</small><b>In review</b></div><div className="progress-track"><i /></div><div className="sail-steps"><span className="done">✓<small>Submitted</small></span><span className="active">2<small>Verification</small></span><span>3<small>Decision</small></span></div></div></div>
}

export default App
