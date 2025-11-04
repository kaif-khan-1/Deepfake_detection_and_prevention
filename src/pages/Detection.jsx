import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Detection.css';
import DeepfakeDetection from '../components/DeepfakeDetection';

const Detection = () => {
  const [activeTab, setActiveTab] = useState('realtime');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [detectionResult, setDetectionResult] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [stream, setStream] = useState(null);
  
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  // Camera setup
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setCameraActive(true);
    } catch (error) {
      console.error('Error accessing camera:', error);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setCameraActive(false);
  };

  // File upload handler
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      // Create object URL for preview
      const fileUrl = URL.createObjectURL(file);
      setUploadedFile(prev => ({ ...prev, preview: fileUrl }));
    }
  };

  // Analysis simulation
  const startAnalysis = () => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);
    setDetectionResult(null);

    const interval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          // Simulate detection result
          const isFake = Math.random() > 0.7;
          setDetectionResult({
            isDeepfake: isFake,
            confidence: Math.random() * 30 + 70,
            details: {
              faceSwap: Math.random() * 40,
              lipSync: Math.random() * 35,
              eyeBlink: Math.random() * 50,
              texture: Math.random() * 45
            },
            timestamp: new Date().toLocaleTimeString()
          });
          return 100;
        }
        return prev + Math.random() * 10;
      });
    }, 200);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  return (
    <div className="detector-page">
      {/* Header Section */}
      <motion.section 
        className="hero-section"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Advanced Deepfake Detection
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Powered by neural networks and AI algorithms to detect manipulated media
          </motion.p>
        </div>
        
        <DeepfakeDetection />
        
        <motion.div 
          className="stats-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="stat-item">
            <div className="stat-value">99.2%</div>
            <div className="stat-label">Accuracy</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">50K+</div>
            <div className="stat-label">Analyses</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">0.3s</div>
            <div className="stat-label">Avg. Speed</div>
          </div>
        </motion.div>
      </motion.section>

      {/* Detection Tabs */}
      <section className="detection-section">
        <div className="tabs-container">
          <div className="tabs-header">
            {['upload','realtime', 'batch'].map((tab) => (
              <motion.button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              > 
                {tab === 'upload' && '📁 Upload Media'}
                {tab === 'realtime' && '🎥 Real-time Detection'}
                {tab === 'batch' && '📊 Batch Analysis'}
              </motion.button>
            ))}
          </div>

          <div className="tab-content">
            <AnimatePresence mode="wait">
              {/* Real-time Detection Tab */}
              {activeTab === 'realtime' && (
                <motion.div
                  key="realtime"
                  className="tab-panel"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                >
                  <div className="camera-container">
                    <div className="camera-preview">
                      {cameraActive ? (
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          muted
                          className="camera-feed"
                        />
                      ) : (
                        <div className="camera-placeholder">
                          <div className="placeholder-icon">🎥</div>
                          <p>Camera feed will appear here</p>
                        </div>
                      )}
                      <canvas ref={canvasRef} className="detection-canvas" />
                    </div>
                    
                    <div className="camera-controls">
                      {!cameraActive ? (
                        <motion.button
                          className="control-btn primary"
                          onClick={startCamera}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Start Camera
                        </motion.button>
                      ) : (
                        <>
                          <motion.button
                            className="control-btn secondary"
                            onClick={stopCamera}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Stop Camera
                          </motion.button>
                          <motion.button
                            className="control-btn primary"
                            onClick={startAnalysis}
                            disabled={isAnalyzing}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            {isAnalyzing ? 'Analyzing...' : 'Start Analysis'}
                          </motion.button>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Upload Media Tab */}
              {activeTab === 'upload' && (
                <motion.div
                  key="upload"
                  className="tab-panel"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                >
                  <div className="upload-container">
                    <div 
                      className="upload-zone"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*,video/*"
                        onChange={handleFileUpload}
                        style={{ display: 'none' }}
                      />
                      
                      {uploadedFile ? (
                        <div className="file-preview">
                          {uploadedFile.type.startsWith('image/') ? (
                            <img src={uploadedFile.preview} alt="Preview" />
                          ) : (
                            <video src={uploadedFile.preview} controls />
                          )}
                          <div className="file-info">
                            <p>{uploadedFile.name}</p>
                            <p>{(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                          </div>
                        </div>
                      ) : (
                        <div className="upload-prompt">
                          <div className="upload-icon">📁</div>
                          <p>Click to upload image or video</p>
                          <span>Supports: JPG, PNG, MP4, MOV</span>
                        </div>
                      )}
                    </div>

                    <div className="upload-controls">
                      <motion.button
                        className="control-btn primary"
                        onClick={startAnalysis}
                        disabled={!uploadedFile || isAnalyzing}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {isAnalyzing ? 'Analyzing...' : 'Analyze Media'}
                      </motion.button>
                      
                      {uploadedFile && (
                        <motion.button
                          className="control-btn secondary"
                          onClick={() => setUploadedFile(null)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Clear
                        </motion.button>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Batch Analysis Tab */}
              {activeTab === 'batch' && (
                <motion.div
                  key="batch"
                  className="tab-panel"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                >
                  <div className="batch-container">
                    <div className="batch-upload">
                      <div className="batch-icon">📊</div>
                      <h3>Batch Media Analysis</h3>
                      <p>Upload multiple files for bulk deepfake detection</p>
                      <motion.button
                        className="control-btn primary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Select Files
                      </motion.button>
                    </div>
                    
                    <div className="batch-features">
                      <div className="feature-card">
                        <h4>⚡ Fast Processing</h4>
                        <p>Parallel analysis of multiple files</p>
                      </div>
                      <div className="feature-card">
                        <h4>📈 Detailed Reports</h4>
                        <p>Comprehensive analysis results</p>
                      </div>
                      <div className="feature-card">
                        <h4>🔒 Secure</h4>
                        <p>Your files are processed securely</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Analysis Progress */}
        <AnimatePresence>
          {isAnalyzing && (
            <motion.div
              className="progress-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="progress-content">
                <h3>Analyzing Media</h3>
                <div className="progress-bar-container">
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${analysisProgress}%` }}
                      transition={{ ease: "easeOut" }}
                    />
                  </div>
                  <span className="progress-text">{Math.round(analysisProgress)}%</span>
                </div>
                <div className="analysis-steps">
                  <div className="step active">Face Detection</div>
                  <div className={analysisProgress > 25 ? 'step active' : 'step'}>Feature Extraction</div>
                  <div className={analysisProgress > 50 ? 'step active' : 'step'}>Neural Analysis</div>
                  <div className={analysisProgress > 75 ? 'step active' : 'step'}>Result Compilation</div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Section */}
        <AnimatePresence>
          {detectionResult && (
            <motion.div
              className="results-section"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2>Analysis Results</h2>
              <div className={`result-card ${detectionResult.isDeepfake ? 'fake' : 'real'}`}>
                <div className="result-header">
                  <div className="result-verdict">
                    <h3>
                      {detectionResult.isDeepfake ? '🚨 DEEPFAKE DETECTED' : '✅ AUTHENTIC MEDIA'}
                    </h3>
                    <p>Confidence: {detectionResult.confidence.toFixed(1)}%</p>
                  </div>
                  <div className="result-confidence">
                    <div className="confidence-meter">
                      <div 
                        className="confidence-fill"
                        style={{ width: `${detectionResult.confidence}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="result-details">
                  <h4>Detailed Analysis:</h4>
                  <div className="metrics-grid">
                    <div className="metric">
                      <span className="metric-label">Face Swap Detection</span>
                      <div className="metric-value">
                        {detectionResult.details.faceSwap.toFixed(1)}%
                      </div>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Lip Sync Analysis</span>
                      <div className="metric-value">
                        {detectionResult.details.lipSync.toFixed(1)}%
                      </div>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Eye Blink Pattern</span>
                      <div className="metric-value">
                        {detectionResult.details.eyeBlink.toFixed(1)}%
                      </div>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Texture Consistency</span>
                      <div className="metric-value">
                        {detectionResult.details.texture.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                </div>

                <div className="result-actions">
                  <motion.button
                    className="control-btn primary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Download Report
                  </motion.button>
                  <motion.button
                    className="control-btn secondary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Share Results
                  </motion.button>
                  <motion.button
                    className="control-btn secondary"
                    onClick={() => setDetectionResult(null)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    New Analysis
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Advanced Detection Features
        </motion.h2>
        
        <div className="features-grid">
          {[
            {
              icon: '🧠',
              title: 'Neural Network Analysis',
              description: 'Deep learning models trained on millions of samples'
            },
            {
              icon: '⚡',
              title: 'Real-time Processing',
              description: 'Instant analysis with minimal latency'
            },
            {
              icon: '🔍',
              title: 'Multi-modal Detection',
              description: 'Analyze images, videos, and audio simultaneously'
            },
            {
              icon: '🛡️',
              title: 'Adversarial Protection',
              description: 'Resistant to evasion techniques'
            },
            {
              icon: '📊',
              title: 'Detailed Analytics',
              description: 'Comprehensive reports with confidence scores'
            },
            {
              icon: '🔒',
              title: 'Privacy First',
              description: 'Your data is never stored or shared'
            }
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Detection;