import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import AdBanner from '@/components/AdBanner.jsx';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Quick Links': [
      { path: '/', label: 'Home' },
      { path: '/culture-history', label: 'Culture & History' },
      { path: '/tourism', label: 'Tourism' },
      { path: '/agriculture', label: 'Agriculture' },
      { path: '/opportunities', label: 'Local Opportunities' },
    ],
    'Resources': [
      { path: '#', label: 'About Bihar' },
      { path: '#', label: 'Government Portal' },
      { path: '#', label: 'Tourist Information' },
      { path: '#', label: 'Farmer Resources' },
    ],
    'Connect': [
      { path: '#', label: 'Contact Us' },
      { path: '#', label: 'Advertise' },
      { path: '#', label: 'Privacy Policy' },
      { path: '#', label: 'Terms of Service' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Ad Banner */}
      <div className="container mx-auto px-4 py-6">
        <AdBanner size="banner" />
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Branding Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-bihar-saffron via-bihar-green to-bihar-blue rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">B</span>
              </div>
              <div>
                <p className="text-lg font-bold">Bihar Culture & Value</p>
                <p className="text-sm text-gray-400">बिहार की गरिमा</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Celebrating the rich heritage, culture, and opportunities of Bihar. 
              Your gateway to Bihar's glorious past and promising future.
            </p>
            {/* Social Media Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-gray-700 hover:bg-bihar-saffron rounded-full flex items-center justify-center transition-colors duration-200"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p className="font-bold text-lg mb-4 text-bihar-saffron">{category}</p>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Bihar Culture & Value Platform. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Made with ❤️ for the people of Bihar
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;