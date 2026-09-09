import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import './Header.css';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [companyLogoUrl, setCompanyLogoUrl] = useState('/VortexCubes_logo.png');
  
  const dropdownRef = useRef<HTMLLIElement>(null);
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';

  useEffect(() => {
    const loadLogo = () => {
      const saved = localStorage.getItem('vortexGlobalSettings');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.companyLogoUrl) {
            setCompanyLogoUrl(parsed.companyLogoUrl);
          }
        } catch (e) {
          console.error('Failed to load logo in header', e);
        }
      }
    };

    loadLogo();
    window.addEventListener('vortexSettingsUpdated', loadLogo);
    return () => {
      window.removeEventListener('vortexSettingsUpdated', loadLogo);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const toggleMenu = () => {
    setIsMenuOpen((current) => !current);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        // Dropdown handled if needed
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const originalStyle = document.body.style.overflow;
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = originalStyle || '';
    }
    return () => {
      document.body.style.overflow = originalStyle || '';
    };
  }, [isMenuOpen]);

  const navItemVariants: Variants = {
    hidden: { opacity: 0, y: -10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.4 }
    })
  };

  const backdropVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.3, ease: "easeOut" }
    },
    exit: { 
      opacity: 0,
      transition: { duration: 0.2, ease: "easeIn" }
    }
  };

  const drawerVariants: Variants = {
    hidden: { x: '100%' },
    visible: { 
      x: 0,
      transition: { type: "spring", damping: 25, stiffness: 200 }
    },
    exit: { 
      x: '100%',
      transition: { type: "spring", damping: 25, stiffness: 200 }
    }
  };

  const mobileNavItemVariants: Variants = {
    hidden: { opacity: 0, x: 20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.06, duration: 0.3, ease: "easeOut" }
    })
  };

  const mainLinks = [
    { href: '/', label: 'HOME' },
    { href: '/services', label: 'SERVICES' },
    { href: '/portfolio', label: 'PORTFOLIO' },
    { href: '/bench-resources', label: 'BENCH RESOURCES' },
    { href: '/about', label: 'ABOUT US' }
  ];

  const extraLinks = [
    { href: '/career', label: 'CAREERS' },
    { href: '/privacy-policy', label: 'PRIVACY POLICY' },
    { href: '/terms-and-condition', label: 'TERMS & CONDITIONS' }
  ];

  return (
    <header className="header z-30 fixed top-0 w-full backdrop-blur-sm bg-black/60">
      <nav className="navbar">
        <div className="flex items-center justify-between">
          {/* Logo with Hover Animation */}
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.a 
              className="navbar-brand flex items-center" 
              href="/"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <img src={companyLogoUrl} alt="Vortex Cubes" className="header-logo" />
            </motion.a>
          </motion.div>
          
          {/* Navigation in center */}
          <motion.div 
            className="desktop-nav-wrapper hidden lg:flex items-center flex-1 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ul className="navbar-nav">
              {mainLinks.map((item, i) => (
                <motion.li 
                  key={item.href}
                  custom={i}
                  variants={navItemVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <motion.a 
                    href={item.href} 
                    className={`nav-link${isActive(item.href) ? ' active' : ''}`}
                    whileHover={{ color: '#fb923c' }}
                    transition={{ duration: 0.2 }}
                  >
                    {item.label}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Action buttons and Menu toggle on right */}
          <div className="flex items-center gap-4 lg:gap-6 z-50">
            <motion.div 
              className="desktop-contact-wrapper hidden lg:flex items-center"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <motion.a 
                href="/contact" 
                className="contact-btn"
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(251, 146, 60, 0.45)' }}
                whileTap={{ scale: 0.95 }}
              >
                CONTACT US
              </motion.a>
            </motion.div>
            
            {/* Menu toggle */}
            <motion.button 
              className="hamburger-toggle flex flex-col gap-1 w-6 h-6 justify-center items-center"
              onClick={toggleMenu}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.span 
                className="block w-full h-0.5 bg-white transition-all"
                animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              ></motion.span>
              <motion.span 
                className="block w-full h-0.5 bg-white transition-all"
                animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              ></motion.span>
              <motion.span 
                className="block w-full h-0.5 bg-white transition-all"
                animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              ></motion.span>
            </motion.button>
          </div>
        </div>
        
        {/* Right-Side Drawer with Backdrop */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              {/* Backdrop Overlay */}
              <motion.div
                className="mobile-backdrop"
                variants={backdropVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={toggleMenu}
              />
              
              {/* Right Drawer */}
              <motion.div
                className="mobile-drawer"
                variants={drawerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <div className="mobile-drawer-header" />
                
                <ul className="mobile-nav-list flex flex-col w-full">
                  {mainLinks.map((item, i) => (
                    <motion.li 
                      key={item.href}
                      custom={i}
                      variants={mobileNavItemVariants}
                      initial="hidden"
                      animate="visible"
                      className="lg:hidden w-full"
                    >
                      <motion.a 
                        href={item.href} 
                        className={`mobile-nav-link${isActive(item.href) ? ' active' : ''}`}
                        whileHover={{ x: 8, color: '#fb923c' }}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.label}
                      </motion.a>
                    </motion.li>
                  ))}
                  
                  {/* Extra Links */}
                  {extraLinks.map((link, i) => (
                    <motion.li 
                      key={`desktop-${link.href}`}
                      custom={i}
                      variants={mobileNavItemVariants}
                      initial="hidden"
                      animate="visible"
                      className="w-full"
                    >
                      <motion.a 
                        href={link.href} 
                        className={`mobile-nav-link${isActive(link.href) ? ' active' : ''}`}
                        whileHover={{ x: 8, color: '#fb923c' }}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {link.label}
                      </motion.a>
                    </motion.li>
                  ))}
                  
                  <motion.li
                    custom={mainLinks.length + 1}
                    variants={mobileNavItemVariants}
                    initial="hidden"
                    animate="visible"
                    className="lg:hidden w-full mt-2"
                  >
                    <motion.a 
                      href="/contact" 
                      className="mobile-contact-btn"
                      whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(251, 146, 60, 0.35)' }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      CONTACT US
                    </motion.a>
                  </motion.li>
                </ul>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;