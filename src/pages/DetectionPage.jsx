import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NeuralNetworkLoader, QuantumSpinner, PulseLoader } from '../components/LoadingStates';
import ThreeDVisualization from '../components/ThreeDVisualization';
import './DetectionPage.css';

const DetectionPage = () => {
  const [activeTab, setActiveTab] = useState('upload');
  const [dragOver, setDragOver] = useState(false);
  const [files, setFiles] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState([]);
  const [urlInput, setUrlInput] = useState('');
  const [realtimeActive, setRealtimeActive] = useState(false);
  
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);

  const acceptedTypes = {
    image: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    video: ['video/mp4', 'video/avi', 'video/mov', 'video/wmv'],
    audio: ['audio/mp3', 'audio/wav', 'audio/ogg', 'audio/m4a']
  };

  const allAcceptedTypes = [...acceptedTypes.image, ...acceptedTypes.video, ...acceptedTypes.audio];

  const tabs = [
    { id: 'upload', label: 'File Upload', icon: '📁' },
    { id: 'realtime', label: 'Real-Time', icon: '🎥' },
    { id: 'url', label: 'URL Analysis', icon: '🔗' },
    { id: 'batch', label: 'Batch Process', icon: '📊' }
  ];

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files);
    const validFiles = droppedFiles.filter(file => 
      allAcceptedTypes.includes(file.type)
    );
    
    if (validFiles.length > 0) {
      addFiles(validFiles);
    }
  }, []);

  const addFiles = (newFiles) => {
    const processedFiles = newFiles.map(file => ({
      id: Date.now() + Math.random(),
      file,
      name: file.name,
      size: file.size,
      type: getFileType(file.type),
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
      status: 'pending'
    }));
    
    setFiles(prev => [...prev, ...processedFiles]);
  };

  const getFileType = (mimeType) => {
    if (acceptedTypes.image.includes(mimeType)) return 'image';
    if (acceptedTypes.video.includes(mimeType)) return 'video';
    if (acceptedTypes.audio.includes(mimeType)) return 'audio';
    return 'unknown';
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const removeFile = (id) => {
    setFiles(prev => prev.filter(file => file.id !== id));
  };

  const analyzeFiles = async () => {
    if (files.length === 0) return;
    
    setAnalyzing(true);
    setResults([]);
    
    // Simulate analysis process with enhanced stages
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      // Update file status to analyzing
      setFiles(prev => prev.map(f => 
        f.id === file.id ? { ...f, status: 'analyzing', progress: 0 } : f
      ));
      
      // Simulate processing stages with progress updates
      const stages = [
        { name: 'Preprocessing', duration: 800 },
        { name: 'Feature Extraction', duration: 1200 },
        { name: 'Neural Analysis', duration: 2000 },
        { name: 'Pattern Recognition', duration: 1500 },
        { name: 'Final Validation', duration: 500 }
      ];
      
      let totalProgress = 0;
      for (let j = 0; j < stages.length; j++) {
        const stage = stages[j];
        await new Promise(resolve => setTimeout(resolve, stage.duration));
        totalProgress = ((j + 1) / stages.length) * 100;
        
        setFiles(prev => prev.map(f => 
          f.id === file.id ? { ...f, progress: Math.round(totalProgress), currentStage: stage.name } : f
        ));
      }
      
      // Generate enhanced mock result
      const confidence = 0.15 + Math.random() * 0.8; // 15-95%
      const isDeepfake = confidence > 0.7;
      const techniques = [];
      const detectionMethods = [];
      
      if (isDeepfake) {
        techniques.push('Face Swap', 'Expression Transfer');
        if (Math.random() > 0.5) techniques.push('Lip Sync Manipulation');
        if (file.type === 'audio') techniques.push('Voice Cloning', 'Pitch Modification');
        if (file.type === 'video') techniques.push('Temporal Inconsistency');
      }
      
      detectionMethods.push('CNN Analysis', 'Temporal Coherence');
      if (file.type === 'image' || file.type === 'video') {
        detectionMethods.push('Facial Landmark Detection', 'Lighting Analysis');
      }
      if (file.type === 'audio') {
        detectionMethods.push('Spectral Analysis', 'Prosodic Pattern Recognition');
      }
      
      const result = {
        id: file.id,
        filename: file.name,
        type: file.type,
        confidence: Math.round(confidence * 100),
        isDeepfake,
        analysis: {
          faceManipulation: file.type !== 'audio' && Math.random() > 0.5,
          audioCloning: file.type === 'audio' && Math.random() > 0.6,
          textGeneration: false,
          imageGeneration: file.type === 'image' && Math.random() > 0.4,
          techniques,
          detectionMethods,
          modelUsed: isDeepfake ? ['DeepFake-o-meter v2.1', 'FaceForensics++', 'Xception-based CNN'] : ['Standard Authenticity Verification'],
          processingTime: (stages.reduce((sum, stage) => sum + stage.duration, 0)).toFixed(0) + 'ms',
          metadata: {
            resolution: file.type === 'video' ? `${Math.floor(Math.random() * 1000) + 720}x${Math.floor(Math.random() * 500) + 480}` : null,
            duration: file.type === 'video' || file.type === 'audio' ? `${Math.floor(Math.random() * 300) + 30}s` : null,
            bitrate: file.type === 'audio' ? `${Math.floor(Math.random() * 192) + 128}kbps` : null,
            frameRate: file.type === 'video' ? `${Math.floor(Math.random() * 30) + 24}fps` : null
          },
          riskFactors: {
            'Compression Artifacts': Math.floor(Math.random() * 100),
            'Facial Consistency': Math.floor(Math.random() * 100),
            'Lighting Analysis': Math.floor(Math.random() * 100),
            'Temporal Coherence': file.type === 'video' ? Math.floor(Math.random() * 100) : null,
            'Spectral Integrity': file.type === 'audio' ? Math.floor(Math.random() * 100) : null
          }
        }
      };
      
      setResults(prev => [...prev, result]);
      
      // Update file status to complete
      setFiles(prev => prev.map(f => 
        f.id === file.id ? { ...f, status: 'complete', progress: 100 } : f
      ));
    }
    
    setAnalyzing(false);
  };

  const analyzeUrl = async () => {
    if (!urlInput.trim()) return;
    
    setAnalyzing(true);
    
    // Simulate URL analysis
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const confidence = 0.2 + Math.random() * 0.7;
    const isDeepfake = confidence > 0.6;
    
    const result = {
      id: Date.now(),
      filename: urlInput,
      type: 'url',
      confidence: Math.round(confidence * 100),
      isDeepfake,
      analysis: {
        contentType: 'Video',
        duration: '2:34',
        resolution: '1920x1080',
        techniques: isDeepfake ? ['Face Swap', 'Voice Cloning'] : [],
        processingTime: '3200ms'
      }
    };
    
    setResults([result]);
    setAnalyzing(false);
  };

  const startRealTimeDetection = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: true 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setRealtimeActive(true);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
    }
  };

  const stopRealTimeDetection = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setRealtimeActive(false);
  };

  return (
    <div className="detection-page">
      <div className="detection-container">
        {/* Header */}
        <motion.div 
          className="page-header"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>AI Content Detection</h1>
          <p>Upload your media files to detect AI-generated or manipulated content</p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div 
          className="tab-navigation"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="tab-icon">{tab.icon}</span>
              {tab.label}
              {activeTab === tab.id && (
                <motion.div 
                  className="tab-indicator"
                  layoutId="tabIndicator"
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="tab-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* File Upload Tab */}
            {activeTab === 'upload' && (
              <div className="upload-section">
                <div 
                  className={`drop-zone ${dragOver ? 'drag-over' : ''}`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="drop-zone-content">
                    <motion.div 
                      className="upload-icon"
                      animate={{ y: dragOver ? -10 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      📁
                    </motion.div>
                    <h3>Drop files here or click to browse</h3>
                    <p>Supports images, videos, and audio files up to 100MB</p>
                    <div className="supported-formats">
                      <span>Images: JPG, PNG, GIF, WEBP</span>
                      <span>Videos: MP4, AVI, MOV, WMV</span>
                      <span>Audio: MP3, WAV, OGG, M4A</span>
                    </div>
                  </div>
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept={allAcceptedTypes.join(',')}
                    onChange={(e) => addFiles(Array.from(e.target.files))}
                    style={{ display: 'none' }}
                  />
                </div>

                {/* File List */}
                {files.length > 0 && (
                  <motion.div 
                    className="file-list"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="file-list-header">
                      <h3>Selected Files ({files.length})</h3>
                      <button 
                        className="clear-all-btn"
                        onClick={() => setFiles([])}
                      >
                        Clear All
                      </button>
                    </div>

                    <div className="files">
                      {files.map((file) => (
                        <motion.div
                          key={file.id}
                          className={`file-item ${file.status}`}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          layout
                        >
                          <div className="file-preview">
                            {file.preview ? (
                              <img src={file.preview} alt={file.name} />
                            ) : (
                              <div className="file-type-icon">
                                {file.type === 'video' ? '🎥' : 
                                 file.type === 'audio' ? '🎵' : '📄'}
                              </div>
                            )}
                          </div>

                          <div className="file-info">
                            <div className="file-name">{file.name}</div>
                            <div className="file-details">
                              <span className="file-size">{formatFileSize(file.size)}</span>
                              <span className="file-type">{file.type.toUpperCase()}</span>
                            </div>
                          </div>

                          <div className="file-status">
                            {file.status === 'pending' && (
                              <span className="status-badge pending">Ready</span>
                            )}
                            {file.status === 'analyzing' && (
                              <div className="analyzing-indicator">
                                <div className="spinner"></div>
                                <span>Analyzing...</span>
                              </div>
                            )}
                            {file.status === 'complete' && (
                              <span className="status-badge complete">Complete</span>
                            )}
                          </div>

                          <button 
                            className="remove-file-btn"
                            onClick={() => removeFile(file.id)}
                            disabled={file.status === 'analyzing'}
                          >
                            ✕
                          </button>
                        </motion.div>
                      ))}
                    </div>

                    <motion.button 
                      className="analyze-btn"
                      onClick={analyzeFiles}
                      disabled={analyzing || files.length === 0}
                      whileHover={{ scale: analyzing ? 1 : 1.05 }}
                      whileTap={{ scale: analyzing ? 1 : 0.95 }}
                    >
                      {analyzing ? (
                        <>
                          <div className="spinner"></div>
                          Analyzing Files...
                        </>
                      ) : (
                        <>
                          🔍 Analyze Files ({files.length})
                        </>
                      )}
                    </motion.button>
                  </motion.div>
                )}
              </div>
            )}

            {/* Real-time Detection Tab */}
            {activeTab === 'realtime' && (
              <div className="realtime-section">
                <div className="realtime-container">
                  <div className="camera-container">
                    <video
                      ref={videoRef}
                      autoPlay
                      muted
                      playsInline
                      className="camera-feed"
                    />
                    {!realtimeActive && (
                      <div className="camera-placeholder">
                        <div className="camera-icon">📹</div>
                        <h3>Real-Time Detection</h3>
                        <p>Enable camera access to start real-time deepfake detection</p>
                      </div>
                    )}
                    
                    {realtimeActive && (
                      <div className="realtime-overlay">
                        <div className="detection-status">
                          <div className="status-indicator active"></div>
                          <span>Analyzing in real-time...</span>
                        </div>
                        <div className="confidence-meter">
                          <div className="meter-label">Authenticity</div>
                          <div className="meter-bar">
                            <div className="meter-fill" style={{width: '87%'}}></div>
                          </div>
                          <div className="meter-value">87% Authentic</div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="realtime-controls">
                    {!realtimeActive ? (
                      <motion.button 
                        className="control-btn primary"
                        onClick={startRealTimeDetection}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        🎥 Start Detection
                      </motion.button>
                    ) : (
                      <motion.button 
                        className="control-btn secondary"
                        onClick={stopRealTimeDetection}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        ⏹️ Stop Detection
                      </motion.button>
                    )}
                  </div>

                  <div className="realtime-info">
                    <h3>Real-Time Detection Features</h3>
                    <ul>
                      <li>🔍 Instant face manipulation detection</li>
                      <li>🎭 Expression transfer analysis</li>
                      <li>🗣️ Voice cloning detection (if audio enabled)</li>
                      <li>⚡ Sub-second processing time</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* URL Analysis Tab */}
            {activeTab === 'url' && (
              <div className="url-section">
                <div className="url-input-container">
                  <h3>Analyze Media from URL</h3>
                  <p>Enter the URL of an image, video, or audio file to analyze</p>
                  
                  <div className="url-input-wrapper">
                    <input
                      type="url"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      placeholder="https://example.com/media.mp4"
                      className="url-input"
                    />
                    <motion.button 
                      className="url-analyze-btn"
                      onClick={analyzeUrl}
                      disabled={!urlInput.trim() || analyzing}
                      whileHover={{ scale: urlInput.trim() && !analyzing ? 1.05 : 1 }}
                      whileTap={{ scale: urlInput.trim() && !analyzing ? 0.95 : 1 }}
                    >
                      {analyzing ? <div className="spinner"></div> : '🔍'} 
                      Analyze URL
                    </motion.button>
                  </div>

                  <div className="url-examples">
                    <h4>Supported URL formats:</h4>
                    <div className="example-urls">
                      <span>Direct media links (jpg, png, mp4, mp3, etc.)</span>
                      <span>YouTube, Vimeo, TikTok videos</span>
                      <span>Social media posts with media</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Batch Processing Tab */}
            {activeTab === 'batch' && (
              <div className="batch-section">
                <div className="batch-container">
                  <h3>Batch Processing</h3>
                  <p>Upload multiple files for simultaneous analysis</p>
                  
                  <div className="batch-features">
                    <div className="feature-item">
                      <div className="feature-icon">📊</div>
                      <h4>Bulk Analysis</h4>
                      <p>Process up to 50 files simultaneously</p>
                    </div>
                    <div className="feature-item">
                      <div className="feature-icon">📈</div>
                      <h4>Progress Tracking</h4>
                      <p>Monitor analysis progress in real-time</p>
                    </div>
                    <div className="feature-item">
                      <div className="feature-icon">📋</div>
                      <h4>Detailed Reports</h4>
                      <p>Export comprehensive analysis reports</p>
                    </div>
                    <div className="feature-item">
                      <div className="feature-icon">⚡</div>
                      <h4>Parallel Processing</h4>
                      <p>Faster results with concurrent analysis</p>
                    </div>
                  </div>

                  <div className="batch-upload-zone">
                    <div className="upload-icon">📁</div>
                    <h4>Drop multiple files here</h4>
                    <p>Or click to select files for batch processing</p>
                    <button className="select-files-btn">Select Files</button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Results Section */}
        {results.length > 0 && (
          <motion.div 
            className="results-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2>Analysis Results</h2>
            
            <div className="results-grid">
              {results.map((result) => (
                <motion.div
                  key={result.id}
                  className={`result-card ${result.isDeepfake ? 'deepfake' : 'authentic'}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="result-header">
                    <div className="result-icon">
                      {result.isDeepfake ? '⚠️' : '✅'}
                    </div>
                    <div className="result-info">
                      <h4>{result.filename}</h4>
                      <span className={`result-status ${result.isDeepfake ? 'fake' : 'real'}`}>
                        {result.isDeepfake ? 'AI Generated/Manipulated' : 'Authentic Content'}
                      </span>
                    </div>
                  </div>

                  <div className="confidence-score">
                    <div className="confidence-label">
                      Confidence Score
                    </div>
                    <div className={`confidence-value ${result.isDeepfake ? 'high-risk' : 'low-risk'}`}>
                      {result.confidence}%
                    </div>
                  </div>

                  <div className="analysis-details">
                    <h5>Analysis Details</h5>
                    {result.analysis.techniques.length > 0 && (
                      <div className="detected-techniques">
                        <span className="detail-label">Detected Techniques:</span>
                        <div className="techniques-list">
                          {result.analysis.techniques.map((technique, index) => (
                            <span key={index} className="technique-tag">{technique}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="processing-info">
                      <span className="detail-label">Processing Time:</span>
                      <span className="detail-value">{result.analysis.processingTime}</span>
                    </div>
                  </div>

                  <div className="result-actions">
                    <button className="action-btn">View Details</button>
                    <button className="action-btn secondary">Download Report</button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default DetectionPage;