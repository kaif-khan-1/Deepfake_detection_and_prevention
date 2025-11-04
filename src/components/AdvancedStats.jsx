import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './AdvancedStats.css';

const AdvancedStats = () => {
  const [currentView, setCurrentView] = useState('overview');
  const [realTimeData, setRealTimeData] = useState({});
  const [isVisible, setIsVisible] = useState(false);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData(prev => ({
        ...prev,
        detections: (prev.detections || 2400000) + Math.floor(Math.random() * 10),
        processing: Math.floor(Math.random() * 50) + 20,
        accuracy: 99.7 + (Math.random() - 0.5) * 0.1,
        threats: (prev.threats || 156000) + Math.floor(Math.random() * 5)
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    
    const element = document.querySelector('.advanced-stats');
    if (element) observer.observe(element);
    
    return () => observer.disconnect();
  }, []);

  const statCategories = {
    overview: [
      {
        label: 'Total Detections',
        value: realTimeData.detections || 2400000,
        format: 'number',
        suffix: '+',
        icon: '🛡️',
        trend: '+12.3%',
        color: '#00f3ff'
      },
      {
        label: 'Processing Now',
        value: realTimeData.processing || 35,
        format: 'simple',
        suffix: ' files',
        icon: '⚡',
        trend: 'Real-time',
        color: '#ff00ff'
      },
      {
        label: 'Accuracy Rate',
        value: realTimeData.accuracy || 99.7,
        format: 'percentage',
        suffix: '%',
        icon: '🎯',
        trend: '+0.2%',
        color: '#00ff9d'
      },
      {
        label: 'Threats Blocked',
        value: realTimeData.threats || 156000,
        format: 'number',
        suffix: '+',
        icon: '🚫',
        trend: '+8.7%',
        color: '#ffd700'
      }
    ],
    performance: [
      {
        label: 'Avg Processing Time',
        value: 1.3,
        format: 'simple',
        suffix: 's',
        icon: '⚡',
        trend: '-15%',
        color: '#00f3ff'
      },
      {
        label: 'API Uptime',
        value: 99.98,
        format: 'percentage',
        suffix: '%',
        icon: '🔄',
        trend: '30d',
        color: '#00ff9d'
      },
      {
        label: 'Models Updated',
        value: 47,
        format: 'simple',
        suffix: ' today',
        icon: '🧠',
        trend: '+2',
        color: '#ff00ff'
      },
      {
        label: 'False Positives',
        value: 0.23,
        format: 'percentage',
        suffix: '%',
        icon: '📊',
        trend: '-5%',
        color: '#ffd700'
      }
    ],
    security: [
      {
        label: 'Deepfake Videos',
        value: 892000,
        format: 'number',
        suffix: '+',
        icon: '🎥',
        trend: '+15%',
        color: '#ff6b6b'
      },
      {
        label: 'Synthetic Audio',
        value: 234000,
        format: 'number',
        suffix: '+',
        icon: '🎵',
        trend: '+23%',
        color: '#ffd700'
      },
      {
        label: 'Face Swaps',
        value: 445000,
        format: 'number',
        suffix: '+',
        icon: '👤',
        trend: '+18%',
        color: '#00f3ff'
      },
      {
        label: 'Voice Clones',
        value: 167000,
        format: 'number',
        suffix: '+',
        icon: '🗣️',
        trend: '+31%',
        color: '#ff00ff'
      }
    ]
  };

  const formatValue = (value, format) => {
    if (format === 'number') {
      return value.toLocaleString();
    } else if (format === 'percentage') {
      return value.toFixed(1);
    }
    return value.toString();
  };

  const viewLabels = {
    overview: 'Global Overview',
    performance: 'System Performance',
    security: 'Threat Landscape'
  };

  return (
    <div className="advanced-stats">
      <motion.div 
        className="stats-header"
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2>Real-time Analytics</h2>
        <p>Live insights into our global deepfake detection network</p>
      </motion.div>

      {/* View Selector */}
      <motion.div 
        className="view-selector"
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {Object.keys(statCategories).map((view) => (
          <motion.button
            key={view}
            className={`view-btn ${currentView === view ? 'active' : ''}`}
            onClick={() => setCurrentView(view)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {viewLabels[view]}
          </motion.button>
        ))}
      </motion.div>

      {/* Stats Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          className="stats-grid"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          {statCategories[currentView].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="stat-card"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1 + 0.3,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -5, 
                boxShadow: `0 10px 30px ${stat.color}20` 
              }}
            >
              <div className="stat-header">
                <div 
                  className="stat-icon"
                  style={{ color: stat.color }}
                >
                  {stat.icon}
                </div>
                <div 
                  className="stat-trend"
                  style={{ color: stat.trend.startsWith('+') ? '#00ff9d' : stat.trend.startsWith('-') ? '#ff6b6b' : '#ffd700' }}
                >
                  {stat.trend}
                </div>
              </div>

              <div className="stat-value">
                <motion.span
                  className="value-number"
                  style={{ color: stat.color }}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                >
                  {formatValue(stat.value, stat.format)}
                </motion.span>
                <span className="value-suffix">{stat.suffix}</span>
              </div>

              <div className="stat-label">{stat.label}</div>

              {/* Animated background effect */}
              <motion.div
                className="stat-glow"
                style={{ 
                  background: `radial-gradient(circle, ${stat.color}15, transparent)` 
                }}
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.5
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Global Activity Feed */}
      <motion.div 
        className="activity-feed"
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <h3>Global Activity Feed</h3>
        <div className="activity-stream">
          {[
            { type: 'detection', location: 'New York', content: 'Deepfake video detected', time: '2s ago', severity: 'high' },
            { type: 'scan', location: 'London', content: 'Batch scan completed', time: '8s ago', severity: 'medium' },
            { type: 'threat', location: 'Tokyo', content: 'Voice clone attempt blocked', time: '15s ago', severity: 'critical' },
            { type: 'update', location: 'Global', content: 'AI model updated', time: '32s ago', severity: 'low' },
            { type: 'detection', location: 'Berlin', content: 'Synthetic image flagged', time: '47s ago', severity: 'medium' }
          ].map((activity, index) => (
            <motion.div
              key={index}
              className={`activity-item ${activity.severity}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + index * 0.1 }}
            >
              <div className="activity-indicator" />
              <div className="activity-content">
                <div className="activity-main">
                  <span className="activity-location">{activity.location}</span>
                  <span className="activity-text">{activity.content}</span>
                </div>
                <div className="activity-time">{activity.time}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Performance Metrics Visualization */}
      <motion.div 
        className="metrics-visualization"
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 1.2 }}
      >
        <h3>Detection Accuracy Over Time</h3>
        <div className="metrics-chart">
          {Array.from({ length: 24 }).map((_, hour) => {
            const accuracy = 95 + Math.random() * 5;
            const height = (accuracy / 100) * 100;
            
            return (
              <motion.div
                key={hour}
                className="chart-bar"
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ 
                  duration: 0.5, 
                  delay: 1.5 + hour * 0.05 
                }}
                style={{
                  background: `linear-gradient(180deg, 
                    ${accuracy > 98 ? '#00ff9d' : accuracy > 95 ? '#ffd700' : '#ff6b6b'}, 
                    transparent)`
                }}
              />
            );
          })}
        </div>
        <div className="chart-labels">
          <span>24h ago</span>
          <span>12h ago</span>
          <span>Now</span>
        </div>
      </motion.div>
    </div>
  );
};

export default AdvancedStats;