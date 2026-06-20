import React, { useState } from 'react';
import { 
  ChevronDown, 
  Code, 
  Palette, 
  Megaphone, 
  Shield,
  Globe,
  ShoppingCart,
  Settings,
  Cloud,
  Brush,
  Target,
  Video,
  Wrench,
  ArrowRight,
  Calendar,
  Smartphone,
  Database,
  Brain
} from 'lucide-react';

const MegaMenu = ({ isOpen, onToggle }) => {
  const [activeCategory, setActiveCategory] = useState('development');

  const categories = {
    development: {
      title: 'Development',
      icon: <Code className="w-5 h-5" />,
      services: [
        {
          name: 'Software Development',
          description: 'Custom enterprise software solutions built with cutting-edge technologies',
          icon: <Code className="w-4 h-4" />
        },
        {
          name: 'Website Design & Development',
          description: 'Modern, responsive websites that convert visitors into customers',
          icon: <Globe className="w-4 h-4" />
        },
        {
          name: 'E-Commerce Development',
          description: 'Scalable online stores with seamless payment integration',
          icon: <ShoppingCart className="w-4 h-4" />
        },
        {
          name: 'Custom ERP/CRM Solutions',
          description: 'Integrated business systems to streamline operations',
          icon: <Settings className="w-4 h-4" />
        },
        {
          name: 'Cloud & API Integration',
          description: 'Connect systems and scale with cloud-native architecture',
          icon: <Cloud className="w-4 h-4" />
        }
      ]
    },
    design: {
      title: 'Design & Branding',
      icon: <Palette className="w-5 h-5" />,
      services: [
        {
          name: 'UI/UX for Digital Products',
          description: 'User-centered design that drives engagement and conversions',
          icon: <Brush className="w-4 h-4" />
        },
        {
          name: 'Logo & Brand Identity Design',
          description: 'Memorable brand identities that differentiate your business',
          icon: <Target className="w-4 h-4" />
        },
        {
          name: 'Brand Strategy & Positioning',
          description: 'Strategic brand development for market leadership',
          icon: <Target className="w-4 h-4" />
        },
        {
          name: 'Graphic Design',
          description: 'Visual assets that communicate your brand message effectively',
          icon: <Palette className="w-4 h-4" />
        }
      ]
    },
    marketing: {
      title: 'Marketing',
      icon: <Megaphone className="w-5 h-5" />,
      services: [
        {
          name: 'Social Media Marketing',
          description: 'Engage audiences and build brand presence across platforms',
          icon: <Megaphone className="w-4 h-4" />
        },
        {
          name: 'Video Production',
          description: 'Professional video content that tells your brand story',
          icon: <Video className="w-4 h-4" />
        }
      ]
    },
    support: {
      title: 'Support & Operations',
      icon: <Shield className="w-5 h-5" />,
      services: [
        {
          name: 'Maintenance & Support',
          description: '24/7 technical support and proactive system maintenance',
          icon: <Wrench className="w-4 h-4" />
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
            <Settings className="w-4 h-4" />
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
                <ArrowRight className={`w-4 h-4 ml-auto transition-all duration-300 ${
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
                      <ArrowRight className="w-5 h-5 text-blue-400" />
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
                    <Brain className="w-5 h-5 text-blue-400" />
                    Need a Custom Solution?
                  </h4>
                  <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                    Let's discuss your project requirements and create a tailored solution that drives results.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50">
                      <Calendar className="w-4 h-4" />
                      <span>Book Free Consultation</span>
                    </button>
                    <button className="text-blue-400 hover:text-blue-300 font-medium text-sm transition-colors flex items-center gap-1">
                      View Case Studies
                      <ArrowRight className="w-3 h-3" />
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
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;