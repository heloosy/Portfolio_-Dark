import React, { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { personalInfo, projects, skills, experience } from '../data/mock';
import { ArrowRight, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import '../styles/Home.css';

const Home = () => {
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const contactRef = useRef(null);

  const isAboutInView = useInView(aboutRef, { once: true, margin: '-100px' });
  const isProjectsInView = useInView(projectsRef, { once: true, margin: '-100px' });
  const isSkillsInView = useInView(skillsRef, { once: true, margin: '-100px' });
  const isContactInView = useInView(contactRef, { once: true, margin: '-100px' });

  return (
    <div className="home">
      {/* Grid Background */}
      <div className="grid-background"></div>

      {/* Hero Section */}
      <section ref={heroRef} className="hero-section">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="hero-content"
        >
          <div className="label-small hero-label">AI/ML ENGINEER</div>
          <h1 className="hero-title">{personalInfo.name}</h1>
          <p className="text-big hero-subtitle">{personalInfo.tagline}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn-accent">
              View Projects <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn-primary">Get in Touch</a>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} id="about" className="about-section">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isAboutInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="section-container"
        >
          <div className="section-header">
            <div className="label">ABOUT</div>
            <h2 className="title-big">Engineering Mindset</h2>
          </div>
          <div className="about-grid">
            <div className="about-main">
              <p className="text-body">{personalInfo.about}</p>
              <div className="about-meta">
                <div className="meta-item">
                  <div className="label-small">INSTITUTION</div>
                  <div className="text-regular">{personalInfo.university}</div>
                </div>
                <div className="meta-item">
                  <div className="label-small">CURRENT</div>
                  <div className="text-regular">{personalInfo.year}</div>
                </div>
              </div>
            </div>
            {experience.length > 0 && (
              <div className="experience-list">
                <div className="label-small section-label">EXPERIENCE</div>
                {experience.map((exp) => (
                  <div key={exp.id} className="experience-item">
                    <div className="text-regular exp-role">{exp.role}</div>
                    <div className="text-body exp-company">{exp.company}</div>
                    <div className="label-small exp-period">{exp.period}</div>
                    <ul className="exp-points">
                      {exp.points.map((point, idx) => (
                        <li key={idx} className="text-body">{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section ref={projectsRef} id="projects" className="projects-section">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isProjectsInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="section-container"
        >
          <div className="section-header">
            <div className="label">SELECTED WORK</div>
            <h2 className="title-big">Projects</h2>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isProjectsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="project-card"
              >
                <div className="project-header">
                  <div className="label-small project-number">{String(index + 1).padStart(2, '0')}</div>
                  <div className="label-small project-category">{project.category}</div>
                </div>
                <h3 className="text-regular project-title">{project.title}</h3>
                
                <div className="project-section">
                  <div className="label-small">PROBLEM</div>
                  <p className="text-body">{project.problem}</p>
                </div>

                <div className="project-section">
                  <div className="label-small">APPROACH</div>
                  <p className="text-body">{project.approach}</p>
                </div>

                <div className="project-section">
                  <div className="label-small">TECH STACK</div>
                  <div className="tech-tags">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tech-tag label-small">{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="project-section">
                  <div className="label-small">OUTCOME</div>
                  <p className="text-body">{project.outcome}</p>
                </div>

                <div className="project-metrics">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="metric-item">
                      <div className="metric-value text-regular">{metric.value}</div>
                      <div className="metric-label label-small">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section ref={skillsRef} className="skills-section">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isSkillsInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="section-container"
        >
          <div className="section-header">
            <div className="label">CAPABILITIES</div>
            <h2 className="title-big">Skills & Tools</h2>
          </div>
          <div className="skills-grid">
            <div className="skill-category">
              <div className="label-small category-label">PROGRAMMING</div>
              <div className="skill-items">
                {skills.programming.map((skill) => (
                  <div key={skill} className="skill-item text-body">{skill}</div>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <div className="label-small category-label">ML FRAMEWORKS</div>
              <div className="skill-items">
                {skills.mlFrameworks.map((skill) => (
                  <div key={skill} className="skill-item text-body">{skill}</div>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <div className="label-small category-label">TOOLS & PLATFORMS</div>
              <div className="skill-items">
                {skills.tools.map((skill) => (
                  <div key={skill} className="skill-item text-body">{skill}</div>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <div className="label-small category-label">CORE CONCEPTS</div>
              <div className="skill-items">
                {skills.concepts.map((skill) => (
                  <div key={skill} className="skill-item text-body">{skill}</div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} id="contact" className="contact-section">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isContactInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="section-container"
        >
          <div className="section-header">
            <div className="label">GET IN TOUCH</div>
            <h2 className="title-big">Contact</h2>
          </div>
          <div className="contact-content">
            <p className="text-big contact-cta">Let's build something impactful together.</p>
            <div className="contact-links">
              <a href={`mailto:${personalInfo.email}`} className="contact-link">
                <Mail size={24} />
                <span className="text-regular">{personalInfo.email}</span>
              </a>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="contact-link">
                <Github size={24} />
                <span className="text-regular">GitHub Profile</span>
                <ExternalLink size={16} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
                <Linkedin size={24} />
                <span className="text-regular">LinkedIn Profile</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="header-logo">{personalInfo.name}</div>
          <div className="label-small footer-text">© 2025 — Engineering Portfolio</div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
