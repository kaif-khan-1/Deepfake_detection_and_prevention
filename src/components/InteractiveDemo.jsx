import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NeuralNetworkLoader } from './LoadingStates';
import './InteractiveDemo.css';

const InteractiveDemo = () => {
  const [activeDemo, setActiveDemo] = useState('image');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const demoTypes = [
    { id: 'image', label: 'Image Analysis', icon: '🖼️' },
    { id: 'video', label: 'Video Detection', icon: '🎥' },
    { id: 'audio', label: 'Audio Analysis', icon: '🎵' }
  ];

  const sampleResults = {
    image: {
      confidence: 87.3,
      verdict: 'Likely Deepfake',
      techniques: ['Face Swap', 'Expression Transfer'],
      details: {
        'Facial Consistency': 23,
        'Lighting Analysis': 89,
        'Compression Artifacts': 76,
        'Temporal Coherence': 'N/A'
      }
    },
    video: {
      confidence: 94.7,
      verdict: 'Deepfake Detected',
      techniques: ['Face Replacement', 'Lip Sync'],
      details: {
        'Facial Consistency': 12,
        'Lighting Analysis': 89,
        'Compression Artifacts': 45,
        'Temporal Coherence': 8
      }
    },
    audio: {
      confidence: 72.1,
      verdict: 'Possibly Synthetic',
      techniques: ['Voice Cloning', 'Pitch Modification'],
      details: {
        'Spectral Analysis': 34,
        'Prosodic Patterns': 67,
        'Background Noise': 88,
        'Vocal Artifacts': 29
      }
    }
  };

  const handleFileUpload = (file) => {
    if (!file) return;
    
    setIsAnalyzing(true);
    setProgress(0);
    setResults(null);

    // Simulate analysis progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          setResults(sampleResults[activeDemo]);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 300);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFileUpload(file);
  };

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    handleFileUpload(file);
  };

  useEffect(() => {
    setResults(null);
    setProgress(0);
  }, [activeDemo]);

  return (
    <div className="interactive-demo">
      <div className="demo-header">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Try Our AI Detection
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Experience the power of our deepfake detection technology firsthand
        </motion.p>
      </div>

      {/* Demo Type Selector */}
      <div className="demo-selector">
        {demoTypes.map((type) => (
          <motion.button
            key={type.id}
            className={`demo-type ${activeDemo === type.id ? 'active' : ''}`}
            onClick={() => setActiveDemo(type.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="demo-icon">{type.icon}</span>
            {type.label}
          </motion.button>
        ))}
      </div>

      <div className="demo-container">
        {/* Upload Area */}
        <motion.div
          className={`upload-area ${dragOver ? 'drag-over' : ''}`}
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onClick={() => fileInputRef.current?.click()}
          whileHover={{ scale: 1.02 }}
          layout
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={
              activeDemo === 'image' ? 'image/*' :
              activeDemo === 'video' ? 'video/*' :
              'audio/*'
            }
            onChange={handleFileInput}
            style={{ display: 'none' }}
          />

          {!isAnalyzing && !results && (
            <motion.div 
              className="upload-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="upload-icon">
                {activeDemo === 'image' && '📸'}
                {activeDemo === 'video' && '🎬'}
                {activeDemo === 'audio' && '🎙️'}
              </div>
              <h3>Upload {activeDemo === 'image' ? 'an Image' : activeDemo === 'video' ? 'a Video' : 'an Audio File'}</h3>
              <p>Drop your file here or click to browse</p>
              <div className="upload-formats">
                {activeDemo === 'image' && 'Supports: JPG, PNG, GIF, WebP'}
                {activeDemo === 'video' && 'Supports: MP4, MOV, AVI, WebM'}
                {activeDemo === 'audio' && 'Supports: MP3, WAV, OGG, M4A'}
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Analysis State */}
        <AnimatePresence>
          {isAnalyzing && (
            <motion.div 
              className="analysis-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <NeuralNetworkLoader isLoading={true} progress={Math.floor(progress)} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <AnimatePresence>
          {results && !isAnalyzing && (
            <motion.div
              className="results-panel"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.6, type: "spring" }}
            >
              <div className="results-header">
                <div className={`verdict ${results.verdict.toLowerCase().replace(/\s+/g, '-')}`}>
                  <div className="verdict-icon">
                    {results.confidence > 80 ? '🚫' : results.confidence > 50 ? '⚠️' : '✅'}
                  </div>
                  <div className="verdict-info">
                    <h3>{results.verdict}</h3>
                    <div className="confidence-score">
                      Confidence: {results.confidence}%
                    </div>
                  </div>
                </div>

                <div className="confidence-meter">
                  <div className="meter-track">
                    <motion.div
                      className="meter-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${results.confidence}%` }}
                      transition={{ duration: 1, delay: 0.3 }}
                    />
                  </div>
                  <div className="meter-labels">
                    <span>Real</span>
                    <span>Synthetic</span>
                  </div>
                </div>
              </div>

              <div className="techniques-detected">
                <h4>Techniques Detected:</h4>
                <div className="techniques-list">
                  {results.techniques.map((technique, index) => (
                    <motion.span
                      key={technique}
                      className="technique-tag"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {technique}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="analysis-details">
                <h4>Detailed Analysis:</h4>
                <div className="details-grid">
                  {Object.entries(results.details).map(([metric, score], index) => (
                    <motion.div
                      key={metric}
                      className="detail-item"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <div className="detail-label">{metric}</div>
                      <div className="detail-score">
                        {score === 'N/A' ? score : (
                          <>
                            <div className="score-bar">
                              <motion.div
                                className="score-fill"
                                initial={{ width: 0 }}
                                animate={{ width: `${score}%` }}
                                transition={{ duration: 0.8, delay: 0.7 + index * 0.1 }}
                              />
                            </div>
                            <span>{score}%</span>
                          </>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="results-actions">
                <motion.button
                  className="action-btn primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setResults(null);
                    setProgress(0);
                  }}
                >
                  Analyze Another File
                </motion.button>
                <motion.button
                  className="action-btn secondary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Download Report
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Feature Highlights */}
      <div className="demo-features">
        <motion.div
          className="feature-highlight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="highlight-icon">⚡</div>
          <h4>Real-time Analysis</h4>
          <p>Get results in under 2 seconds</p>
        </motion.div>
        <motion.div
          className="feature-highlight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <div className="highlight-icon">🔒</div>
          <h4>Privacy Protected</h4>
          <p>Files are never stored or shared</p>
        </motion.div>
        <motion.div
          className="feature-highlight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <div className="highlight-icon">🎯</div>
          <h4>99.7% Accuracy</h4>
          <p>Industry-leading detection rates</p>
        </motion.div>
      </div>
    </div>
  );
};

export default InteractiveDemo;