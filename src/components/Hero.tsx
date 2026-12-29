
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        {/* HERO INTRODUCTION */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="hero-overline">
            <span></span>
            PYTHON & BACKEND DEVELOPER
          </p>

          <h1>
            Building digital
            <span> solutions </span>
            that make a difference.
          </h1>

          <p className="hero-intro">
            I'm <strong>Michael Okikiola Ogunnaike</strong>, a
            Python Developer focused on backend engineering,
            application development and building practical
            systems that solve real-world problems.
          </p>

          {/* TECHNOLOGIES */}
          <div className="hero-tech">
            <span>Python</span>
            <span>Django</span>
            <span>REST APIs</span>
            <span>React</span>
          </div>

          {/* ACTION BUTTONS */}
          <div className="hero-actions">
            <a href="#projects" className="hero-primary">
              Explore My Projects
              <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="hero-secondary">
              Get In Touch
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="hero-socials">
            <a
              href="https://github.com/Ayodeji1234-code"
              target="_blank"
              rel="noreferrer"
            >
              <span className="social-icon">GH</span>
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/ogunnaike-michael"
              target="_blank"
              rel="noreferrer"
            >
              <span className="social-icon">in</span>
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* PROFILE IMAGE */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="portrait-frame">
            <img
              src="/images/profile.jpg"
              alt="Michael Okikiola Ogunnaike"
            />
          </div>

          <div className="portrait-caption">
            <div>
              <span className="caption-label">
                THE DEVELOPER
              </span>

              <h3>Michael Ogunnaike</h3>
            </div>

            <span className="caption-location">
              Nigeria
            </span>
          </div>
        </motion.div>

      </div>

      {/* HERO FOOTER */}
      <div className="hero-footer">
        <span>SOFTWARE DEVELOPMENT</span>
        <span>BACKEND ENGINEERING</span>
        <span>BUILDING PRACTICAL SOLUTIONS</span>
      </div>
    </section>
  );
};

export default Hero;
