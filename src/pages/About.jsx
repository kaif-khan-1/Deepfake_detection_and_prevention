import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  const [activeSection, setActiveSection] = useState('mission');
  const [counters, setCounters] = useState({
    detections: 0,
    accuracy: 0,
    users: 0,
    models: 0
  });

  const sections = [
    { id: 'mission', label: 'Our Mission', icon: '🎯' },
    { id: 'technology', label: 'Technology', icon: '🧠' },
    { id: 'team', label: 'Our Team', icon: '👥' },
    { id: 'research', label: 'Research', icon: '🔬' }
  ];

  const stats = [
    { key: 'detections', end: 2400000, label: 'Deepfakes Detected', suffix: '+', icon: '🛡️' },
    { key: 'accuracy', end: 99.7, label: 'Accuracy Rate', suffix: '%', icon: '🎯' },
    { key: 'users', end: 500000, label: 'Users Protected', suffix: '+', icon: '👥' },
    { key: 'models', end: 15, label: 'AI Models', suffix: '', icon: '🤖' }
  ];

  const teamMembers = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Chief AI Researcher',
      bio: 'PhD in Computer Vision from MIT. Leading expert in deepfake detection algorithms.',
      image: '/api/placeholder/200/200',
      expertise: ['Computer Vision', 'Deep Learning', 'Neural Networks']
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Head of Engineering',
      bio: '15+ years in scalable ML systems. Former Google AI team member.',
      image: '/api/placeholder/200/200',
      expertise: ['Machine Learning', 'System Architecture', 'Cloud Computing']
    },
    {
      name: 'Dr. Emily Watson',
      role: 'Research Director',
      bio: 'PhD in Artificial Intelligence. Published 50+ papers on AI ethics and safety.',
      image: '/api/placeholder/200/200',
      expertise: ['AI Ethics', 'Research', 'Data Science']
    },
    {
      name: 'Alex Kim',
      role: 'Security Architect',
      bio: 'Cybersecurity expert with focus on AI-powered threats and defenses.',
      image: '/api/placeholder/200/200',
      expertise: ['Cybersecurity', 'Threat Analysis', 'Risk Assessment']
    }
  ];

  const technologies = [
    {
      name: 'Neural Network Analysis',
      description: 'Advanced deep learning models trained on millions of samples to detect subtle manipulation patterns.',
      icon: '🧠',
      features: ['Convolutional Neural Networks', 'Recurrent Neural Networks', 'Transformer Architecture']
    },
    {
      name: 'Computer Vision',
      description: 'State-of-the-art image and video analysis techniques to identify artificial content.',
      icon: '👁️',
      features: ['Facial Landmark Detection', 'Temporal Consistency Analysis', 'Pixel-level Examination']
    },
    {
      name: 'Audio Processing',
      description: 'Advanced signal processing and machine learning for voice cloning detection.',
      icon: '🔊',
      features: ['Spectral Analysis', 'Prosody Detection', 'Voice Biometrics']
    },
    {
      name: 'Real-time Processing',
      description: 'Optimized algorithms and hardware acceleration for instant analysis.',
      icon: '⚡',
      features: ['GPU Acceleration', 'Edge Computing', 'Streaming Analysis']
    }
  ];

  const researchAreas = [
    {
      title: 'Adversarial AI Detection',
      description: 'Developing robust models that can detect increasingly sophisticated deepfakes and AI-generated content.',
      status: 'Active',
      publications: 12
    },
    {
      title: 'Ethical AI Framework',
      description: 'Creating guidelines and best practices for responsible deepfake detection and privacy protection.',
      status: 'Active',
      publications: 8
    },
    {
      title: 'Cross-platform Analysis',
      description: 'Building unified detection systems that work across different media types and platforms.',
      status: 'In Progress',
      publications: 5
    },
    {
      title: 'Real-world Application',
      description: 'Studying the practical deployment and effectiveness of detection systems in various industries.',
      status: 'Active',
      publications: 15
    }
  ];

  // Counter animation effect
  useEffect(() => {
    const animateCounters = () => {
      stats.forEach((stat) => {
        let start = 0;
        const increment = stat.end / 100;
        const timer = setInterval(() => {
          start += increment;
          if (start >= stat.end) {
            start = stat.end;
            clearInterval(timer);
          }
          setCounters(prev => ({
            ...prev,
            [stat.key]: Math.floor(start)
          }));
        }, 20);
      });
    };

    const timer = setTimeout(animateCounters, 1000);
    return () => clearTimeout(timer);
  }, []);

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(0) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="about-page">
      <div className="about-container">
        {/* Hero Section */}
        <motion.section 
          className="about-hero"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-content">
            <h1>Defending Truth in the Age of AI</h1>
            <p>
              We're pioneering the next generation of deepfake detection technology to protect 
              individuals, organizations, and society from the growing threat of AI-generated deception.
            </p>
          </div>
        </motion.section>

        {/* Stats Section */}
        <motion.section 
          className="stats-section"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div 
                key={stat.key}
                className="stat-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-value">
                  {stat.key === 'detections' || stat.key === 'users' 
                    ? formatNumber(counters[stat.key]) 
                    : counters[stat.key]
                  }{stat.suffix}
                </div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Navigation Tabs */}
        <motion.div 
          className="section-navigation"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          {sections.map((section) => (
            <motion.button
              key={section.id}
              className={`nav-button ${activeSection === section.id ? 'active' : ''}`}
              onClick={() => setActiveSection(section.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="nav-icon">{section.icon}</span>
              {section.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Content Sections */}
        <div className="content-wrapper">
          {/* Mission Section */}
          {activeSection === 'mission' && (
            <motion.section 
              className="content-section"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mission-content">
                <div className="mission-text">
                  <h2>Our Mission</h2>
                  <p>
                    In an era where artificial intelligence can create convincingly fake content, 
                    we stand as guardians of digital truth. Our mission is to democratize access 
                    to advanced deepfake detection technology, empowering individuals and organizations 
                    to identify and combat AI-generated deception.
                  </p>
                  
                  <div className="mission-values">
                    <h3>Our Core Values</h3>
                    <div className="values-grid">
                      <div className="value-item">
                        <div className="value-icon">🛡️</div>
                        <h4>Trust & Safety</h4>
                        <p>Protecting users from sophisticated AI deception through reliable detection technology.</p>
                      </div>
                      <div className="value-item">
                        <div className="value-icon">🔬</div>
                        <h4>Scientific Rigor</h4>
                        <p>Basing our solutions on cutting-edge research and peer-reviewed methodologies.</p>
                      </div>
                      <div className="value-item">
                        <div className="value-icon">🌍</div>
                        <h4>Global Impact</h4>
                        <p>Making our technology accessible worldwide to combat misinformation at scale.</p>
                      </div>
                      <div className="value-item">
                        <div className="value-icon">⚖️</div>
                        <h4>Ethical AI</h4>
                        <p>Developing responsible AI solutions that respect privacy and human rights.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {/* Technology Section */}
          {activeSection === 'technology' && (
            <motion.section 
              className="content-section"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              <h2>Advanced Detection Technology</h2>
              <p className="section-intro">
                Our platform leverages state-of-the-art AI and machine learning technologies 
                to detect even the most sophisticated deepfakes and AI-generated content.
              </p>
              
              <div className="technologies-grid">
                {technologies.map((tech, index) => (
                  <motion.div 
                    key={index}
                    className="tech-card"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    whileHover={{ y: -5 }}
                  >
                    <div className="tech-icon">{tech.icon}</div>
                    <h3>{tech.name}</h3>
                    <p>{tech.description}</p>
                    <div className="tech-features">
                      {tech.features.map((feature, i) => (
                        <span key={i} className="feature-tag">{feature}</span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* Team Section */}
          {activeSection === 'team' && (
            <motion.section 
              className="content-section"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              <h2>Meet Our Team</h2>
              <p className="section-intro">
                Our diverse team of researchers, engineers, and AI experts are dedicated to 
                advancing the science of deepfake detection and building a safer digital world.
              </p>
              
              <div className="team-grid">
                {teamMembers.map((member, index) => (
                  <motion.div 
                    key={index}
                    className="team-card"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    whileHover={{ y: -10 }}
                  >
                    <div className="member-image">
                      <img src={member.image} alt={member.name} />
                      <div className="image-overlay"></div>
                    </div>
                    <div className="member-info">
                      <h3>{member.name}</h3>
                      <div className="member-role">{member.role}</div>
                      <p className="member-bio">{member.bio}</p>
                      <div className="member-expertise">
                        {member.expertise.map((skill, i) => (
                          <span key={i} className="expertise-tag">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* Research Section */}
          {activeSection === 'research' && (
            <motion.section 
              className="content-section"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              <h2>Cutting-Edge Research</h2>
              <p className="section-intro">
                Our research initiatives drive innovation in deepfake detection and contribute 
                to the global understanding of AI-generated content challenges.
              </p>
              
              <div className="research-areas">
                {researchAreas.map((area, index) => (
                  <motion.div 
                    key={index}
                    className="research-card"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                  >
                    <div className="research-header">
                      <h3>{area.title}</h3>
                      <div className="research-meta">
                        <span className={`status-badge ${area.status.toLowerCase().replace(' ', '-')}`}>
                          {area.status}
                        </span>
                        <span className="publications-count">
                          {area.publications} Publications
                        </span>
                      </div>
                    </div>
                    <p>{area.description}</p>
                  </motion.div>
                ))}
              </div>

              <div className="research-stats">
                <div className="research-stat">
                  <div className="research-stat-value">50+</div>
                  <div className="research-stat-label">Research Papers</div>
                </div>
                <div className="research-stat">
                  <div className="research-stat-value">12</div>
                  <div className="research-stat-label">Patents Filed</div>
                </div>
                <div className="research-stat">
                  <div className="research-stat-value">25+</div>
                  <div className="research-stat-label">Academic Partners</div>
                </div>
                <div className="research-stat">
                  <div className="research-stat-value">8</div>
                  <div className="research-stat-label">Awards Won</div>
                </div>
              </div>
            </motion.section>
          )}
        </div>

        {/* Call to Action */}
        <motion.section 
          className="cta-section"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <div className="cta-content">
            <h2>Join Us in Defending Digital Truth</h2>
            <p>
              Whether you're a researcher, developer, or organization concerned about AI-generated 
              deception, we invite you to be part of the solution.
            </p>
            <div className="cta-buttons">
              <motion.button 
                className="cta-btn primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Using Our Platform
              </motion.button>
              <motion.button 
                className="cta-btn secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Partner With Us
              </motion.button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;