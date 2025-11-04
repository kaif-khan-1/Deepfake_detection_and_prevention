import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import AdvancedSearch from './AdvancedSearch';
import './Navbar.css';

// SVG Icons for a more professional look
const NavIcons = {
  home: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  detector: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      <polyline points="7.5 4.21 12 6.81 16.5 4.21"/>
      <polyline points="7.5 19.79 7.5 14.6 3 12"/>
      <polyline points="21 12 16.5 14.6 16.5 19.79"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
      <line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>
  ),
  analyze: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>
      <path d="M22 12A10 10 0 0 0 12 2v10z"/>
    </svg>
  ),
  database: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
    </svg>
  ),
  research: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10 9 9 9 8 9"/>
    </svg>
  ),
  about: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="16" x2="12" y2="12"/>
      <line x1="12" y1="8" x2="12" y2="8"/>
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <circle cx="11" cy="11" r="8"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  ),
  voice: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
      <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
      <line x1="12" y1="19" x2="12" y2="23"/>
      <line x1="8" y1="23" x2="16" y2="23"/>
    </svg>
  ),
  stop: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <rect x="6" y="6" width="12" height="12" rx="1"/>
    </svg>
  ),
  upload: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="17 8 12 3 7 8"/>
      <line x1="12" y1="3" x2="12" y2="15"/>
    </svg>
  ),
  neural: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <circle cx="12" cy="12" r="2"/>
      <circle cx="5" cy="12" r="2"/>
      <circle cx="19" cy="12" r="2"/>
      <circle cx="12" cy="5" r="2"/>
      <circle cx="12" cy="19" r="2"/>
      <line x1="5" y1="12" x2="12" y2="12"/>
      <line x1="12" y1="12" x2="19" y2="12"/>
      <line x1="12" y1="5" x2="12" y2="12"/>
      <line x1="12" y1="12" x2="12" y2="19"/>
    </svg>
  )
};

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [voiceListening, setVoiceListening] = useState(false);
  const [hologramActive, setHologramActive] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const searchRef = useRef(null);
  const voiceRecognitionRef = useRef(null);

  // Get current active tab from location
  const getActiveTab = () => {
    const path = location.pathname;
    if (path === '/' || path === '/home') return 'home';
    if (path === '/detector') return 'detector';
    if (path === '/analyze') return 'analyze';
    if (path === '/database') return 'database';
    if (path === '/about') return 'about';
    return 'home';
  };

  const activeTab = getActiveTab();

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Voice recognition setup
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      voiceRecognitionRef.current = new SpeechRecognition();
      voiceRecognitionRef.current.continuous = false;
      voiceRecognitionRef.current.interimResults = false;
      
      voiceRecognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (searchRef.current) {
          searchRef.current.value = transcript;
        }
        setVoiceListening(false);
      };
      
      voiceRecognitionRef.current.onend = () => {
        setVoiceListening(false);
      };
    }
  }, []);

  const startVoiceSearch = () => {
    if (voiceRecognitionRef.current) {
      setVoiceListening(true);
      voiceRecognitionRef.current.start();
    }
  };

  const stopVoiceSearch = () => {
    if (voiceRecognitionRef.current) {
      setVoiceListening(false);
      voiceRecognitionRef.current.stop();
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: NavIcons.home },
    { id: 'detector', label: 'Detector', icon: NavIcons.detector },
    { id: 'analyze', label: 'Analyze', icon: NavIcons.analyze },
    { id: 'database', label: 'Database', icon: NavIcons.database },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24
      }
    }
  };

  return (
    <>
      <motion.nav 
        className={`cyber-nav ${scrolled ? 'scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <div className="nav-container">
          {/* Logo with neural network visualization */}
          <motion.div 
            className="logo-container"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="neural-logo">
              <div className="neural-visualization">
                <div className="neural-node main-node">
                  {NavIcons.neural}
                </div>
                <div className="neural-connections">
                  <div className="connection connection-1"></div>
                  <div className="connection connection-2"></div>
                  <div className="connection connection-3"></div>
                  <div className="connection connection-4"></div>
                </div>
                <div className="neural-node satellite-node node-1"></div>
                <div className="neural-node satellite-node node-2"></div>
                <div className="neural-node satellite-node node-3"></div>
              </div>
              <span className="logo-text">DEEPFAKE<span className="logo-accent">AI</span></span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.ul 
            className="nav-links"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {navItems.map((item) => (
              <motion.li 
                key={item.id}
                variants={itemVariants}
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              >
                <motion.button
                  className="nav-link"
                  onClick={() => navigate(`/${item.id === 'home' ? '' : item.id}`)}
                  whileHover={{ 
                    scale: 1.05,
                    textShadow: "0 0 8px rgba(0, 255, 255, 0.8)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="nav-icon">{item.icon}</span>
                  {item.label}
                  {activeTab === item.id && (
                    <motion.div 
                      className="active-indicator"
                      layoutId="activeIndicator"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              </motion.li>
            ))}
          </motion.ul>

          {/* Search Bar - Hidden on small screens, shown in mobile menu */}
          <motion.div 
            className={`search-container ${searchActive ? 'active' : ''}`}
            layout
          >
            <motion.input
              ref={searchRef}
              type="text"
              placeholder="Search deepfakes..."
              className="search-input"
              onFocus={() => setSearchActive(true)}
              onBlur={() => !searchRef.current?.value && setSearchActive(false)}
              initial={{ width: 40 }}
              animate={{ width: searchActive ? 250 : 40 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
            />
            <motion.button 
              className="search-btn"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <span className="search-icon">{NavIcons.search}</span>
            </motion.button>
            
            <AnimatePresence>
              {searchActive && (
                <motion.button
                  className={`voice-btn ${voiceListening ? 'listening' : ''}`}
                  onClick={voiceListening ? stopVoiceSearch : startVoiceSearch}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <span className="voice-icon">
                    {voiceListening ? NavIcons.stop : NavIcons.voice}
                  </span>
                  {voiceListening && (
                    <motion.div 
                      className="voice-pulse"
                      animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    />
                  )}
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>

          {/* User Actions - Simplified for better responsiveness */}
          <motion.div 
            className="user-actions"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.button
              className="action-btn upload-btn primary-action"
              onClick={() => navigate('/detector')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              variants={itemVariants}
              title="Upload Media for Detection"
            >
              <span className="upload-icon">{NavIcons.upload}</span>
              <span className="action-label">Upload</span>
            </motion.button>

            <motion.button
              className="action-btn neural-btn"
              onClick={() => setHologramActive(!hologramActive)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              variants={itemVariants}
              title="Neural Analysis"
            >
              <span className="neural-icon">{NavIcons.neural}</span>
              <span className="action-label desktop-only">Scan</span>
            </motion.button>

            <motion.div 
              className="user-profile"
              whileHover={{ scale: 1.05 }}
              variants={itemVariants}
              title="User Profile"
            >
              <div className="profile-avatar">
                <div className="avatar-glitch"></div>
                <span className="avatar-initials">DD</span>
                <div className="online-indicator"></div>
              </div>
            </motion.div>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <motion.div
              animate={isMenuOpen ? "open" : "closed"}
              className="menu-icon"
            >
              <motion.span
                variants={{
                  closed: { rotate: 0, y: 0 },
                  open: { rotate: 45, y: 7 }
                }}
              />
              <motion.span
                variants={{
                  closed: { opacity: 1 },
                  open: { opacity: 0 }
                }}
              />
              <motion.span
                variants={{
                  closed: { rotate: 0, y: 0 },
                  open: { rotate: -45, y: -7 }
                }}
              />
            </motion.div>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            >
              {/* Mobile Search */}
              <div className="mobile-search">
                <div className="mobile-search-container">
                  <input
                    type="text"
                    placeholder="Search deepfakes, models..."
                    className="mobile-search-input"
                  />
                  <button className="mobile-search-btn">
                    <span className="search-icon">{NavIcons.search}</span>
                  </button>
                </div>
              </div>

              {/* Mobile Navigation Links */}
              <motion.ul className="mobile-nav-links">
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.id}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <button
                      className={`mobile-nav-link ${activeTab === item.id ? 'active' : ''}`}
                      onClick={() => {
                        navigate(`/${item.id === 'home' ? '' : item.id}`);
                        setIsMenuOpen(false);
                      }}
                    >
                      <span className="nav-icon">{item.icon}</span>
                      {item.label}
                    </button>
                  </motion.li>
                ))}
              </motion.ul>

              {/* Mobile Actions */}
              <div className="mobile-actions">
                <button 
                  className="mobile-action-btn upload-primary"
                  onClick={() => {
                    navigate('/detector');
                    setIsMenuOpen(false);
                  }}
                >
                  <span className="upload-icon">{NavIcons.upload}</span>
                  Upload Media
                </button>
                <button 
                  className="mobile-action-btn neural-secondary"
                  onClick={() => {
                    setHologramActive(!hologramActive);
                    setIsMenuOpen(false);
                  }}
                >
                  <span className="neural-icon">{NavIcons.neural}</span>
                  Neural Scan
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Neural Scan Overlay */}
        <AnimatePresence>
          {hologramActive && (
            <motion.div
              className="neural-scan-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="scan-grid">
                {Array.from({ length: 100 }).map((_, i) => (
                  <div key={i} className="grid-cell"></div>
                ))}
              </div>
              <div className="scan-content">
                <div className="scan-header">
                  <h3>Neural Network Analysis</h3>
                  <p>Deepfake detection algorithms active</p>
                </div>
                <div className="scan-visualization">
                  <div className="neural-activity">
                    <div className="activity-wave"></div>
                    <div className="activity-wave"></div>
                    <div className="activity-wave"></div>
                  </div>
                  <div className="scan-progress">
                    <div className="progress-bar">
                      <motion.div 
                        className="progress-fill"
                        initial={{ width: 0 }}
                        animate={{ width: "78%" }}
                        transition={{ duration: 2, ease: "easeOut" }}
                      />
                    </div>
                    <span className="progress-text">78% Analysis Complete</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Scanner Line Effect */}
      <motion.div
        className="scanner-line"
        animate={{ y: ["0%", "100%"] }}
        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
      />
    </>
  );
};

export default Navbar;