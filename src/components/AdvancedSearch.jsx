import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './AdvancedSearch.css';

const AdvancedSearch = ({ onSearch, placeholder = "Search deepfakes, threats, or analysis results..." }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({
    confidence: [0, 100],
    type: 'all',
    timeRange: 'all',
    status: 'all'
  });
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  
  const searchRef = useRef(null);
  const voiceRecognition = useRef(null);

  // Mock data for suggestions and recent searches
  const mockSuggestions = [
    'face swap detection',
    'voice cloning analysis',
    'deepfake videos 2024',
    'synthetic image detection',
    'audio manipulation',
    'facial reenactment',
    'lip sync deepfakes',
    'AI-generated content',
    'neural network analysis',
    'biometric verification'
  ];

  const mockRecentSearches = [
    { query: 'face swap detection', timestamp: Date.now() - 3600000, results: 1247 },
    { query: 'voice cloning', timestamp: Date.now() - 7200000, results: 892 },
    { query: 'deepfake videos', timestamp: Date.now() - 86400000, results: 2156 },
    { query: 'synthetic images', timestamp: Date.now() - 172800000, results: 743 }
  ];

  useEffect(() => {
    setRecentSearches(mockRecentSearches);
    
    // Initialize voice recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      voiceRecognition.current = new SpeechRecognition();
      voiceRecognition.current.continuous = false;
      voiceRecognition.current.interimResults = false;
      
      voiceRecognition.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setQuery(transcript);
        setIsVoiceActive(false);
        handleSearch(transcript);
      };
      
      voiceRecognition.current.onend = () => {
        setIsVoiceActive(false);
      };
    }
  }, []);

  useEffect(() => {
    if (query.length > 1) {
      const filtered = mockSuggestions.filter(suggestion =>
        suggestion.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 6));
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  }, [query]);

  const handleSearch = (searchQuery = query) => {
    if (!searchQuery.trim()) return;
    
    const searchData = {
      query: searchQuery,
      filters,
      timestamp: Date.now()
    };
    
    onSearch && onSearch(searchData);
    
    // Add to history
    setSearchHistory(prev => [searchData, ...prev.slice(0, 9)]);
    setShowSuggestions(false);
    setIsExpanded(false);
  };

  const startVoiceSearch = () => {
    if (voiceRecognition.current) {
      setIsVoiceActive(true);
      voiceRecognition.current.start();
    }
  };

  const stopVoiceSearch = () => {
    if (voiceRecognition.current) {
      setIsVoiceActive(false);
      voiceRecognition.current.stop();
    }
  };

  const clearFilters = () => {
    setFilters({
      confidence: [0, 100],
      type: 'all',
      timeRange: 'all',
      status: 'all'
    });
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    handleSearch(suggestion);
  };

  const handleRecentSearchClick = (recentSearch) => {
    setQuery(recentSearch.query);
    handleSearch(recentSearch.query);
  };

  const formatTimeAgo = (timestamp) => {
    const diff = Date.now() - timestamp;
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  return (
    <div className="advanced-search">
      <motion.div 
        className={`search-container ${isExpanded ? 'expanded' : ''}`}
        layout
      >
        {/* Main Search Input */}
        <div className="search-input-container">
          <div className="search-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
          </div>
          
          <motion.input
            ref={searchRef}
            type="text"
            className="search-input"
            placeholder={placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            onFocus={() => setIsExpanded(true)}
            layout
          />

          {/* Voice Search Button */}
          <motion.button
            className={`voice-btn ${isVoiceActive ? 'active' : ''}`}
            onClick={isVoiceActive ? stopVoiceSearch : startVoiceSearch}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              {isVoiceActive ? (
                <rect x="6" y="6" width="12" height="12" rx="1"/>
              ) : (
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z M19 10v2a7 7 0 0 1-14 0v-2"/>
              )}
            </svg>
            {isVoiceActive && (
              <motion.div 
                className="voice-pulse"
                animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
              />
            )}
          </motion.button>

          {/* Advanced Filters Toggle */}
          <motion.button
            className="filters-toggle"
            onClick={() => setIsExpanded(!isExpanded)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"/>
            </svg>
          </motion.button>

          {/* Search Button */}
          <motion.button
            className="search-btn primary"
            onClick={() => handleSearch()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Search
          </motion.button>
        </div>

        {/* Suggestions Dropdown */}
        <AnimatePresence>
          {showSuggestions && (
            <motion.div
              className="suggestions-dropdown"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="suggestions-header">
                <span>Suggestions</span>
              </div>
              {suggestions.map((suggestion, index) => (
                <motion.div
                  key={suggestion}
                  className="suggestion-item"
                  onClick={() => handleSuggestionClick(suggestion)}
                  whileHover={{ backgroundColor: 'rgba(0, 243, 255, 0.1)' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <svg className="suggestion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="11" cy="11" r="8"/>
                    <path d="m21 21-4.35-4.35"/>
                  </svg>
                  <span>{suggestion}</span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Advanced Filters Panel */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              className="filters-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="filters-header">
                <h3>Advanced Filters</h3>
                <button className="clear-filters" onClick={clearFilters}>
                  Clear All
                </button>
              </div>

              <div className="filters-grid">
                {/* Confidence Range */}
                <div className="filter-group">
                  <label>Confidence Range</label>
                  <div className="range-slider">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={filters.confidence[1]}
                      onChange={(e) => setFilters(prev => ({
                        ...prev,
                        confidence: [prev.confidence[0], parseInt(e.target.value)]
                      }))}
                    />
                    <div className="range-values">
                      <span>{filters.confidence[0]}%</span>
                      <span>{filters.confidence[1]}%</span>
                    </div>
                  </div>
                </div>

                {/* Content Type */}
                <div className="filter-group">
                  <label>Content Type</label>
                  <select
                    value={filters.type}
                    onChange={(e) => setFilters(prev => ({...prev, type: e.target.value}))}
                  >
                    <option value="all">All Types</option>
                    <option value="image">Images</option>
                    <option value="video">Videos</option>
                    <option value="audio">Audio</option>
                  </select>
                </div>

                {/* Time Range */}
                <div className="filter-group">
                  <label>Time Range</label>
                  <select
                    value={filters.timeRange}
                    onChange={(e) => setFilters(prev => ({...prev, timeRange: e.target.value}))}
                  >
                    <option value="all">All Time</option>
                    <option value="today">Today</option>
                    <option value="week">This Week</option>
                    <option value="month">This Month</option>
                    <option value="year">This Year</option>
                  </select>
                </div>

                {/* Status */}
                <div className="filter-group">
                  <label>Analysis Status</label>
                  <select
                    value={filters.status}
                    onChange={(e) => setFilters(prev => ({...prev, status: e.target.value}))}
                  >
                    <option value="all">All Statuses</option>
                    <option value="deepfake">Deepfake Detected</option>
                    <option value="authentic">Authentic</option>
                    <option value="uncertain">Uncertain</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Recent Searches */}
        {isExpanded && recentSearches.length > 0 && (
          <motion.div
            className="recent-searches"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="recent-header">
              <span>Recent Searches</span>
            </div>
            <div className="recent-list">
              {recentSearches.slice(0, 4).map((search, index) => (
                <motion.div
                  key={index}
                  className="recent-item"
                  onClick={() => handleRecentSearchClick(search)}
                  whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="recent-content">
                    <span className="recent-query">{search.query}</span>
                    <span className="recent-meta">
                      {search.results} results • {formatTimeAgo(search.timestamp)}
                    </span>
                  </div>
                  <svg className="recent-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default AdvancedSearch;