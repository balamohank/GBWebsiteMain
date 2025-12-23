import React from 'react';
import { Link } from 'react-router-dom';
import { companyInfo } from '../../data/mock';
import SocialCard from '../ui/SocialCard';
import logo2 from '@/assets/images/GBLogo.png'; 

const Footer = () => {
  const footerLinks = {
    Products: [
      { name: 'Gold Token', href: '/products' },
      { name: 'Gold Dollar', href: '/products' },
      { name: 'Gold Vault', href: '/products' },
      { name: 'Mint & Redeem', href: '/products' },
    ],
    Company: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '/about' },
      // { name: 'Newsroom', href: '/about' },
      { name: 'Contact', href: '/contact' },
    ],
    Resources: [
      { name: 'Transparency', href: '/transparency' },
      { name: 'Documentation', href: '/transparency' },
      { name: 'FAQs', href: '/transparency' },
      { name: 'Support', href: '/contact' },
    ],
    Legal: [
      { name: 'Privacy Policy', href: '/transparency' },
      { name: 'Terms of Service', href: '/transparency' },
      { name: 'Cookie Policy', href: '/transparency' },
    ],
  };

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__grid">
          {/* Brand Column */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <div className="footer__logo-img">
                <img src={logo2} alt="Gold Bucks Logo" />
              </div>
              <span className="footer__logo-text">
                Gold <span>Bucks</span>
              </span>
            </Link>
            <p className="footer__tagline">{companyInfo.tagline}</p>
            {/* <p className="footer__website">{companyInfo.website}</p> */}
            
            {/* Social Card - Desktop */}
            <div className="footer__social">
              <SocialCard />
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="footer__column-title">{category}</h3>
              <ul className="footer__links">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.href} className="footer__link">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile Social Card */}
        <div className="footer__social--mobile">
          <SocialCard />
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {new Date().getFullYear()} Gold Bucks. All Rights Reserved.
          </p>
          <p className="footer__motto">Trust in God's Currency</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
