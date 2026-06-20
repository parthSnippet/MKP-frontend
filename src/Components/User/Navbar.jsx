import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import SimpleMegaMenu from './SimpleMegaMenu';
import Button from './Button';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path) => {
    const sectionMappings = {
      '/': 'hero-section',
      '/services': 'services-section',
      '/portfolio': 'portfolio-section',
      '/about': 'about-section', 
      '/contact': 'contact-section'
    };
    
    if (sectionMappings[path]) {
      const targetSection = document.querySelector(`#${sectionMappings[path]}`);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(path);
    }
    setIsMenuOpen(false);
  };

  const handleStartProject = () => {
    const contactSection = document.querySelector('#contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const navItems = [
    { name: 'Home', path: '/', section: 'hero-section' },
    { name: 'Services', path: '/services', section: 'services-section' },
    { name: 'Portfolio', path: '/portfolio', section: 'portfolio-section' },
    { name: 'About Us', path: '/about', section: 'about-section' },
    { name: 'Contact Us', path: '/contact', section: 'contact-section' }
  ];

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-[#0a0f1e]/95 backdrop-blur-xl shadow-lg' : 'bg-[#0a0f1e]/80 backdrop-blur-md'
    } border-b border-blue-500/10`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18 md:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('/')}
            className="flex items-center gap-1.5 sm:gap-2 group cursor-pointer"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-blue-600 flex items-center justify-center group-hover:bg-blue-700 transition-all duration-300 group-hover:scale-110">
              <span className="text-white font-bold text-base sm:text-lg md:text-xl">M</span>
            </div>
            <span className="text-white font-semibold text-base sm:text-lg md:text-xl">
              MKP <span className="text-blue-400">Digital</span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4 lg:gap-8">
            {navItems.map((item) => (
              item.name === 'Services' ? (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  <button
                    onClick={() => handleNavClick(item.path)}
                    className={`text-gray-300 hover:text-white transition-all duration-300 relative group cursor-pointer text-sm lg:text-base font-medium flex items-center gap-2 px-4 py-2 rounded-full hover:bg-white/10 ${
                      location.pathname === item.path ? 'text-white bg-white/5' : ''
                    }`}
                  >
                    {item.name}
                    <svg className="w-4 h-4 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    <span className="absolute -bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                  </button>

                  {/* Simple Mega Menu */}
                  <SimpleMegaMenu isOpen={isServicesOpen} />
                </div>
              ) : (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.path)}
                  className={`text-gray-300 hover:text-white transition-all duration-300 relative group cursor-pointer text-sm lg:text-base font-medium px-4 py-2 rounded-full hover:bg-white/10 ${
                    location.pathname === item.path ? 'text-white bg-white/5' : ''
                  }`}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                </button>
              )
            ))}
            <Button
              variant="primary"
              size="md"
              // color="red"
              onClick={handleStartProject}
              className="text-sm lg:text-base"
            >
              Get In Touch
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-all duration-300 cursor-pointer"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#0f1425] border-t border-blue-500/10 animate-slideDown">
          <div className="px-3 sm:px-4 py-4 space-y-2 max-h-[70vh] overflow-y-auto">
            {navItems.map((item, index) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.path)}
                className="block w-full text-left text-gray-300 hover:text-white py-2.5 hover:bg-white/5 rounded-lg px-3 transition-all duration-300 cursor-pointer text-sm sm:text-base font-medium"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {item.name}
              </button>
            ))}
            <Button
              variant="primary"
              size="md"
              color="red"
              onClick={handleStartProject}
              className="w-full text-sm sm:text-base mt-2"
            >
              Get In Touch
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
