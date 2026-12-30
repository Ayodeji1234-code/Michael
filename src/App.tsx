
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  Menu,
  X,
  Mail,
  MapPin,
  Code2,
} from "lucide-react";
import "./App.css";

// ==========================================
// PROJECTS
// ==========================================

const projects = [
  {
    number: "01",
    name: "MK_SHOT_IT",
    category: "PHOTOGRAPHY PORTFOLIO",
    description:
      "A modern photography portfolio website designed to showcase creative work, photography services and provide clients with a simple WhatsApp-based booking experience.",
    technologies: ["React", "TypeScript", "CSS", "Vite"],
    type: "Creative Portfolio",
    link: "https://mk-shot-it.netlify.app/",
    linkText: "Visit website",
  },
  {
    number: "02",
    name: "Chef_Ola_Studio",
    category: "CREATIVE STUDIO WEBSITE",
    description:
      "A premium portfolio website for a creative professional, showcasing photography, videography, visual storytelling and creative media production.",
    technologies: ["React", "TypeScript", "Framer Motion", "CSS"],
    type: "Creative Business",
    link: "https://chef-ola-studio.vercel.app/",
    linkText: "Visit website",
  },
  {
    number: "03",
    name: "Favoured Tribe Foundation",
    category: "FULL-STACK DEVELOPMENT",
    description:
      "A website for a nonprofit organization focused on education, family empowerment and child protection.",
    technologies: ["React", "TypeScript", "Node.js", "Express", "Supabase"],
    type: "Nonprofit",
    link: "https://favored-tribe-foundation.vercel.app/",
    linkText: "Visit website",
  },
  {
    number: "04",
    name: "Yara's Bite Kitchen",
    category: "WEB DEVELOPMENT",
    description:
      "A food business website featuring a product catalogue, shopping cart and WhatsApp-based ordering experience.",
    technologies: ["React", "TypeScript", "CSS"],
    type: "Business",
    link: "https://yaras-bite-kitchen.vercel.app/",
    linkText: "Visit website",
  },
];

// ==========================================
// SKILLS
// ==========================================

const skillGroups = [
  {
    title: "Backend Development",
    number: "01",
    skills: [
      "Python",
      "Django",
      "FastAPI",
      "Node.js",
      "Express",
      "REST APIs",
      "OOP",
    ],
  },
  {
    title: "Frontend Development",
    number: "02",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
    ],
  },
  {
    title: "Tools & Technologies",
    number: "03",
    skills: [
      "Git",
      "GitHub",
      "Streamlit",
      "SQL",
      "PostgreSQL",
      "Supabase",
      "Vite",
    ],
  },
];

// ==========================================
// NAVIGATION
// ==========================================

const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
];

// ==========================================
// CONTACT INFORMATION
// ==========================================

const emailAddress = "ogunnaikemichael2020@gmail.com";
const whatsappLink = "https://wa.me/2347084855314";

// ==========================================
// MAIN APP
// ==========================================

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      {/* NAVIGATION */}

      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">M.</span>
          <span className="brand-name">MICHAEL OGUNNAIKE</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            className="nav-contact"
            onClick={closeMenu}
          >
            Let's Talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      {/* HERO */}

      <section className="hero-section" id="home">
        <div className="hero-topline">
          <span>PORTFOLIO / 2026</span>

          <span className="availability">
            <span className="availability-dot"></span>
            OPEN TO OPPORTUNITIES
          </span>
        </div>

        <div className="hero-layout">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="eyebrow">
              HELLO, I'M MICHAEL
            </p>

            <h1>
  I turn
  <br />
  <span>ideas</span> into
  <br />
  working <em>software.</em>
</h1>

            <p className="hero-description">
              I'm <strong>Michael Okikiola Ogunnaike</strong>,
              a Python and Full-Stack Developer passionate about
              building practical software solutions, backend
              systems and web applications that make everyday
              processes easier.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="button-primary">
                Explore my work
                <ArrowUpRight size={17} />
              </a>

              <a href="#about" className="button-text">
                More about me
                <ArrowDown size={16} />
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/Ayodeji1234-code"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <span>↗</span>
              </a>

              <a
                href="https://www.linkedin.com/in/ogunnaike-michael"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <span>↗</span>
              </a>

              <a href={`mailto:${emailAddress}`}>
                Email <span>↗</span>
              </a>
            </div>
          </motion.div>

          {/* PORTRAIT */}

          <motion.div
            className="hero-portrait-area"
            initial={{ opacity: 0, x: 45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
          >
            <div className="portrait-decoration">
              <span>PYTHON</span>
              <span>BACKEND</span>
              <span>DEVELOPMENT</span>
            </div>

            <div className="portrait-image">
              <div className="portrait-fallback">
                MO
              </div>

              <img
                src="/images/profile.jpg"
                alt="Michael Okikiola Ogunnaike"
                onError={(event) => {
                  event.currentTarget.style.opacity = "0";
                }}
              />

              <div className="portrait-index">
                <span>01 / 01</span>
                <span>THE DEVELOPER</span>
              </div>
            </div>

            <div className="portrait-note">
              <span className="note-line"></span>

              <p>
                Curious mind.
                <br />
                Practical solutions.
              </p>
            </div>

            <div className="hero-side-number">
              01
            </div>
          </motion.div>
        </div>

        <div className="hero-bottom">
          <span>BASED IN NIGERIA</span>

          <span>
            SOFTWARE DEVELOPMENT · BACKEND ENGINEERING
          </span>

          <a href="#about">
            SCROLL TO EXPLORE <ArrowDown size={13} />
          </a>
        </div>
      </section>

      {/* ABOUT */}

      <section
        className="intro-section section-padding"
        id="about"
      >
        <div className="section-heading">
          <span className="section-number">
            01 / ABOUT
          </span>

          <span className="section-line"></span>
        </div>

        <div className="intro-grid">
          <h2>
            More than just
            <br />
            writing <em>code.</em>
          </h2>

          <div className="intro-content">
            <p className="intro-lead">
              I enjoy turning ideas and real-world challenges
              into useful digital experiences.
            </p>

            <p>
              My development journey is centred on Python,
              backend engineering and full-stack web development.
              I enjoy understanding how things work behind the
              scenes, designing application logic and creating
              solutions that make processes more efficient.
            </p>

            <p>
              I work with technologies such as Python, Django,
              FastAPI, Node.js, Express, React and TypeScript.
              I enjoy building systems that people can actually
              interact with, from backend applications to
              websites for businesses and organizations.
            </p>

            <a
              href="#projects"
              className="underlined-link"
            >
              Explore selected projects
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* SKILLS */}

      <section
        className="skills-section section-padding"
        id="skills"
      >
        <div className="section-heading">
          <span className="section-number">
            02 / EXPERTISE
          </span>

          <span className="section-line"></span>
        </div>

        <div className="section-title-row">
          <h2>
            Tools of
            <br />
            the <em>trade.</em>
          </h2>

          <p>
            Technologies and tools I use to develop,
            experiment and bring ideas to life.
          </p>
        </div>

        <div className="skills-list">
          {skillGroups.map((group) => (
            <div
              className="skill-row"
              key={group.number}
            >
              <span className="skill-number">
                {group.number}
              </span>

              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

              <ArrowUpRight
                className="skill-arrow"
                size={20}
              />
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}

      <section
        className="projects-section section-padding"
        id="projects"
      >
        <div className="section-heading">
          <span className="section-number">
            03 / SELECTED WORK
          </span>

          <span className="section-line"></span>
        </div>

        <div className="section-title-row projects-title">
          <h2>
            Things I've
            <br />
            <em>built.</em>
          </h2>

          <p>
            A selection of projects that reflect my learning,
            problem-solving approach and development experience.
          </p>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6 }}
            >
              <span className="project-number">
                {project.number}
              </span>

              <div className="project-main">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-action">
                <span className="project-type">
                  {project.type}
                </span>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.linkText}
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* EDUCATION */}

      <section
        className="education-section section-padding"
        id="education"
      >
        <div className="section-heading">
          <span className="section-number">
            04 / EDUCATION
          </span>

          <span className="section-line"></span>
        </div>

        <div className="education-grid">
          <h2>
            Always
            <br />
            <em>learning.</em>
          </h2>

          <div className="education-details">
            <div className="education-item">
              <span className="education-label">
                ACADEMIC BACKGROUND
              </span>

              <h3>
                Olabisi Onabanjo University
              </h3>

             <p>
  Medical Laboratory Science <span className="study-status">(In View)</span>
</p>
            </div>

            <div className="education-item">
              <span className="education-label">
                TECHNICAL TRAINING
              </span>

              <h3>
                Rubies Code School
              </h3>

              <p>
                Python Development
              </p>
            </div>

            <span className="education-note">
              Building knowledge across science, technology
              and software development through formal education,
              technical training and continuous learning.
            </span>
          </div>
        </div>
      </section>

      {/* CONTACT */}

      <section
        className="contact-section section-padding"
        id="contact"
      >
        <div className="section-heading">
          <span className="section-number">
            05 / CONTACT
          </span>

          <span className="section-line"></span>
        </div>

        <div className="contact-content">
          <span className="eyebrow">
            HAVE A PROJECT IN MIND?
          </span>

          <h2>
            Let's make
            <br />
            something <em>work.</em>
          </h2>

          <p>
            I'm open to meaningful collaborations, development
            opportunities and conversations about building
            useful software solutions.
          </p>

          <div className="contact-actions">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="contact-button"
            >
              Chat on WhatsApp
              <ArrowUpRight size={19} />
            </a>

            <a
              href={`mailto:${emailAddress}`}
              className="underlined-link"
            >
              Send me an email
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="contact-details">
            <div>
              <MapPin size={16} />
              <span>Nigeria</span>
            </div>

            <a href={`mailto:${emailAddress}`}>
              <Mail size={16} />
              <span>{emailAddress}</span>
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              <span>WhatsApp</span>
              <span>07084855314</span>
            </a>

            <a
              href="https://github.com/Ayodeji1234-code"
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={16} />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/ogunnaike-michael"
              target="_blank"
              rel="noreferrer"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <a href="#home" className="footer-brand">
          M.
        </a>

        <p>
          Designed & built by Michael Ogunnaike.
        </p>

        <a href="#home">
          BACK TO TOP ↑
        </a>

        <span>
          © {new Date().getFullYear()}
        </span>
      </footer>
    </main>
  );
}

export default App;
