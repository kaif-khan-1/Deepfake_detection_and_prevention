import React from 'react';
import { motion } from 'framer-motion';
import PremiumHero from '../components/PremiumHero';
import AdvancedFeatures from '../components/AdvancedFeatures';
import PremiumPricing from '../components/PremiumPricing';
import InteractiveDemo from '../components/InteractiveDemo';
import AdvancedStats from '../components/AdvancedStats';
import ThreeDVisualization from '../components/ThreeDVisualization';
import PerformanceDashboard from '../components/PerformanceDashboard';
import './PremiumHome.css';

const PremiumHome = () => {
  return (
    <div className="premium-home">
      {/* Hero Section */}
      <PremiumHero />

      {/* Advanced Features Section */}
      <AdvancedFeatures />

      {/* Interactive Demo Section */}
      <section className="demo-section premium-section">
        <div className="premium-container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="premium-heading">
              Experience AI Detection
              <span className="premium-gradient-text"> In Action</span>
            </h2>
            <p className="premium-body">
              Try our advanced deepfake detection technology with real-time results
              and comprehensive analysis.
            </p>
          </motion.div>
          <InteractiveDemo />
        </div>
      </section>

      {/* Performance Dashboard Section */}
      <section className="performance-section premium-section">
        <div className="premium-container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="premium-heading">
              Real-Time
              <span className="premium-gradient-text-secondary"> Performance Metrics</span>
            </h2>
            <p className="premium-body">
              Monitor our AI systems' performance with live statistics and insights
              from our global detection network.
            </p>
          </motion.div>
          <PerformanceDashboard />
        </div>
      </section>

      {/* Advanced Analytics Section */}
      <section className="analytics-section premium-section">
        <div className="premium-container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="premium-heading">
              Deep Analytics &
              <span className="premium-gradient-text"> Intelligence</span>
            </h2>
            <p className="premium-body">
              Comprehensive insights and advanced reporting for enterprise-level
              threat analysis and prevention.
            </p>
          </motion.div>
          <AdvancedStats />
        </div>
      </section>

      {/* 3D Visualizations Section */}
      <section className="visualizations-section premium-section">
        <div className="premium-container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="premium-heading">
              AI Technology
              <span className="premium-gradient-text-secondary"> Visualizations</span>
            </h2>
            <p className="premium-body">
              Explore the inner workings of our quantum-enhanced neural networks
              through immersive 3D visualizations.
            </p>
          </motion.div>

          <div className="visualizations-grid">
            <motion.div
              className="visualization-card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3>Neural Network Architecture</h3>
              <ThreeDVisualization type="neural-network" isActive={true} />
              <p>Visualize our multi-layer deep learning models in real-time</p>
            </motion.div>
            
            <motion.div
              className="visualization-card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3>Quantum Processing</h3>
              <ThreeDVisualization type="dna-helix" isActive={true} />
              <p>Experience quantum-enhanced detection algorithms</p>
            </motion.div>
            
            <motion.div
              className="visualization-card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3>Data Flow Patterns</h3>
              <ThreeDVisualization type="particle-system" isActive={true} />
              <p>Watch data flow through our processing pipeline</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <PremiumPricing />

      {/* Final CTA Section */}
      <section className="final-cta-section premium-section">
        <div className="premium-container">
          <motion.div
            className="cta-content premium-glass-strong premium-shadow-strong"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="cta-header">
              <h2 className="premium-heading">
                Ready to Defend Against
                <span className="premium-gradient-text"> AI Deception?</span>
              </h2>
              <p className="premium-body">
                Join thousands of enterprises already protecting their digital assets
                with our advanced deepfake detection technology.
              </p>
            </div>

            <div className="cta-stats">
              <div className="stat-item">
                <div className="stat-number premium-gradient-text">500K+</div>
                <div className="stat-label">Protected Users</div>
              </div>
              <div className="stat-item">
                <div className="stat-number premium-gradient-text">99.97%</div>
                <div className="stat-label">Detection Accuracy</div>
              </div>
              <div className="stat-item">
                <div className="stat-number premium-gradient-text">2.8M+</div>
                <div className="stat-label">Threats Blocked</div>
              </div>
              <div className="stat-item">
                <div className="stat-number premium-gradient-text">190+</div>
                <div className="stat-label">Countries Served</div>
              </div>
            </div>

            <div className="cta-actions">
              <motion.button
                className="premium-cta-btn primary premium-pulse"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Start Enterprise Trial</span>
                <div className="btn-shine"></div>
              </motion.button>
              
              <motion.button
                className="premium-cta-btn secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Schedule Demo</span>
              </motion.button>
            </div>

            <div className="trust-badges">
              <div className="trust-badge">
                <span>🛡️</span>
                <span>SOC 2 Certified</span>
              </div>
              <div className="trust-badge">
                <span>🔒</span>
                <span>GDPR Compliant</span>
              </div>
              <div className="trust-badge">
                <span>⚡</span>
                <span>99.9% Uptime</span>
              </div>
              <div className="trust-badge">
                <span>🎯</span>
                <span>24/7 Support</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PremiumHome;