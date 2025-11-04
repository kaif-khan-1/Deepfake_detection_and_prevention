import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  Shield, 
  Brain, 
  Zap, 
  Eye, 
  Lock, 
  Globe, 
  BarChart3, 
  Cpu, 
  Layers,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import './AdvancedFeatures.css';

const AdvancedFeatures = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, threshold: 0.1 });

  const features = [
    {
      icon: Shield,
      title: 'Military-Grade Security',
      subtitle: 'Enterprise Protection',
      description: 'Advanced encryption and security protocols protect your data throughout the detection process.',
      details: [
        'End-to-end AES-256 encryption',
        'Zero-knowledge architecture',
        'SOC 2 Type II compliant',
        'GDPR & CCPA certified'
      ],
      color: '#00d4ff',
      bgGradient: 'linear-gradient(135deg, #00d4ff20, #4facfe10)',
      metrics: { accuracy: 99.97, speed: '< 100ms' }
    },
    {
      icon: Brain,
      title: 'Neural Network Ensemble',
      subtitle: 'Advanced AI Detection',
      description: 'Multiple state-of-the-art AI models working together for unprecedented accuracy.',
      details: [
        'Transformer-based architecture',
        'Multi-modal analysis',
        'Continuous learning system',
        'Edge computing optimized'
      ],
      color: '#d4af37',
      bgGradient: 'linear-gradient(135deg, #d4af3720, #b8860b10)',
      metrics: { accuracy: 99.94, speed: '< 150ms' }
    },
    {
      icon: Zap,
      title: 'Real-Time Processing',
      subtitle: 'Lightning Speed',
      description: 'Process content in real-time with our optimized detection pipeline.',
      details: [
        'Sub-second analysis',
        'Parallel processing',
        'CDN-accelerated',
        'Auto-scaling infrastructure'
      ],
      color: '#4facfe',
      bgGradient: 'linear-gradient(135deg, #4facfe20, #00f2fe10)',
      metrics: { accuracy: 99.89, speed: '< 80ms' }
    },
    {
      icon: Eye,
      title: 'Computer Vision Excellence',
      subtitle: 'Advanced Visual Analysis',
      description: 'Sophisticated visual analysis detects even the most subtle manipulations.',
      details: [
        'Facial landmark tracking',
        'Temporal consistency analysis',
        'Micro-expression detection',
        'Lighting artifact analysis'
      ],
      color: '#00ff9d',
      bgGradient: 'linear-gradient(135deg, #00ff9d20, #00cc7a10)',
      metrics: { accuracy: 99.92, speed: '< 120ms' }
    },
    {
      icon: Cpu,
      title: 'Quantum-Enhanced Processing',
      subtitle: 'Next-Gen Computing',
      description: 'Quantum-classical hybrid algorithms for superior detection capabilities.',
      details: [
        'Quantum annealing optimization',
        'Hybrid classical-quantum models',
        'Exponential scaling benefits',
        'Future-proof architecture'
      ],
      color: '#ff9f43',
      bgGradient: 'linear-gradient(135deg, #ff9f4320, #ff793310)',
      metrics: { accuracy: 99.98, speed: '< 60ms' }
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics Suite',
      subtitle: 'Deep Insights',
      description: 'Comprehensive analytics and reporting for enterprise intelligence.',
      details: [
        'Real-time dashboards',
        'Predictive analytics',
        'Custom reporting',
        'API integration'
      ],
      color: '#a55eea',
      bgGradient: 'linear-gradient(135deg, #a55eea20, #8e44ad10)',
      metrics: { accuracy: 99.85, speed: '< 200ms' }
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [features.length]);

  return (
    <section className="advanced-features" ref={containerRef}>
      <div className="features-container">
        {/* Header */}
        <motion.div
          className="features-header"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="header-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <CheckCircle className="badge-icon" />
            <span>Enterprise-Grade Technology</span>
          </motion.div>

          <h2 className="features-title">
            Advanced Detection
            <span className="gradient-text"> Capabilities</span>
          </h2>

          <p className="features-subtitle">
            Powered by cutting-edge AI and quantum computing, our platform delivers
            unmatched accuracy and performance for enterprise security.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={`feature-card ${activeFeature === index ? 'active' : ''} ${hoveredCard === index ? 'hovered' : ''}`}
              initial={{ opacity: 0, y: 80 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setActiveFeature(index)}
              style={{ '--feature-color': feature.color }}
            >
              <div className="card-background" style={{ background: feature.bgGradient }} />
              
              <div className="card-header">
                <div className="feature-icon-container">
                  <feature.icon className="feature-icon" />
                  <div className="icon-glow" style={{ backgroundColor: feature.color }} />
                </div>
                <div className="feature-meta">
                  <div className="feature-subtitle">{feature.subtitle}</div>
                  <h3 className="feature-title">{feature.title}</h3>
                </div>
              </div>

              <p className="feature-description">{feature.description}</p>

              <div className="feature-details">
                {feature.details.map((detail, idx) => (
                  <motion.div
                    key={idx}
                    className="detail-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={activeFeature === index ? { opacity: 1, x: 0 } : { opacity: 0.7, x: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.3 }}
                  >
                    <CheckCircle className="detail-icon" />
                    <span>{detail}</span>
                  </motion.div>
                ))}
              </div>

              <div className="feature-metrics">
                <div className="metric">
                  <div className="metric-value">{feature.metrics.accuracy}%</div>
                  <div className="metric-label">Accuracy</div>
                </div>
                <div className="metric">
                  <div className="metric-value">{feature.metrics.speed}</div>
                  <div className="metric-label">Response</div>
                </div>
              </div>

              <motion.button
                className="feature-cta"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Learn More</span>
                <ArrowRight className="cta-icon" />
              </motion.button>

              <div className="card-glow" style={{ backgroundColor: feature.color }} />
            </motion.div>
          ))}
        </div>

        {/* Feature Navigation */}
        <motion.div
          className="feature-navigation"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          {features.map((_, index) => (
            <button
              key={index}
              className={`nav-dot ${activeFeature === index ? 'active' : ''}`}
              onClick={() => setActiveFeature(index)}
            >
              <span className="dot-inner" />
            </button>
          ))}
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          className="stats-bar"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <div className="stat-item">
            <Globe className="stat-icon" />
            <div className="stat-content">
              <div className="stat-value">190+</div>
              <div className="stat-label">Countries Protected</div>
            </div>
          </div>
          
          <div className="stat-item">
            <Layers className="stat-icon" />
            <div className="stat-content">
              <div className="stat-value">12</div>
              <div className="stat-label">AI Model Ensemble</div>
            </div>
          </div>
          
          <div className="stat-item">
            <Lock className="stat-icon" />
            <div className="stat-content">
              <div className="stat-value">100%</div>
              <div className="stat-label">Privacy Guaranteed</div>
            </div>
          </div>
          
          <div className="stat-item">
            <Shield className="stat-icon" />
            <div className="stat-content">
              <div className="stat-value">99.97%</div>
              <div className="stat-label">Detection Rate</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AdvancedFeatures;