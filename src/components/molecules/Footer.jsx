import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Heart } from 'lucide-react';
import AdBanner from '@/components/atoms/AdBanner.jsx';
import { NAV_LINKS } from '@/utils/constants';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Quick Links': NAV_LINKS,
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
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Ad Banner */}
        <div className="mb-12">
          <AdBanner size="banner" className="bg-slate-800 border-slate-700" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">B</span>
              </div>
              <div>
                <p className="text-xl font-bold">Bihar Culture</p>
                <p className="text-xs text-slate-400 tracking-widest uppercase">Bihar Ki Garima</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Celebrating the rich heritage, culture, and opportunities of Bihar. 
              Your gateway to Bihar's glorious past and promising future.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-slate-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-bold text-lg mb-6 text-blue-400">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-slate-400 hover:text-white hover:translate-x-1 transition-all duration-200 text-sm inline-block"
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
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {currentYear} Bihar Culture & Value Platform. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm flex items-center gap-1">
            Made with <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" /> for the people of Bihar
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;