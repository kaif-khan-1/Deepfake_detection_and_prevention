import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Shield, Zap, Brain, Lock } from 'lucide-react';
import './PremiumHero.css';

const PremiumHero = () => {
  const [activeParticle, setActiveParticle] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const features = [
    { icon: Shield, text: 'Military-Grade Security' },
    { icon: Zap, text: 'Real-Time Processing' },
    { icon: Brain, text: 'Advanced AI Models' },
    { icon: Lock, text: 'Zero-Knowledge Privacy' }
  ];

  const stats = [
    { value: '99.97%', label: 'Detection Accuracy', prefix: '', suffix: '' },
    { value: '2.8M', label: 'Deepfakes Detected', prefix: '', suffix: '+' },
    { value: '<150', label: 'Processing Time', prefix: '', suffix: 'ms' },
    { value: '50K', label: 'Enterprise Users', prefix: '', suffix: '+' }
  ];

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveParticle((prev) => (prev + 1) % 6);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="premium-hero">
      {/* Dynamic Background */}
      <div className="premium-hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
        
        {/* Floating Particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className={`floating-particle ${activeParticle === i % 6 ? 'active' : ''}`}
            animate={{
              x: Math.sin(Date.now() / 1000 + i) * 100,
              y: Math.cos(Date.now() / 1000 + i) * 50,
            }}
            transition={{
              duration: 3 + i * 0.2,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              left: `${10 + (i * 4)}%`,
              top: `${20 + (i * 3)}%`,
            }}
          />
        ))}

        {/* Interactive Cursor Light */}
        <motion.div
          className="cursor-light"
          animate={{
            x: mousePosition.x - window.innerWidth / 2,
            y: mousePosition.y - window.innerHeight / 2,
          }}
          transition={{ type: "spring", damping: 30 }}
        />
      </div>

      <div className="premium-hero-content">
        {/* Main Title */}
        <motion.div
          className="hero-title-container"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <motion.h1 className="premium-title">
            <span className="title-line">
              <span className="premium-text">DEEPDEFEND</span>
            </span>
            <span className="title-line">
              <span className="gradient-text-premium">AI DETECTION</span>
            </span>
            <span className="title-line">
              <span className="outline-text">REDEFINED</span>
            </span>
          </motion.h1>

          <motion.p
            className="premium-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Enterprise-grade deepfake detection powered by quantum-enhanced neural networks.
            Protecting Fortune 500 companies with unmatched precision and speed.
          </motion.p>
        </motion.div>

        {/* Feature Badges */}
        <motion.div
          className="feature-badges"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="feature-badge"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", damping: 20 }}
            >
              <feature.icon className="feature-icon" />
              <span>{feature.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="premium-cta-container"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <motion.button
            className="premium-btn primary"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Start Enterprise Trial</span>
            <ChevronRight className="btn-icon" />
            <div className="btn-glow"></div>
          </motion.button>

          <motion.button
            className="premium-btn secondary"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Schedule Demo</span>
          </motion.button>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="premium-stats-grid"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="premium-stat-card"
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", damping: 20 }}
            >
              <div className="stat-value">
                {stat.prefix}{stat.value}{stat.suffix}
              </div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-glow"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronRight className="scroll-arrow" />
      </motion.div>
    </div>
  );
};

export default PremiumHero;