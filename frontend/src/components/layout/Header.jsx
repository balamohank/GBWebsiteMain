import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navigation } from '../../data/mock';
import { Button } from '../ui/button';
import logo2 from '@/assets/images/GBLogo.png';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  /* =====================
     Scroll Effect
  ====================== */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* =====================
     Close menu on route change
  ====================== */
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  /* =====================
     Close menu on resize to desktop
  ====================== */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const headerClasses = `
    header
    ${scrolled ? 'header--scrolled' : ''}
    ${isOpen ? 'header--open' : ''}
  `.trim();

  return (
    <header className={headerClasses}>
      <nav className="header__nav">
        <div className="header__container">

          {/* Logo */}
          <Link to="/" className="header__logo" onClick={() => setIsOpen(false)}>
            <div className="header__logo-img">
              <img src={logo2} alt="Gold Bucks Logo" />
            </div>
            <span className="header__logo-text">
              Gold <span>Bucks</span>
            </span>
          </Link>

          {/* Desktop Navigation - hidden on mobile via CSS */}
          <div className="header__desktop-nav">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`header__nav-link ${
                  location.pathname === item.href
                    ? 'header__nav-link--active'
                    : ''
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA - hidden on mobile via CSS */}
          <div className="header__cta">
            <SigninButton />
            <JoinButton className="btn-primary" />
          </div>

          {/* Mobile Menu Button - always in DOM, hidden on desktop via CSS */}
          <button
            className="header__mobile-btn"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation - always in DOM, visibility controlled by CSS */}
        <div
          className={`header__mobile-nav ${
            isOpen ? 'header__mobile-nav--open' : ''
          }`}
        >
          <div className="header__mobile-menu">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={`header__nav-link ${
                  location.pathname === item.href
                    ? 'header__nav-link--active'
                    : ''
                }`}
              >
                {item.name}
              </Link>
            ))}

            <div className="header__mobile-cta">
              <SigninButton className="w-full" />
              <JoinButton className="btn-primary w-full" />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

/* =====================
   CTA Buttons
===================== */

const JoinButton = ({ className = '' }) => {
  const url = 'https://mygoldbucks.com/pages/join/R0I2NDQwMzQ=';
  return (
    <Button
      className={className}
      onClick={() => window.open(url, '_blank', 'noopener,noreferrer')}
    >
      Join Community
    </Button>
  );
};

const SigninButton = ({ className = '' }) => {
  const url = 'https://www.mygoldbucks.com/pages/login';
  return (
    <Button
      className={className}
      onClick={() => window.open(url, '_blank', 'noopener,noreferrer')}
    >
      Sign In
    </Button>
  );
};

export default Header;
