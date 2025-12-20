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

  const Joinurl = "https://www.mygoldbucks.com/pages/login";
  const signurl = "https://mygoldbucks.com/pages/join/R0I2NDQwMzQ=";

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
            {/* <Button variant="ghost" className="btn-ghost">
              Sign In
            </Button> */}
            {/* <Button className="btn-primary" onClick={() => window.open("https://www.mygoldbucks.com/pages/login", "_blank")} >
              {JoinLabel}
            </Button> */}
            <SigninButton className="header__cta" />
            <JoinButton className="btn-primary" />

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
              {/* <Button variant="ghost" className="btn-ghost w-full justify-center">
                Sign In
              </Button> */}
              {/* <Button className="btn-primary w-full"  onClick={() => window.open("https://www.mygoldbucks.com", "_blank")}>
                {JoinLabel}
              </Button> */}
              <SigninButton className="header__mobile-cta" />
              <JoinButton className="btn-primary w-full" />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

const JoinButton = ({  className }) => {

  
  // const url = "https://www.mygoldbucks.com/pages/login";
  const url = "https://mygoldbucks.com/pages/join/R0I2NDQwMzQ=";
  const label = "Join Community";

  const handleClick = () => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
              <Button className={`${className}`} onClick={handleClick}>
                {label}
              </Button>
  );
};

const SigninButton = ({  className }) => {
  
  const url = "https://www.mygoldbucks.com/pages/login";
  //const url = "https://mygoldbucks.com/pages/join/R0I2NDQwMzQ=";
  const label = "Sign In";

  const handleClick = () => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
              <Button className={`${className}`} onClick={handleClick}>
                {label}
              </Button>
  );
};

export default Header;
