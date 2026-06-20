import React, { useState } from 'react';

const SimpleMegaMenu = ({ isOpen }) => {
  const [activeCategory, setActiveCategory] = useState(null);

  const categories = {
    development: {
      title: 'Development',
      services: [
        'Software Development',
        'Website Design & Development', 
        'E-Commerce Development',
        'Custom ERP/CRM Solutions',
        'Cloud & API Integration'
      ]
    },
    design: {
      title: 'Design & Branding',
      services: [
        'UI/UX for Digital Products',
        'Logo & Brand Identity Design',
        'Brand Strategy & Positioning', 
        'Graphic Design'
      ]
    },
    marketing: {
      title: 'Marketing',
      services: [
        'Social Media Marketing',
        'Video Production'
      ]
    },
    support: {
      title: 'Support & Operations', 
      services: [
        'Maintenance & Support'
      ]
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 z-50"
      onMouseLeave={() => setActiveCategory(null)}
    >
      <div className="flex gap-4">
        {/* Main Categories Menu */}
        <div className="w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 animate-slideDown overflow-hidden">
          {Object.entries(categories).map(([key, category]) => (
            <div
              key={key}
              className="relative"
              onMouseEnter={() => setActiveCategory(key)}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 hover:bg-gray-50 transition-colors duration-200 cursor-pointer">
                <span className="font-medium text-gray-800 text-sm">
                  {category.title}
                </span>
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Subcategory Menu - Shows when activeCategory exists */}
        {activeCategory && (
          <div className="w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 animate-scaleIn">
            <div className="p-6">
              <div className="space-y-3">
                {categories[activeCategory].services.map((service, index) => (
                  <div
                    key={index}
                    className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors duration-200 text-sm font-medium cursor-pointer py-2 px-3 rounded-lg"
                  >
                    {service}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SimpleMegaMenu;