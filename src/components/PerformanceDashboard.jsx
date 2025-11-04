import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './PerformanceDashboard.css';

const PerformanceDashboard = () => {
  const [systemStats, setSystemStats] = useState({});
  const [networkStatus, setNetworkStatus] = useState('online');
  const [activeModels, setActiveModels] = useState([]);
  const [processingQueue, setProcessingQueue] = useState([]);

  useEffect(() => {
    // Simulate real-time system monitoring
    const updateStats = () => {
      setSystemStats({
        cpuUsage: Math.floor(Math.random() * 40) + 30, // 30-70%
        memoryUsage: Math.floor(Math.random() * 30) + 50, // 50-80%
        gpuUsage: Math.floor(Math.random() * 60) + 20, // 20-80%
        networkLatency: Math.floor(Math.random() * 50) + 10, // 10-60ms
        activeConnections: Math.floor(Math.random() * 500) + 1200,
        throughput: Math.floor(Math.random() * 100) + 200, // 200-300 req/min
        errorRate: Math.random() * 0.5, // 0-0.5%
        uptime: 99.97 + Math.random() * 0.03 // 99.97-100%
      });

      setActiveModels([
        { name: 'FaceForensics++ v3.2', status: 'active', load: Math.floor(Math.random() * 30) + 40 },
        { name: 'Xception-based CNN', status: 'active', load: Math.floor(Math.random() * 25) + 35 },
        { name: 'DeepFake-o-meter v2.1', status: 'active', load: Math.floor(Math.random() * 20) + 30 },
        { name: 'Audio Forensics Model', status: 'standby', load: Math.floor(Math.random() * 15) + 10 },
        { name: 'Video Temporal Analysis', status: 'active', load: Math.floor(Math.random() * 35) + 25 }
      ]);

      setProcessingQueue([
        { id: 'proc_1', type: 'video', progress: Math.min(Math.random() * 100, 95), eta: '2m 34s' },
        { id: 'proc_2', type: 'image', progress: Math.min(Math.random() * 100, 87), eta: '45s' },
        { id: 'proc_3', type: 'audio', progress: Math.min(Math.random() * 100, 72), eta: '3m 12s' },
        { id: 'proc_4', type: 'batch', progress: Math.min(Math.random() * 100, 28), eta: '8m 45s' }
      ]);
    };

    updateStats();
    const interval = setInterval(updateStats, 3000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#00ff9d';
      case 'standby': return '#ffd700';
      case 'offline': return '#ff6b6b';
      default: return '#ffffff';
    }
  };

  const getProgressColor = (progress) => {
    if (progress > 80) return '#00ff9d';
    if (progress > 50) return '#ffd700';
    return '#ff6b6b';
  };

  const formatUptime = (uptime) => {
    if (uptime === undefined || uptime === null) return '0.000%';
    return `${uptime.toFixed(3)}%`;
  };

  return (
    <div className="performance-dashboard">
      <div className="dashboard-header">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          System Performance
        </motion.h2>
        <div className="dashboard-status">
          <div className={`status-indicator ${networkStatus}`}>
            <div className="status-dot"></div>
            <span>{networkStatus === 'online' ? 'All Systems Online' : 'System Issues Detected'}</span>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* System Resources */}
        <motion.div 
          className="dashboard-card system-resources"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="card-header">
            <h3>System Resources</h3>
            <div className="refresh-indicator">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                ⟳
              </motion.div>
            </div>
          </div>

          <div className="resources-grid">
            <div className="resource-item">
              <div className="resource-label">CPU Usage</div>
              <div className="resource-meter">
                <div className="meter-track">
                  <motion.div 
                    className="meter-fill cpu"
                    initial={{ width: 0 }}
                    animate={{ width: `${systemStats.cpuUsage}%` }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
                <span className="resource-value">{systemStats.cpuUsage}%</span>
              </div>
            </div>

            <div className="resource-item">
              <div className="resource-label">Memory</div>
              <div className="resource-meter">
                <div className="meter-track">
                  <motion.div 
                    className="meter-fill memory"
                    initial={{ width: 0 }}
                    animate={{ width: `${systemStats.memoryUsage}%` }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
                <span className="resource-value">{systemStats.memoryUsage}%</span>
              </div>
            </div>

            <div className="resource-item">
              <div className="resource-label">GPU Load</div>
              <div className="resource-meter">
                <div className="meter-track">
                  <motion.div 
                    className="meter-fill gpu"
                    initial={{ width: 0 }}
                    animate={{ width: `${systemStats.gpuUsage}%` }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
                <span className="resource-value">{systemStats.gpuUsage}%</span>
              </div>
            </div>

            <div className="resource-item">
              <div className="resource-label">Network</div>
              <div className="resource-meter">
                <div className="network-stats">
                  <span className="latency">{systemStats.networkLatency}ms</span>
                  <span className="connections">{systemStats.activeConnections} conn</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* AI Models Status */}
        <motion.div 
          className="dashboard-card models-status"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="card-header">
            <h3>AI Models</h3>
            <span className="model-count">{activeModels.filter(m => m.status === 'active').length} Active</span>
          </div>

          <div className="models-list">
            {activeModels.map((model, index) => (
              <motion.div 
                key={model.name}
                className="model-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="model-info">
                  <div className="model-name">{model.name}</div>
                  <div className="model-meta">
                    <span 
                      className="model-status"
                      style={{ color: getStatusColor(model.status) }}
                    >
                      {model.status}
                    </span>
                    <span className="model-load">{model.load}% load</span>
                  </div>
                </div>
                <div className="model-indicator">
                  <div 
                    className="load-ring"
                    style={{ '--load-percentage': `${model.load}%` }}
                  >
                    <span>{model.load}%</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Processing Queue */}
        <motion.div 
          className="dashboard-card processing-queue"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="card-header">
            <h3>Processing Queue</h3>
            <span className="queue-count">{processingQueue.length} Jobs</span>
          </div>

          <div className="queue-list">
            {processingQueue.map((job, index) => (
              <motion.div 
                key={job.id}
                className="queue-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="job-info">
                  <div className="job-id">{job.id}</div>
                  <div className="job-meta">
                    <span className="job-type">{job.type}</span>
                    <span className="job-eta">ETA: {job.eta}</span>
                  </div>
                </div>
                <div className="job-progress">
                  <div className="progress-track">
                    <motion.div 
                      className="progress-fill"
                      style={{ backgroundColor: getProgressColor(job.progress) }}
                      initial={{ width: 0 }}
                      animate={{ width: `${job.progress}%` }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                  <span className="progress-value">{Math.floor(job.progress)}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Performance Metrics */}
        <motion.div 
          className="dashboard-card performance-metrics"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="card-header">
            <h3>Performance Metrics</h3>
            <div className="metrics-period">Last 5 min</div>
          </div>

          <div className="metrics-grid">
            <div className="metric-item">
              <div className="metric-icon">📊</div>
              <div className="metric-value">{systemStats.throughput}</div>
              <div className="metric-label">Requests/min</div>
              <div className="metric-trend positive">+12.3%</div>
            </div>

            <div className="metric-item">
              <div className="metric-icon">⚡</div>
              <div className="metric-value">1.2s</div>
              <div className="metric-label">Avg Response</div>
              <div className="metric-trend negative">-8.7%</div>
            </div>

            <div className="metric-item">
              <div className="metric-icon">🎯</div>
              <div className="metric-value">99.7%</div>
              <div className="metric-label">Accuracy</div>
              <div className="metric-trend positive">+0.2%</div>
            </div>

            <div className="metric-item">
              <div className="metric-icon">⏱️</div>
              <div className="metric-value">{formatUptime(systemStats.uptime)}</div>
              <div className="metric-label">Uptime</div>
              <div className="metric-trend positive">99.97%</div>
            </div>
          </div>
        </motion.div>

        {/* System Health */}
        <motion.div 
          className="dashboard-card system-health"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="card-header">
            <h3>System Health</h3>
            <div className="health-score">
              <span className="score-value">98.7</span>
              <span className="score-label">Health Score</span>
            </div>
          </div>

          <div className="health-indicators">
            <div className="health-item">
              <div className="health-icon green">✓</div>
              <div className="health-text">
                <div className="health-title">API Endpoints</div>
                <div className="health-status">All operational</div>
              </div>
            </div>

            <div className="health-item">
              <div className="health-icon green">✓</div>
              <div className="health-text">
                <div className="health-title">Database</div>
                <div className="health-status">Optimal performance</div>
              </div>
            </div>

            <div className="health-item">
              <div className="health-icon yellow">⚠</div>
              <div className="health-text">
                <div className="health-title">Storage</div>
                <div className="health-status">78% capacity</div>
              </div>
            </div>

            <div className="health-item">
              <div className="health-icon green">✓</div>
              <div className="health-text">
                <div className="health-title">Security</div>
                <div className="health-status">No threats detected</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div 
          className="dashboard-card recent-activity"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="card-header">
            <h3>Recent Activity</h3>
            <div className="activity-filter">All Events</div>
          </div>

          <div className="activity-timeline">
            {[
              { time: '14:32', event: 'Model update completed', type: 'success' },
              { time: '14:28', event: 'High CPU usage detected', type: 'warning' },
              { time: '14:25', event: 'Batch processing started', type: 'info' },
              { time: '14:23', event: 'New threat pattern identified', type: 'alert' },
              { time: '14:20', event: 'System backup completed', type: 'success' }
            ].map((activity, index) => (
              <motion.div 
                key={index}
                className={`activity-item ${activity.type}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="activity-time">{activity.time}</div>
                <div className="activity-event">{activity.event}</div>
                <div className="activity-indicator"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PerformanceDashboard;