import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu, HardDrive, Shield } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onPageChange }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: Cpu },
    { id: 'products', label: 'Products', icon: HardDrive },
    { id: 'about', label: 'About', icon: Shield },
    { id: 'solutions', label: 'Solutions', icon: Cpu },
    { id: 'support', label: 'Support', icon: Shield },
    { id: 'contact', label: 'Contact', icon: HardDrive },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-zc-bg-900/95 backdrop-blur-sm shadow-zc-soft' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Cpu className="h-8 w-8 text-zc-electric" />
            <span className="text-xl font-heading font-bold text-zc-white">ZION TECH</span>
            <span className="text-xs text-zc-gold px-2 py-1 bg-zc-gold/10 rounded-full">Premium</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`text-sm font-medium transition-colors duration-200 hover:text-zc-electric ${
                  currentPage === item.id ? 'text-zc-electric' : 'text-zc-muted'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button className="bg-zc-electric text-zc-bg-900 px-4 py-2 rounded-lg font-medium hover:bg-zc-cyan-600 transition-colors duration-200">
              Get Quote
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-zc-white hover:text-zc-electric transition-colors"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-zc-deep-purple/95 backdrop-blur-sm rounded-lg mt-2 p-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onPageChange(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-2 px-3 rounded-lg transition-colors duration-200 ${
                  currentPage === item.id 
                    ? 'text-zc-electric bg-zc-electric/10' 
                    : 'text-zc-muted hover:text-zc-white hover:bg-zc-bg-900/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;