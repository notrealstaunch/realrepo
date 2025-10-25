import React, { useState, useRef } from 'react';
import { portfolioData } from '../mock';
import { Shield, Cloud, Lock, Target, Zap, Bug, Mail, Linkedin, Github, ChevronRight, Calendar, Clock, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import CustomCursor from './CustomCursor';
import GlitchText from './GlitchText';

const iconMap = {
  Shield: Shield,
  Cloud: Cloud,
  Lock: Lock,
  Target: Target,
  Zap: Zap,
  Bug: Bug
};

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// 3D Card Component with tilt effect
const Card3D = ({ children, className = '' }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7deg', '-7deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7deg', '7deg']);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const categories = ['All', ...new Set(portfolioData.projects.map(p => p.category))];
  const filteredProjects = selectedCategory === 'All' 
    ? portfolioData.projects 
    : portfolioData.projects.filter(p => p.category === selectedCategory);

  // Refs for scroll animations
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const experienceRef = useRef(null);
  const certificationsRef = useRef(null);
  const blogRef = useRef(null);
  const contactRef = useRef(null);

  const heroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const statsInView = useInView(statsRef, { once: true, amount: 0.5 });
  const aboutInView = useInView(aboutRef, { once: true, amount: 0.5 });
  const skillsInView = useInView(skillsRef, { once: true, amount: 0.2 });
  const projectsInView = useInView(projectsRef, { once: true, amount: 0.2 });
  const experienceInView = useInView(experienceRef, { once: true, amount: 0.2 });
  const certificationsInView = useInView(certificationsRef, { once: true, amount: 0.2 });
  const blogInView = useInView(blogRef, { once: true, amount: 0.2 });
  const contactInView = useInView(contactRef, { once: true, amount: 0.5 });

  return (
    <div className="portfolio-container">
      <CustomCursor />
      
      {/* Header */}
      <motion.header 
        className="dark-header"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div 
          className="logo-text" 
          style={{ fontSize: '24px', fontWeight: '600', color: 'var(--brand-primary)' }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          {portfolioData.hero.name.split(' ')[0]}
        </motion.div>
        <nav className="dark-nav">
          {['About', 'Skills', 'Projects', 'Experience', 'Certifications', 'Blog', 'Contact'].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="dark-nav-link"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.4 }}
              whileHover={{ y: -2 }}
            >
              {item}
            </motion.a>
          ))}
        </nav>
      </motion.header>

      {/* Hero Section */}
      <section className="hero-section" id="home" ref={heroRef}>
        <motion.div 
          className="hero-content"
          initial="hidden"
          animate={heroInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <div className="hero-text">
            <motion.div variants={fadeInUp}>
              <GlitchText className="hero-title">
                {portfolioData.hero.name}
              </GlitchText>
            </motion.div>
            <motion.h2 className="hero-subtitle" variants={fadeInUp} custom={1}>
              {portfolioData.hero.title}
            </motion.h2>
            <motion.p className="hero-tags" variants={fadeInUp} custom={2}>
              {portfolioData.hero.subtitle}
            </motion.p>
            <motion.p className="hero-description" variants={fadeInUp} custom={3}>
              {portfolioData.hero.description}
            </motion.p>
            <motion.div className="hero-buttons" variants={fadeInUp} custom={4}>
              <a href="#projects">
                <motion.div
                  whileHover={{ scale: 1.05, x: 4 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  <Button className="btn-primary">
                    View Projects
                    <ChevronRight size={20} />
                  </Button>
                </motion.div>
              </a>
              <a href="#contact">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  <Button className="btn-secondary">
                    Get in Touch
                  </Button>
                </motion.div>
              </a>
            </motion.div>
          </div>
          <motion.div 
            className="hero-image"
            variants={fadeInUp}
            custom={2}
          >
            <motion.img 
              src={portfolioData.hero.image} 
              alt="Cybersecurity"
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="stats-section" ref={statsRef}>
        <motion.div 
          className="stats-container"
          initial="hidden"
          animate={statsInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          {[
            { value: portfolioData.about.yearsExperience, label: 'Years Experience' },
            { value: portfolioData.about.projectsCompleted, label: 'Projects Completed' },
            { value: portfolioData.about.certificationsEarned, label: 'Certifications' }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              className="stat-item"
              variants={fadeInUp}
              custom={i}
              whileHover={{ scale: 1.05, y: -4 }}
            >
              <motion.div className="stat-number">{stat.value}</motion.div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about" ref={aboutRef}>
        <motion.div 
          className="section-content"
          initial="hidden"
          animate={aboutInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <motion.h2 className="section-title" variants={fadeInUp}>
            {portfolioData.about.title}
          </motion.h2>
          <motion.p className="about-text" variants={fadeInUp} custom={1}>
            {portfolioData.about.description}
          </motion.p>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section className="skills-section" id="skills" ref={skillsRef}>
        <motion.div 
          className="section-content"
          initial="hidden"
          animate={skillsInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <motion.h2 className="section-title" variants={fadeInUp}>
            Skills & Expertise
          </motion.h2>
          <motion.div className="skills-grid" variants={staggerContainer}>
            {portfolioData.skills.categories.map((category, idx) => (
              <motion.div key={idx} variants={scaleIn}>
                <Card3D className="skill-card-wrapper">
                  <Card className="skill-card">
                    <CardHeader>
                      <CardTitle className="skill-category-title">{category.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="skill-items">
                        {category.items.map((skill, skillIdx) => (
                          <motion.div
                            key={skillIdx}
                            whileHover={{ scale: 1.1, y: -2 }}
                            transition={{ type: 'spring', stiffness: 400 }}
                          >
                            <Badge className="skill-badge">{skill}</Badge>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </Card3D>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section className="projects-section" id="projects" ref={projectsRef}>
        <motion.div 
          className="section-content"
          initial="hidden"
          animate={projectsInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <motion.h2 className="section-title" variants={fadeInUp}>
            Featured Projects
          </motion.h2>
          <motion.div className="project-filters" variants={fadeInUp} custom={1}>
            {categories.map((cat, idx) => (
              <motion.button
                key={idx}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                {cat}
              </motion.button>
            ))}
          </motion.div>
          <motion.div className="projects-grid" variants={staggerContainer}>
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                variants={scaleIn}
                custom={idx}
                layout
              >
                <Card3D className="project-card-wrapper">
                  <Card className="project-card">
                    <motion.div 
                      className="project-image"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img src={project.image} alt={project.title} />
                      <div className="project-overlay">
                        <Badge className="project-category-badge">{project.category}</Badge>
                      </div>
                    </motion.div>
                    <CardHeader>
                      <CardTitle className="project-title">{project.title}</CardTitle>
                      <CardDescription className="project-description">{project.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="project-tech">
                        {project.technologies.map((tech, techIdx) => (
                          <motion.div
                            key={techIdx}
                            whileHover={{ scale: 1.1 }}
                            transition={{ type: 'spring', stiffness: 400 }}
                          >
                            <Badge variant="outline" className="tech-badge">{tech}</Badge>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </Card3D>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Experience Section */}
      <section className="experience-section" id="experience" ref={experienceRef}>
        <motion.div 
          className="section-content"
          initial="hidden"
          animate={experienceInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <motion.h2 className="section-title" variants={fadeInUp}>
            Professional Experience
          </motion.h2>
          <motion.div className="experience-timeline" variants={staggerContainer}>
            {portfolioData.experience.map((exp, idx) => (
              <motion.div 
                key={exp.id} 
                className="experience-item"
                variants={fadeInUp}
                custom={idx}
                whileHover={{ x: 8 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="experience-period">{exp.period}</div>
                <div className="experience-details">
                  <h3 className="experience-role">{exp.role}</h3>
                  <h4 className="experience-company">{exp.company}</h4>
                  <p className="experience-description">{exp.description}</p>
                  <ul className="experience-achievements">
                    {exp.achievements.map((achievement, achIdx) => (
                      <motion.li 
                        key={achIdx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={experienceInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ delay: 0.1 * achIdx, duration: 0.4 }}
                      >
                        {achievement}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Certifications Section */}
      <section className="certifications-section" id="certifications" ref={certificationsRef}>
        <motion.div 
          className="section-content"
          initial="hidden"
          animate={certificationsInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <motion.h2 className="section-title" variants={fadeInUp}>
            Certifications
          </motion.h2>
          <motion.div className="certifications-grid" variants={staggerContainer}>
            {portfolioData.certifications.map((cert, idx) => {
              const IconComponent = iconMap[cert.icon];
              return (
                <motion.div key={cert.id} variants={scaleIn} custom={idx}>
                  <Card3D className="cert-card-wrapper">
                    <Card className="cert-card">
                      <CardHeader>
                        <motion.div 
                          className="cert-icon"
                          whileHover={{ rotate: 360, scale: 1.2 }}
                          transition={{ duration: 0.6 }}
                        >
                          {IconComponent && <IconComponent size={32} />}
                        </motion.div>
                        <CardTitle className="cert-name">{cert.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="cert-issuer">{cert.issuer}</p>
                        <p className="cert-year">{cert.year}</p>
                      </CardContent>
                    </Card>
                  </Card3D>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* Blog Section */}
      <section className="blog-section" id="blog" ref={blogRef}>
        <motion.div 
          className="section-content"
          initial="hidden"
          animate={blogInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <motion.h2 className="section-title" variants={fadeInUp}>
            Latest Articles
          </motion.h2>
          <motion.div className="blog-grid" variants={staggerContainer}>
            {portfolioData.blog.map((post, idx) => (
              <motion.div key={post.id} variants={scaleIn} custom={idx}>
                <Card3D className="blog-card-wrapper">
                  <Card className="blog-card">
                    <CardHeader>
                      <Badge className="blog-category-badge">{post.category}</Badge>
                      <CardTitle className="blog-title">{post.title}</CardTitle>
                      <CardDescription className="blog-excerpt">{post.excerpt}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="blog-meta">
                        <span className="blog-date">
                          <Calendar size={16} />
                          {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                        <span className="blog-read-time">
                          <Clock size={16} />
                          {post.readTime}
                        </span>
                      </div>
                      <motion.div
                        whileHover={{ x: 4 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                      >
                        <Button className="blog-read-more">
                          Read More
                          <ExternalLink size={16} />
                        </Button>
                      </motion.div>
                    </CardContent>
                  </Card>
                </Card3D>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact" ref={contactRef}>
        <motion.div 
          className="section-content"
          initial="hidden"
          animate={contactInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <motion.h2 className="section-title" variants={fadeInUp}>
            Get in Touch
          </motion.h2>
          <motion.p className="contact-description" variants={fadeInUp} custom={1}>
            Let's connect and discuss how I can help secure your infrastructure.
          </motion.p>
          <motion.div className="contact-links" variants={staggerContainer}>
            {[
              { href: `mailto:${portfolioData.contact.email}`, Icon: Mail, label: 'Email' },
              { href: portfolioData.contact.linkedin, Icon: Linkedin, label: 'LinkedIn' },
              { href: portfolioData.contact.github, Icon: Github, label: 'GitHub' }
            ].map(({ href, Icon, label }, idx) => (
              <motion.a
                key={idx}
                href={href}
                target={label !== 'Email' ? '_blank' : undefined}
                rel={label !== 'Email' ? 'noopener noreferrer' : undefined}
                className="contact-link"
                variants={scaleIn}
                custom={idx}
                whileHover={{ scale: 1.1, y: -8 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <Icon size={24} />
                <span>{label}</span>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <motion.footer 
        className="footer"
        initial={{ opacity: 0 }}
        animate={contactInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <p>© 2024 {portfolioData.hero.name}. All rights reserved.</p>
      </motion.footer>
    </div>
  );
};

export default Home;