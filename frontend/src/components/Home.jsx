import React, { useState } from 'react';
import { portfolioData } from '../mock';
import { Shield, Cloud, Lock, Target, Zap, Bug, Mail, Linkedin, Github, ChevronRight, Code, Server, ExternalLink, Calendar, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

const iconMap = {
  Shield: Shield,
  Cloud: Cloud,
  Lock: Lock,
  Target: Target,
  Zap: Zap,
  Bug: Bug
};

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const categories = ['All', ...new Set(portfolioData.projects.map(p => p.category))];
  const filteredProjects = selectedCategory === 'All' 
    ? portfolioData.projects 
    : portfolioData.projects.filter(p => p.category === selectedCategory);

  return (
    <div className="portfolio-container">
      {/* Header */}
      <header className="dark-header">
        <div className="logo-text" style={{ fontSize: '24px', fontWeight: '600', color: 'var(--brand-primary)' }}>
          {portfolioData.hero.name.split(' ')[0]}
        </div>
        <nav className="dark-nav">
          <a href="#about" className="dark-nav-link">About</a>
          <a href="#skills" className="dark-nav-link">Skills</a>
          <a href="#projects" className="dark-nav-link">Projects</a>
          <a href="#experience" className="dark-nav-link">Experience</a>
          <a href="#certifications" className="dark-nav-link">Certifications</a>
          <a href="#blog" className="dark-nav-link">Blog</a>
          <a href="#contact" className="dark-nav-link">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">{portfolioData.hero.name}</h1>
            <h2 className="hero-subtitle">{portfolioData.hero.title}</h2>
            <p className="hero-tags">{portfolioData.hero.subtitle}</p>
            <p className="hero-description">{portfolioData.hero.description}</p>
            <div className="hero-buttons">
              <a href="#projects">
                <Button className="btn-primary">
                  View Projects
                  <ChevronRight size={20} />
                </Button>
              </a>
              <a href="#contact">
                <Button className="btn-secondary">
                  Get in Touch
                </Button>
              </a>
            </div>
          </div>
          <div className="hero-image">
            <img src={portfolioData.hero.image} alt="Cybersecurity" />
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">{portfolioData.about.yearsExperience}</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{portfolioData.about.projectsCompleted}</div>
            <div className="stat-label">Projects Completed</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{portfolioData.about.certificationsEarned}</div>
            <div className="stat-label">Certifications</div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <div className="section-content">
          <h2 className="section-title">{portfolioData.about.title}</h2>
          <p className="about-text">{portfolioData.about.description}</p>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section" id="skills">
        <div className="section-content">
          <h2 className="section-title">Skills & Expertise</h2>
          <div className="skills-grid">
            {portfolioData.skills.categories.map((category, idx) => (
              <Card key={idx} className="skill-card">
                <CardHeader>
                  <CardTitle className="skill-category-title">{category.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="skill-items">
                    {category.items.map((skill, skillIdx) => (
                      <Badge key={skillIdx} className="skill-badge">{skill}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section" id="projects">
        <div className="section-content">
          <h2 className="section-title">Featured Projects</h2>
          <div className="project-filters">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <Card key={project.id} className="project-card">
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay">
                    <Badge className="project-category-badge">{project.category}</Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="project-title">{project.title}</CardTitle>
                  <CardDescription className="project-description">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="project-tech">
                    {project.technologies.map((tech, idx) => (
                      <Badge key={idx} variant="outline" className="tech-badge">{tech}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="experience-section" id="experience">
        <div className="section-content">
          <h2 className="section-title">Professional Experience</h2>
          <div className="experience-timeline">
            {portfolioData.experience.map((exp) => (
              <div key={exp.id} className="experience-item">
                <div className="experience-period">{exp.period}</div>
                <div className="experience-details">
                  <h3 className="experience-role">{exp.role}</h3>
                  <h4 className="experience-company">{exp.company}</h4>
                  <p className="experience-description">{exp.description}</p>
                  <ul className="experience-achievements">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="certifications-section" id="certifications">
        <div className="section-content">
          <h2 className="section-title">Certifications</h2>
          <div className="certifications-grid">
            {portfolioData.certifications.map((cert) => {
              const IconComponent = iconMap[cert.icon];
              return (
                <Card key={cert.id} className="cert-card">
                  <CardHeader>
                    <div className="cert-icon">
                      {IconComponent && <IconComponent size={32} />}
                    </div>
                    <CardTitle className="cert-name">{cert.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="cert-issuer">{cert.issuer}</p>
                    <p className="cert-year">{cert.year}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="blog-section" id="blog">
        <div className="section-content">
          <h2 className="section-title">Latest Articles</h2>
          <div className="blog-grid">
            {portfolioData.blog.map((post) => (
              <Card key={post.id} className="blog-card">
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
                  <Button className="blog-read-more">
                    Read More
                    <ExternalLink size={16} />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <div className="section-content">
          <h2 className="section-title">Get in Touch</h2>
          <p className="contact-description">Let's connect and discuss how I can help secure your infrastructure.</p>
          <div className="contact-links">
            <a href={`mailto:${portfolioData.contact.email}`} className="contact-link">
              <Mail size={24} />
              <span>Email</span>
            </a>
            <a href={portfolioData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
              <Linkedin size={24} />
              <span>LinkedIn</span>
            </a>
            <a href={portfolioData.contact.github} target="_blank" rel="noopener noreferrer" className="contact-link">
              <Github size={24} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 {portfolioData.hero.name}. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;