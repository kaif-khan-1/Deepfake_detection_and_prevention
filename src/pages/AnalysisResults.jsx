import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './AnalysisResults.css';

const AnalysisResults = () => {
  const [selectedResult, setSelectedResult] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [showDetails, setShowDetails] = useState(false);

  // Mock analysis results data
  const analysisResults = [
    {
      id: 1,
      filename: 'suspected_deepfake_video.mp4',
      uploadDate: '2024-01-15T10:30:00Z',
      type: 'video',
      size: '15.2 MB',
      duration: '0:45',
      isDeepfake: true,
      confidence: 94,
      status: 'completed',
      thumbnail: '/api/placeholder/300/200',
      analysis: {
        techniques: ['Face Swap', 'Expression Transfer', 'Lip Sync'],
        model: 'FaceSwap GAN v3.2',
        processingTime: '2.34s',
        frameAnalysis: {
          totalFrames: 1080,
          manipulatedFrames: 847,
          consistencyScore: 23
        },
        technicalDetails: {
          compression: 'H.264',
          bitrate: '2.8 Mbps',
          resolution: '1920x1080',
          framerate: '24 fps'
        },
        riskFactors: [
          { factor: 'Temporal Inconsistency', score: 89, description: 'Significant inconsistencies between consecutive frames' },
          { factor: 'Facial Artifacts', score: 91, description: 'Unnatural blending around facial boundaries' },
          { factor: 'Eye Movement Patterns', score: 76, description: 'Irregular eye movement and blinking patterns' },
          { factor: 'Lighting Inconsistency', score: 82, description: 'Inconsistent lighting direction on face vs background' }
        ]
      }
    },
    {
      id: 2,
      filename: 'authentic_interview.mp4',
      uploadDate: '2024-01-14T14:22:00Z',
      type: 'video',
      size: '28.7 MB',
      duration: '1:32',
      isDeepfake: false,
      confidence: 12,
      status: 'completed',
      thumbnail: '/api/placeholder/300/200',
      analysis: {
        techniques: [],
        model: null,
        processingTime: '1.89s',
        frameAnalysis: {
          totalFrames: 2208,
          manipulatedFrames: 0,
          consistencyScore: 96
        },
        technicalDetails: {
          compression: 'H.264',
          bitrate: '3.2 Mbps',
          resolution: '1920x1080',
          framerate: '24 fps'
        },
        riskFactors: [
          { factor: 'Temporal Consistency', score: 96, description: 'Natural temporal flow between frames' },
          { factor: 'Facial Authenticity', score: 94, description: 'Natural facial features and expressions' },
          { factor: 'Audio-Visual Sync', score: 98, description: 'Perfect synchronization between audio and visual' }
        ]
      }
    },
    {
      id: 3,
      filename: 'cloned_voice_audio.mp3',
      uploadDate: '2024-01-13T09:15:00Z',
      type: 'audio',
      size: '4.1 MB',
      duration: '2:18',
      isDeepfake: true,
      confidence: 87,
      status: 'completed',
      analysis: {
        techniques: ['Voice Cloning', 'Prosody Manipulation'],
        model: 'WaveGlow Neural Vocoder',
        processingTime: '0.92s',
        audioAnalysis: {
          sampleRate: '44.1 kHz',
          bitDepth: '16-bit',
          channels: 'Stereo',
          spectralAnomalies: 'Detected'
        },
        riskFactors: [
          { factor: 'Spectral Artifacts', score: 85, description: 'Artificial frequency patterns detected' },
          { factor: 'Prosody Inconsistency', score: 79, description: 'Unnatural speech rhythm variations' },
          { factor: 'Voice Timbre', score: 91, description: 'Artificial vocal characteristics' }
        ]
      }
    },
    {
      id: 4,
      filename: 'AI_generated_portrait.jpg',
      uploadDate: '2024-01-12T16:45:00Z',
      type: 'image',
      size: '2.8 MB',
      isDeepfake: true,
      confidence: 76,
      status: 'completed',
      thumbnail: '/api/placeholder/300/200',
      analysis: {
        techniques: ['StyleGAN Generation', 'Progressive GAN'],
        model: 'StyleGAN2',
        processingTime: '0.54s',
        imageAnalysis: {
          resolution: '1024x1024',
          format: 'JPEG',
          compression: 'Standard',
          metadata: 'Stripped'
        },
        riskFactors: [
          { factor: 'Pixel-level Artifacts', score: 72, description: 'Subtle pixel inconsistencies in facial features' },
          { factor: 'Background Synthesis', score: 81, description: 'Artificially generated background patterns' },
          { factor: 'Facial Geometry', score: 74, description: 'Minor asymmetries in facial structure' }
        ]
      }
    },
    {
      id: 5,
      filename: 'real_photograph.jpg',
      uploadDate: '2024-01-11T11:20:00Z',
      type: 'image',
      size: '5.2 MB',
      isDeepfake: false,
      confidence: 8,
      status: 'completed',
      thumbnail: '/api/placeholder/300/200',
      analysis: {
        techniques: [],
        model: null,
        processingTime: '0.41s',
        imageAnalysis: {
          resolution: '2048x1536',
          format: 'JPEG',
          compression: 'High Quality',
          metadata: 'Camera EXIF present'
        },
        riskFactors: [
          { factor: 'Natural Lighting', score: 95, description: 'Consistent natural lighting patterns' },
          { factor: 'Authentic Details', score: 92, description: 'Natural skin texture and facial details' },
          { factor: 'Camera Artifacts', score: 97, description: 'Typical camera sensor noise patterns' }
        ]
      }
    }
  ];

  const filteredResults = analysisResults.filter(result => {
    if (filterType === 'all') return true;
    if (filterType === 'deepfake') return result.isDeepfake;
    if (filterType === 'authentic') return !result.isDeepfake;
    if (filterType === 'image') return result.type === 'image';
    if (filterType === 'video') return result.type === 'video';
    if (filterType === 'audio') return result.type === 'audio';
    return true;
  });

  const sortedResults = [...filteredResults].sort((a, b) => {
    if (sortBy === 'date') return new Date(b.uploadDate) - new Date(a.uploadDate);
    if (sortBy === 'confidence') return b.confidence - a.confidence;
    if (sortBy === 'name') return a.filename.localeCompare(b.filename);
    return 0;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusIcon = (result) => {
    if (result.isDeepfake) return '⚠️';
    return '✅';
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video': return '🎥';
      case 'image': return '🖼️';
      case 'audio': return '🎵';
      default: return '📄';
    }
  };

  const getRiskColor = (score) => {
    if (score >= 80) return 'high-risk';
    if (score >= 50) return 'medium-risk';
    return 'low-risk';
  };

  return (
    <div className="analysis-results-page">
      <div className="results-container">
        {/* Header */}
        <motion.div 
          className="page-header"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Analysis Results</h1>
          <p>Review and manage your deepfake detection analysis history</p>
        </motion.div>

        {/* Filters and Controls */}
        <motion.div 
          className="controls-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="filter-controls">
            <div className="filter-group">
              <label>Filter by:</label>
              <select 
                value={filterType} 
                onChange={(e) => setFilterType(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Results</option>
                <option value="deepfake">Deepfakes Only</option>
                <option value="authentic">Authentic Only</option>
                <option value="image">Images</option>
                <option value="video">Videos</option>
                <option value="audio">Audio</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Sort by:</label>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="date">Date</option>
                <option value="confidence">Confidence</option>
                <option value="name">Name</option>
              </select>
            </div>
          </div>

          <div className="results-stats">
            <div className="stat-item">
              <span className="stat-value">{sortedResults.length}</span>
              <span className="stat-label">Total Results</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{sortedResults.filter(r => r.isDeepfake).length}</span>
              <span className="stat-label">Deepfakes</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{sortedResults.filter(r => !r.isDeepfake).length}</span>
              <span className="stat-label">Authentic</span>
            </div>
          </div>
        </motion.div>

        {/* Results Grid */}
        <motion.div 
          className="results-grid"
          layout
        >
          <AnimatePresence>
            {sortedResults.map((result, index) => (
              <motion.div
                key={result.id}
                className={`result-card ${result.isDeepfake ? 'deepfake' : 'authentic'}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                onClick={() => setSelectedResult(result)}
                whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)" }}
                layout
              >
                <div className="result-header">
                  <div className="result-status">
                    <span className="status-icon">{getStatusIcon(result)}</span>
                    <span className={`status-text ${result.isDeepfake ? 'fake' : 'real'}`}>
                      {result.isDeepfake ? 'AI Generated/Manipulated' : 'Authentic Content'}
                    </span>
                  </div>
                  <div className="result-type">
                    <span className="type-icon">{getTypeIcon(result.type)}</span>
                    <span className="type-text">{result.type.toUpperCase()}</span>
                  </div>
                </div>

                {result.thumbnail && (
                  <div className="result-thumbnail">
                    <img src={result.thumbnail} alt={result.filename} />
                    <div className="thumbnail-overlay">
                      <div className="confidence-badge">
                        <span className="confidence-value">{result.confidence}%</span>
                        <span className="confidence-label">
                          {result.isDeepfake ? 'Deepfake' : 'Authentic'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="result-info">
                  <h3 className="result-filename">{result.filename}</h3>
                  <div className="result-meta">
                    <span className="meta-item">
                      <span className="meta-icon">📅</span>
                      {formatDate(result.uploadDate)}
                    </span>
                    <span className="meta-item">
                      <span className="meta-icon">📏</span>
                      {result.size}
                    </span>
                    {result.duration && (
                      <span className="meta-item">
                        <span className="meta-icon">⏱️</span>
                        {result.duration}
                      </span>
                    )}
                  </div>
                </div>

                <div className="result-confidence">
                  <div className="confidence-bar">
                    <div 
                      className={`confidence-fill ${result.isDeepfake ? 'high' : 'low'}`}
                      style={{ width: `${result.confidence}%` }}
                    ></div>
                  </div>
                  <div className="confidence-text">
                    {result.confidence}% Confidence
                  </div>
                </div>

                {result.analysis.techniques.length > 0 && (
                  <div className="detected-techniques">
                    <div className="techniques-header">Detected Techniques:</div>
                    <div className="techniques-list">
                      {result.analysis.techniques.slice(0, 2).map((technique, i) => (
                        <span key={i} className="technique-tag">{technique}</span>
                      ))}
                      {result.analysis.techniques.length > 2 && (
                        <span className="technique-more">+{result.analysis.techniques.length - 2} more</span>
                      )}
                    </div>
                  </div>
                )}

                <div className="result-actions">
                  <button className="action-btn primary">
                    View Details
                  </button>
                  <button className="action-btn secondary">
                    Download Report
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {sortedResults.length === 0 && (
          <motion.div 
            className="empty-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="empty-icon">🔍</div>
            <h3>No results found</h3>
            <p>Try adjusting your filters or upload some files for analysis</p>
          </motion.div>
        )}
      </div>

      {/* Detailed View Modal */}
      <AnimatePresence>
        {selectedResult && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedResult(null)}
          >
            <motion.div 
              className="modal-content"
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div className="modal-title">
                  <span className="modal-icon">{getStatusIcon(selectedResult)}</span>
                  <div>
                    <h2>{selectedResult.filename}</h2>
                    <span className={`modal-status ${selectedResult.isDeepfake ? 'fake' : 'real'}`}>
                      {selectedResult.isDeepfake ? 'AI Generated/Manipulated' : 'Authentic Content'}
                    </span>
                  </div>
                </div>
                <button 
                  className="modal-close"
                  onClick={() => setSelectedResult(null)}
                >
                  ✕
                </button>
              </div>

              <div className="modal-body">
                <div className="analysis-overview">
                  <div className="overview-grid">
                    <div className="overview-item">
                      <div className="overview-label">Confidence Score</div>
                      <div className={`overview-value ${selectedResult.isDeepfake ? 'high-confidence' : 'low-confidence'}`}>
                        {selectedResult.confidence}%
                      </div>
                    </div>
                    <div className="overview-item">
                      <div className="overview-label">Processing Time</div>
                      <div className="overview-value">{selectedResult.analysis.processingTime}</div>
                    </div>
                    <div className="overview-item">
                      <div className="overview-label">File Size</div>
                      <div className="overview-value">{selectedResult.size}</div>
                    </div>
                    <div className="overview-item">
                      <div className="overview-label">Upload Date</div>
                      <div className="overview-value">{formatDate(selectedResult.uploadDate)}</div>
                    </div>
                  </div>
                </div>

                {selectedResult.analysis.techniques.length > 0 && (
                  <div className="analysis-section">
                    <h3>Detected Manipulation Techniques</h3>
                    <div className="techniques-grid">
                      {selectedResult.analysis.techniques.map((technique, index) => (
                        <div key={index} className="technique-item">
                          <span className="technique-name">{technique}</span>
                          <span className="technique-model">
                            {selectedResult.analysis.model}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="analysis-section">
                  <h3>Risk Factors Analysis</h3>
                  <div className="risk-factors">
                    {selectedResult.analysis.riskFactors.map((factor, index) => (
                      <div key={index} className="risk-factor">
                        <div className="factor-header">
                          <span className="factor-name">{factor.factor}</span>
                          <span className={`factor-score ${getRiskColor(factor.score)}`}>
                            {factor.score}%
                          </span>
                        </div>
                        <div className="factor-bar">
                          <div 
                            className={`factor-fill ${getRiskColor(factor.score)}`}
                            style={{ width: `${factor.score}%` }}
                          ></div>
                        </div>
                        <p className="factor-description">{factor.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="analysis-section">
                  <h3>Technical Details</h3>
                  <div className="technical-details">
                    {selectedResult.type === 'video' && selectedResult.analysis.technicalDetails && (
                      <>
                        <div className="detail-row">
                          <span className="detail-label">Resolution:</span>
                          <span className="detail-value">{selectedResult.analysis.technicalDetails.resolution}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Frame Rate:</span>
                          <span className="detail-value">{selectedResult.analysis.technicalDetails.framerate}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Bitrate:</span>
                          <span className="detail-value">{selectedResult.analysis.technicalDetails.bitrate}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Compression:</span>
                          <span className="detail-value">{selectedResult.analysis.technicalDetails.compression}</span>
                        </div>
                      </>
                    )}
                    {selectedResult.type === 'image' && selectedResult.analysis.imageAnalysis && (
                      <>
                        <div className="detail-row">
                          <span className="detail-label">Resolution:</span>
                          <span className="detail-value">{selectedResult.analysis.imageAnalysis.resolution}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Format:</span>
                          <span className="detail-value">{selectedResult.analysis.imageAnalysis.format}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Metadata:</span>
                          <span className="detail-value">{selectedResult.analysis.imageAnalysis.metadata}</span>
                        </div>
                      </>
                    )}
                    {selectedResult.type === 'audio' && selectedResult.analysis.audioAnalysis && (
                      <>
                        <div className="detail-row">
                          <span className="detail-label">Sample Rate:</span>
                          <span className="detail-value">{selectedResult.analysis.audioAnalysis.sampleRate}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Bit Depth:</span>
                          <span className="detail-value">{selectedResult.analysis.audioAnalysis.bitDepth}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Channels:</span>
                          <span className="detail-value">{selectedResult.analysis.audioAnalysis.channels}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="modal-actions">
                  <button className="modal-btn primary">Download Full Report</button>
                  <button className="modal-btn secondary">Export JSON</button>
                  <button className="modal-btn secondary">Share Result</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AnalysisResults;