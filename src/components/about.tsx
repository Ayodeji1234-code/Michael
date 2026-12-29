
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const About = () => {
  return (
    <section className="intro-section section-padding" id="about">
      <div className="intro-grid">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow">01 / A LITTLE ABOUT ME</p>

          <h2>
            Beyond the
            <br />
            <em>code.</em>
          </h2>
        </motion.div>

        <motion.div
          className="intro-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <p className="intro-lead">
            I enjoy turning ideas into practical digital solutions.
          </p>

          <p>
            I'm Michael Okikiola Ogunnaike, a Python and Backend
            Developer interested in building software that solves
            everyday problems and makes processes easier.
          </p>

          <p>
            My development journey has involved working on
            management systems, web applications and digital
            platforms. I enjoy understanding how systems work,
            designing their logic and building features that
            people can actually use.
          </p>

          <p>
            I believe good software is more than code. It should
            be useful, reliable and built with the people using it
            in mind.
          </p>

          <a href="#skills" className="underlined-link">
            Discover my skill set
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
