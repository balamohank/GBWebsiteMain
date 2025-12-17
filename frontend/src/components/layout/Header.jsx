import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navigation, companyInfo } from '../../data/mock';
import { Button } from '../ui/button';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerClasses = `header ${scrolled ? 'header--scrolled' : ''} ${isOpen ? 'header--open' : ''}`;

  return (
    <header className={headerClasses}>
      <nav className="header__nav">
        <div className="header__container">
          {/* Logo */}
          <Link to="/" className="header__logo">
            <div className="header__logo-img">
              <img src={companyInfo.logo} alt="Gold Bucks Logo" />
            </div>
            <span className="header__logo-text">
              Gold <span>Bucks</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="header__desktop-nav">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`header__nav-link ${location.pathname === item.href ? 'header__nav-link--active' : ''}`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="header__cta">
            <Button variant="ghost" className="btn-ghost">
              Sign In
            </Button>
            <Button className="btn-primary">
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="header__mobile-btn"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`header__mobile-nav ${isOpen ? 'header__mobile-nav--open' : ''}`}>
          <div className="header__mobile-menu">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={`header__nav-link ${location.pathname === item.href ? 'header__nav-link--active' : ''}`}
              >
                {item.name}
              </Link>
            ))}
            <div className="header__mobile-cta">
              <Button variant="ghost" className="btn-ghost w-full justify-center">
                Sign In
              </Button>
              <Button className="btn-primary w-full">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
