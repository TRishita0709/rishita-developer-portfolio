import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Braces, Database, BrainCircuit, BriefcaseBusiness, GraduationCap, ExternalLink, FileText, Sparkles, MapPin } from 'lucide-react';

const skills = [
  { title: 'Frontend', icon: Code2, items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'TypeScript', 'Tailwind CSS'] },
  { title: 'Backend', icon: Braces, items: ['Python', 'FastAPI', 'Node.js', 'PHP', 'REST APIs'] },
  { title: 'Database', icon: Database, items: ['MySQL', 'MongoDB', 'SQLite'] },
  { title: 'AI / Data', icon: BrainCircuit, items: ['Pandas', 'NLP', 'Data Processing', 'Anomaly Detection'] },
];

const projects = [
  { number: '01', title: 'CARIVIX — Business Insights Platform', description: 'A business insights application that processes CSV and Excel data, supports text and voice-based queries, and surfaces useful metrics and anomalies.', stack: ['React', 'Python', 'FastAPI', 'Pandas', 'NLP'], detail: 'Built around a results-summary workflow with entity extraction, metric mapping, data summaries and anomaly detection.', type: 'Full Stack · Data Intelligence' },
  { number: '02', title: 'MERN E-commerce Application', description: 'A full-stack e-commerce project focused on a responsive shopping experience and a modular application architecture.', stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Docker'], detail: 'Explored a microservice-oriented architecture and containerized development workflow.', type: 'Full Stack · E-commerce', githubUrl: 'https://github.com/TRishita0709/E-commerce' },
  { number: '03', title: 'Voice-enabled AI Chatbot', description: 'A conversational application that lets users interact with an AI assistant through voice-enabled queries.', stack: ['Python', 'Django', 'Groq API'], detail: 'Combined a web backend with an AI-powered conversational workflow.', type: 'AI · Conversational App', githubUrl: 'https://github.com/TRishita0709/lumina' },
  { number: '04', title: 'Smart Campus Android App', description: 'An Android application concept for bringing common campus information and student workflows into one place.', stack: ['Kotlin', 'Android', 'Room'], detail: 'Includes app modules for announcements, assignments, attendance, examinations, notifications and timetable.', type: 'Mobile · Android', githubUrl: 'https://github.com/TRishita0709/smart-campus' },
];

const experiences = [
  { company: 'SAS Estetica', role: 'Junior MERN Stack Developer Intern', period: '3-month internship · 2026', description: 'Worked on responsive web application features using React and TypeScript, integrated REST APIs, and collaborated on frontend and backend workflows.', tags: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'PHP', 'MySQL', 'Git'] },
  { company: 'CARIVIX', role: 'App Developer Trainee', period: '2026', description: 'Contributed to a business insights platform using React and Python, including data upload, natural-language querying, metric summaries and anomaly detection.', tags: ['React', 'Python', 'FastAPI', 'Pandas', 'Data Processing'] },
  { company: 'Vault of Codes', role: 'Prompt Engineering Intern', period: 'Experience', description: 'Explored prompt engineering concepts and techniques for working effectively with AI tools.', tags: ['Prompt Engineering', 'AI'] },
  { company: 'AICTE', role: 'MERN Stack Intern', period: 'Internship', description: 'Developed foundational full-stack development skills through MERN stack internship work.', tags: ['MongoDB', 'Express', 'React', 'Node.js'] },
];

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Projects', '#projects'], ['Contact', '#contact']];
  const closeMenu = () => setMenuOpen(false);

  return <div className="site-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar"><a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">R</span><span>Rishita</span></a>
      <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>{links.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}<a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a></nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy"><div className="availability"><span className="status-dot"/> OPEN TO OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I'M</p><h1>Rishita<br/><span>Tammana</span></h1>
          <h2 className="hero-role">Full Stack Developer <i>·</i> React Developer <i>·</i> AI/ML Enthusiast</h2>
          <p className="hero-description">I build responsive web experiences, practical backend solutions, and AI-powered applications. I enjoy turning ideas into useful products through clean code and continuous learning.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button button-quiet" href="#contact">Get in touch <ArrowDown size={16}/></a></div>
          <div className="social-row"><a href="https://github.com/TRishita0709" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><span className="social-divider"/><span><MapPin size={16}/> Hyderabad, India</span></div>
        </div>
        <div className="hero-visual"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="profile-frame"><img className="profile-photo" src="/rishi%20pic.jpeg" alt="Rishita Tammana"/></div><div className="float-card card-code"><Braces size={17}/><span>Python Developer</span></div><div className="float-card card-ai"><Sparkles size={17}/><span>Curious about AI</span></div></div>
      </section>

      <section className="about section-wrap section-block" id="about"><SectionHeading eyebrow="A LITTLE ABOUT ME" title="Building things for the web."/><div className="about-grid"><div className="about-main"><p className="about-lead">I'm a Computer Science graduate specializing in <span>Artificial Intelligence & Machine Learning</span>, with hands-on experience across frontend development, backend APIs, and data-driven applications.</p><p>Through internships and personal projects, I've worked with React, TypeScript, Python, FastAPI, databases and modern development tools. I'm currently looking for opportunities where I can contribute, learn from a team, and grow as a software developer.</p><a className="text-link" href="mailto:rishita.tammana@example.com">Let's connect <ArrowUpRight size={16}/></a></div><div className="about-facts"><div><span className="fact-number">01</span><p>Frontend & full-stack development</p></div><div><span className="fact-number">02</span><p>APIs and data-driven applications</p></div><div><span className="fact-number">03</span><p>AI-powered product ideas</p></div></div></div></section>

      <section className="skills section-wrap section-block" id="skills"><SectionHeading eyebrow="WHAT I WORK WITH" title="My toolkit." text="Technologies I've used across internships, projects, and continuous learning."/><div className="skill-grid">{skills.map(({title, icon: Icon, items}) => <article className="skill-card" key={title}><div className="skill-card-top"><span className="skill-icon"><Icon size={20}/></span></div><h3>{title}</h3><div className="tag-list">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div></article>)}</div></section>

      <section className="experience section-wrap section-block" id="experience"><SectionHeading eyebrow="WHERE I'VE LEARNED" title="Experience & internships."/><div className="timeline">{experiences.map((job, i) => <article className="timeline-item" key={job.company}><div className="timeline-marker">0{i+1}</div><div className="timeline-content"><div className="timeline-head"><div><h3>{job.role}</h3><h4>{job.company}</h4></div><span className="period">{job.period}</span></div><p>{job.description}</p><div className="tag-list">{job.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div></article>)}</div></section>

      <section className="projects section-wrap section-block" id="projects"><SectionHeading eyebrow="SELECTED WORK" title="Projects I've built." text="A selection of applications and experiments that reflect what I enjoy building."/><div className="project-grid">{projects.map(project => <article className="project-card" key={project.number}><div className="project-top"><span className="project-number">{project.number} / PROJECT</span>{project.githubUrl && <a className="project-arrow" href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}><ArrowUpRight size={19}/></a>}</div><span className="project-type">{project.type}</span><h3>{project.title}</h3><p>{project.description}</p><p className="project-detail">{project.detail}</p><div className="tag-list">{project.stack.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></article>)}</div></section>

      <section className="education section-wrap section-block"><div className="education-card"><div className="education-icon"><GraduationCap size={24}/></div><div><span className="eyebrow">EDUCATION</span><h3>Bachelor's Degree in Computer Science & Engineering</h3><p>Bharat Institute of Engineering and Technology (BIET)</p><span className="education-note">Specialization in Artificial Intelligence & Machine Learning</span></div><span className="education-side">CSE · AIML</span></div></section>

      <section className="contact section-wrap section-block" id="contact"><div className="contact-panel"><span className="eyebrow">HAVE A ROLE OR PROJECT IN MIND?</span><h2>Let's build<br/><span>something meaningful.</span></h2><p>I'm open to entry-level software development opportunities in full-stack, frontend, backend and AI/ML roles.</p><a className="button button-primary" href="mailto:rishita.tammana@example.com">Say hello <Mail size={17}/></a><div className="contact-socials"><a href="https://github.com/TRishita0709" target="_blank" rel="noreferrer"><Github size={18}/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={18}/></a><a href="mailto:rishita.tammana@example.com"><Mail size={18}/></a></div></div></section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">R</span><span>Rishita</span></a><span>Designed & built with curiosity.</span><span>© {new Date().getFullYear()} Rishita Tammana</span></footer>
  </div>;
}

export default App;
