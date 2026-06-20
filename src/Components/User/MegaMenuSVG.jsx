import React, { useState } from 'react';

// Simple SVG Icons Component
const Icons = {
  ChevronDown: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
    </svg>
  ),
  Code: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  Palette: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM7 3V2a1 1 0 011-1h1a1 1 0 011 1v1M15 21h2a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
    </svg>
  ),
  Megaphone: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
    </svg>
  ),
  Shield: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  Globe: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
  ),
  ShoppingCart: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
    </svg>
  ),
  Settings: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Cloud: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    </svg>
  ),
  ArrowRight: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  ),
  Calendar: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Brush: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM7 3V2a1 1 0 011-1h1a1 1 0 011 1v1M15 21h2a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
    </svg>
  ),
  Target: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  ),
  Video: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  ),
  Wrench: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    </svg>
  ),
  Brain: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  )
};

const MegaMenuSVG = ({ isOpen, onToggle }) => {
  const [activeCategory, setActiveCategory] = useState('development');

  const categories = {
    development: {
      title: 'Development',
      icon: <Icons.Code className="w-5 h-5" />,
      services: [
        {
          name: 'Software Development',
          description: 'Custom enterprise software solutions built with cutting-edge technologies',
          icon: <Icons.Code className="w-4 h-4" />
        },
        {
          name: 'Website Design & Development',
          description: 'Modern, responsive websites that convert visitors into customers',
          icon: <Icons.Globe className="w-4 h-4" />
        },
        {
          name: 'E-Commerce Development',
          description: 'Scalable online stores with seamless payment integration',
          icon: <Icons.ShoppingCart className="w-4 h-4" />
        },
        {
          name: 'Custom ERP/CRM Solutions',
          description: 'Integrated business systems to streamline operations',
          icon: <Icons.Settings className="w-4 h-4" />
        },
        {
          name: 'Cloud & API Integration',
          description: 'Connect systems and scale with cloud-native architecture',
          icon: <Icons.Cloud className="w-4 h-4" />
        }
      ]
    },
    design: {
      title: 'Design & Branding',
      icon: <Icons.Palette className="w-5 h-5" />,
      services: [
        {
          name: 'UI/UX for Digital Products',
          description: 'User-centered design that drives engagement and conversions',
          icon: <Icons.Brush className="w-4 h-4" />
        },
        {
          name: 'Logo & Brand Identity Design',
          description: 'Memorable brand identities that differentiate your business',
          icon: <Icons.Target className="w-4 h-4" />
        },
        {
          name: 'Brand Strategy & Positioning',
          description: 'Strategic brand development for market leadership',
          icon: <Icons.Target className="w-4 h-4" />
        },
        {
          name: 'Graphic Design',
          description: 'Visual assets that communicate your brand message effectively',
          icon: <Icons.Palette className="w-4 h-4" />
        }
      ]
    },
    marketing: {
      title: 'Marketing',
      icon: <Icons.Megaphone className="w-5 h-5" />,
      services: [
        {
          name: 'Social Media Marketing',
          description: 'Engage audiences and build brand presence across platforms',
          icon: <Icons.Megaphone className="w-4 h-4" />
        },
        {
          name: 'Video Production',
          description: 'Professional video content that tells your brand story',
          icon: <Icons.Video className="w-4 h-4" />
        }
      ]
    },
    support: {
      title: 'Support & Operations',
      icon: <Icons.Shield className="w-5 h-5" />,
      services: [
        {
          name: 'Maintenance & Support',
          description: '24/7 technical support and proactive system maintenance',
          icon: <Icons.Wrench className="w-4 h-4" />
        }
      ]
    }
  };

  if (!isOpen) return null;

  return (
    <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-[950px] max-w-[95vw] bg-[#0a0f1e]/98 backdrop-blur-2xl border border-blue-500/20 rounded-2xl shadow-2xl shadow-black/50 overflow-hidden z-50 animate-slideDown">
      <div className="flex min-h-[500px]">
        {/* Categories Panel */}
        <div className="w-80 bg-gradient-to-b from-blue-900/10 to-purple-900/10 border-r border-blue-500/20 p-6">
          <h3 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-6 flex items-center gap-2">
            <Icons.Settings className="w-4 h-4" />
            Service Categories
          </h3>
          <div className="space-y-2">
            {Object.entries(categories).map(([key, category]) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                onMouseEnter={() => setActiveCategory(key)}
                className={`w-full flex items-center space-x-4 px-4 py-4 rounded-xl transition-all duration-300 group ${
                  activeCategory === key
                    ? 'bg-gradient-to-r from-blue-600/30 to-cyan-500/20 border-l-4 border-blue-400 text-white shadow-lg'
                    : 'hover:bg-white/5 text-gray-300 hover:text-white border-l-4 border-transparent hover:border-blue-400/50'
                }`}
              >
                <div className={`transition-colors duration-300 ${
                  activeCategory === key ? 'text-blue-400' : 'text-gray-400 group-hover:text-blue-400'
                }`}>
                  {category.icon}
                </div>
                <div className="text-left">
                  <div className="font-semibold text-sm">{category.title}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {category.services.length} services
                  </div>
                </div>
                <Icons.ArrowRight className={`w-4 h-4 ml-auto transition-all duration-300 ${
                  activeCategory === key 
                    ? 'text-blue-400 opacity-100 transform translate-x-1' 
                    : 'text-gray-600 opacity-0 group-hover:opacity-100'
                }`} />
              </button>
            ))}
          </div>
        </div>

        {/* Services Panel */}
        <div className="flex-1 p-6">
          <div key={activeCategory} className="animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                {categories[activeCategory].title}
              </h3>
              <div className="flex items-center gap-2 px-3 py-1 bg-blue-600/20 rounded-full">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-green-400 font-medium">Available Now</span>
              </div>
            </div>
            
            <div className="grid gap-4 mb-8">
              {categories[activeCategory].services.map((service, index) => (
                <div
                  key={service.name}
                  className="group p-5 rounded-xl bg-white/5 hover:bg-gradient-to-r hover:from-blue-600/10 hover:to-cyan-500/10 transition-all duration-300 cursor-pointer border border-transparent hover:border-blue-500/30 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/10"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-600/20 p-2 rounded-lg group-hover:bg-blue-500/30 transition-colors duration-300">
                      <div className="text-blue-400 group-hover:text-blue-300 transition-colors">
                        {service.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-white group-hover:text-blue-100 transition-colors text-lg mb-2">
                        {service.name}
                      </h4>
                      <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                      <Icons.ArrowRight className="w-5 h-5 text-blue-400" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-br from-blue-600/20 via-purple-600/15 to-cyan-500/20 rounded-2xl p-6 border border-blue-500/20 backdrop-blur-sm">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    <Icons.Brain className="w-5 h-5 text-blue-400" />
                    Need a Custom Solution?
                  </h4>
                  <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                    Let's discuss your project requirements and create a tailored solution that drives results.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50">
                      <Icons.Calendar className="w-4 h-4" />
                      <span>Book Free Consultation</span>
                    </button>
                    <button className="text-blue-400 hover:text-blue-300 font-medium text-sm transition-colors flex items-center gap-1">
                      View Case Studies
                      <Icons.ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <div className="hidden sm:block ml-6">
                  <div className="bg-blue-600/20 rounded-lg p-4">
                    <div className="text-2xl font-bold text-blue-400">15+</div>
                    <div className="text-xs text-gray-400">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Stats Bar */}
      <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-t border-blue-500/20 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <span className="text-sm text-gray-300">
                <span className="font-bold text-white">500+</span> Projects Delivered
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
              <span className="text-sm text-gray-300">
                <span className="font-bold text-white">100+</span> Happy Clients
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
              <span className="text-sm text-gray-300">
                <span className="font-bold text-white">24/7</span> Support
              </span>
            </div>
          </div>
          <button className="text-blue-400 hover:text-blue-300 font-medium text-sm transition-colors flex items-center gap-1">
            View All Services
            <Icons.ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MegaMenuSVG;