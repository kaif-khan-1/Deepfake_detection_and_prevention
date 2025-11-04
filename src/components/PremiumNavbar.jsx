import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { 
  Shield, 
  Menu, 
  X, 
  ChevronDown, 
  Search, 
  Settings, 
  User,
  Bell,
  Globe,
  Zap
} from 'lucide-react';
import './PremiumNavbar.css';

const PremiumNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  const navItems = [
    { 
      name: 'Platform', 
      path: '/',
      dropdown: [
        { name: 'Detection Engine', path: '/detector', icon: Search },
        { name: 'Real-time Analysis', path: '/detection', icon: Zap },
        { name: 'Batch Processing', path: '/analyze', icon: Settings }
      ]
    },
    { 
      name: 'Solutions',
      dropdown: [
        { name: 'Enterprise Security', path: '/enterprise', icon: Shield },
        { name: 'Media Verification', path: '/media', icon: Globe },
        { name: 'Watermarking', path: '/watermark', icon: User }
      ]
    },
    { name: 'Resources', path: '/about' },
    { name: 'Database', path: '/database' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDropdownToggle = (itemName) => {
    setActiveDropdown(activeDropdown === itemName ? null : itemName);
  };

  return (
    <>
      <motion.nav
        className={`premium-navbar ${isScrolled ? 'scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="navbar-container">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <motion.div
              className="logo-container"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", damping: 20 }}
            >
              <Shield className="logo-icon" />
              <span className="logo-text">DeepDefend</span>
              <span className="logo-badge">PRO</span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="desktop-nav">
            {navItems.map((item) => (
              <div 
                key={item.name}
                className="nav-item-container"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.dropdown ? (
                  <button 
                    className={`nav-item dropdown-trigger ${activeDropdown === item.name ? 'active' : ''}`}
                  >
                    <span>{item.name}</span>
                    <ChevronDown className="dropdown-icon" />
                  </button>
                ) : (
                  <Link 
                    to={item.path} 
                    className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                  >
                    {item.name}
                  </Link>
                )}

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {item.dropdown && activeDropdown === item.name && (
                    <motion.div
                      className="dropdown-menu"
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.name}
                          to={dropdownItem.path}
                          className="dropdown-item"
                        >
                          <dropdownItem.icon className="dropdown-item-icon" />
                          <div>
                            <div className="dropdown-item-name">{dropdownItem.name}</div>
                          </div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="navbar-actions">
            <motion.button
              className="action-btn notification-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Bell className="action-icon" />
              <span className="notification-dot"></span>
            </motion.button>

            <motion.button
              className="action-btn search-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Search className="action-icon" />
            </motion.button>

            <motion.button
              className="cta-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Get Started</span>
              <div className="btn-glow"></div>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <motion.button
              className="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileTap={{ scale: 0.95 }}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mobile-menu-content">
                {navItems.map((item) => (
                  <div key={item.name} className="mobile-nav-item">
                    {item.dropdown ? (
                      <div>
                        <button
                          className={`mobile-dropdown-trigger ${activeDropdown === item.name ? 'active' : ''}`}
                          onClick={() => handleDropdownToggle(item.name)}
                        >
                          <span>{item.name}</span>
                          <ChevronDown className="dropdown-icon" />
                        </button>
                        <AnimatePresence>
                          {activeDropdown === item.name && (
                            <motion.div
                              className="mobile-dropdown"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              {item.dropdown.map((dropdownItem) => (
                                <Link
                                  key={dropdownItem.name}
                                  to={dropdownItem.path}
                                  className="mobile-dropdown-item"
                                  onClick={() => setIsMobileMenuOpen(false)}
                                >
                                  <dropdownItem.icon className="dropdown-item-icon" />
                                  <span>{dropdownItem.name}</span>
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        to={item.path}
                        className={`mobile-nav-link ${location.pathname === item.path ? 'active' : ''}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
                
                <div className="mobile-menu-actions">
                  <motion.button
                    className="mobile-cta-btn"
                    whileTap={{ scale: 0.95 }}
                  >
                    Get Started Free
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile menu backdrop */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default PremiumNavbar;