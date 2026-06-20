import './App.css'

const skills = [
  'React',
  'JavaScript',
  'HTML5',
  'CSS3',
  'Responsive Design',
  'UI/UX Basics',
  'Git & GitHub',
  'Vite'
]

const projects = [
  {
    title: 'Personal Portfolio',
    description: 'A polished portfolio website built to present work clearly, highlight skills, and encourage contact.',
    tech: ['React', 'CSS', 'Responsive']
  },
  {
    title: 'Creative Landing Pages',
    description: 'Conversion-focused landing pages designed for strong visuals, clear messaging, and smooth user flow.',
    tech: ['JavaScript', 'HTML', 'UI Design']
  },
  {
    title: 'Dashboard UI Concepts',
    description: 'Clean interface concepts focused on readability, organization, and accessible design decisions.',
    tech: ['React', 'Components', 'UX']
  }
]

const socials = [
  { label: 'GitHub', icon: 'GH', href: '#' },
  { label: 'LinkedIn', icon: 'in', href: '#' },
  { label: 'Email', icon: '@', href: 'mailto:hello@ashika.dev' }
]

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <nav>
          <a href="#home" className="logo">Ashika</a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div>
              <span className="badge">Available for freelance work</span>
              <p className="eyebrow">Frontend Developer</p>
              <h1>Building thoughtful web experiences</h1>
              <p className="hero-text">
                I create clean, modern websites that turn ideas into engaging digital experiences.
              </p>
              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">See Projects</a>
                <a href="#contact" className="btn btn-secondary">Let’s Talk</a>
              </div>
              <div className="social-links">
                {socials.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                    <span className="social-icon">{social.icon}</span>
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-card-top">
                <span>Currently focused on</span>
                <strong>React & UI design</strong>
              </div>
              <div className="hero-card-stats">
                <div>
                  <strong>3+</strong>
                  <span>Projects</span>
                </div>
                <div>
                  <strong>100%</strong>
                  <span>Responsive</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-heading">
            <p className="eyebrow">About</p>
            <h2>About me</h2>
          </div>
          <p className="about-text">
            I’m a frontend developer who enjoys building interfaces that are both visually appealing and easy to use.
            My approach combines creativity, structure, and attention to detail so every project feels polished and purposeful.
          </p>
        </section>

        <section className="section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">Skills</p>
            <h2>Tools I work with</h2>
          </div>
          <div className="skills-grid">
            {skills.map((skill) => (
              <span key={skill} className="skill-pill">{skill}</span>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">Projects</p>
            <h2>Selected work</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-heading">
            <p className="eyebrow">Contact</p>
            <h2>Let’s work together</h2>
          </div>
          <a href="mailto:hello@ashika.dev" className="contact-link">hello@ashika.dev</a>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 Ashika — Designed and built with React.</p>
      </footer>
    </div>
  )
}

export default App
