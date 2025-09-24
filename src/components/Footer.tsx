import React from 'react';
import { Cpu, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  const footerLinks = {
    products: [
      { name: 'DDR4 Memory', href: '#' },
      { name: 'DDR5 Memory', href: '#' },
      { name: 'NVMe SSDs', href: '#' },
      { name: 'SATA SSDs', href: '#' },
      { name: 'Enterprise Solutions', href: '#' }
    ],
    support: [
      { name: 'Technical Support', href: '#' },
      { name: 'Warranty Claims', href: '#' },
      { name: 'Driver Downloads', href: '#' },
      { name: 'Documentation', href: '#' },
      { name: 'FAQ', href: '#' }
    ],
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press Release', href: '#' },
      { name: 'Investor Relations', href: '#' },
      { name: 'Contact Us', href: '#' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'Data Protection', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' }
  ];

  const certifications = [
    'ISO 9001:2015',
    'ISO 14001:2015',
    'OHSAS 18001',
    'CE Certified',
    'RoHS Compliant'
  ];

  return (
    <footer className="bg-zc-deep-purple/80 border-t border-zc-steel/20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-5 gap-12 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <Cpu className="h-8 w-8 text-zc-electric" />
              <span className="text-xl font-heading font-bold text-zc-white">ZION TECH</span>
            </div>
            <p className="text-zc-muted mb-6 text-sm leading-relaxed">
              Leading memory technology manufacturer in India since 1998. 
              Trusted by defense, space, and enterprise sectors.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-zc-muted">
                <MapPin className="h-4 w-4 text-zc-electric flex-shrink-0" />
                <span>Gurgaon, Haryana, India</span>
              </div>
              <div className="flex items-center gap-3 text-zc-muted">
                <Phone className="h-4 w-4 text-zc-electric flex-shrink-0" />
                <span>+91-1800-ZION-TECH</span>
              </div>
              <div className="flex items-center gap-3 text-zc-muted">
                <Mail className="h-4 w-4 text-zc-electric flex-shrink-0" />
                <span>info@ziontech.in</span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-zc-white font-heading font-semibold mb-6">Products</h3>
            <ul className="space-y-3">
              {footerLinks.products.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-zc-muted hover:text-zc-electric transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-zc-white font-heading font-semibold mb-6">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-zc-muted hover:text-zc-electric transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-zc-white font-heading font-semibold mb-6">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-zc-muted hover:text-zc-electric transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-zc-white font-heading font-semibold mb-6">Certifications</h3>
            <div className="space-y-3">
              {certifications.map((cert, index) => (
                <div key={index} className="text-zc-muted text-sm">
                  {cert}
                </div>
              ))}
            </div>
            
            {/* Make in India Badge */}
            <div className="mt-6 inline-flex items-center gap-2 px-3 py-2 bg-zc-gold/10 text-zc-gold rounded-lg border border-zc-gold/20">
              <span className="text-lg">🇮🇳</span>
              <span className="text-xs font-medium">Made in India</span>
            </div>
          </div>
        </div>

        {/* Social Links & Legal */}
        <div className="border-t border-zc-steel/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-zc-muted text-sm">Follow us:</span>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="text-zc-muted hover:text-zc-electric transition-colors duration-200"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center gap-6 text-sm">
              {footerLinks.legal.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-zc-muted hover:text-zc-electric transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-8 border-t border-zc-steel/20 text-center">
            <p className="text-zc-muted text-sm">
              © {new Date().getFullYear()} ZION TECH. All rights reserved. 
              <span className="mx-2">•</span>
              Memories Forever Since 1998
              <span className="mx-2">•</span>
              Premium Memory Solutions Made in India
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;