import React from 'react';
import { Link } from 'react-router-dom';
import { companyInfo } from '../../data/mock';
import SocialCard from '../ui/SocialCard';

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
      { name: 'Newsroom', href: '/about' },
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
    <footer className="bg-black border-t border-amber-900/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-lg overflow-hidden">
                <img 
                  src={companyInfo.logo} 
                  alt="Gold Bucks Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xl font-semibold text-white">
                Gold <span className="text-amber-400">Bucks</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              {companyInfo.tagline}
            </p>
            <p className="text-gray-600 text-xs mb-8">
              {companyInfo.website}
            </p>
            
            {/* Social Card */}
            <div className="hidden md:block">
              <SocialCard />
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-amber-400 font-semibold text-sm uppercase tracking-wider mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-amber-400 text-sm transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile Social Card */}
        <div className="md:hidden flex justify-center mt-12">
          <SocialCard />
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-amber-900/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Gold Bucks. All Rights Reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Trust in God's Currency
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
