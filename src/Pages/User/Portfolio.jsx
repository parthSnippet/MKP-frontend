import React from 'react';

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: "Real Estate Lead Generation & Automation",
      description: "Comprehensive lead generation system with automated follow-ups and CRM integration for real estate businesses in India."
    },
    {
      id: 2,
      title: "Boutique Lifestyle Brand E-commerce", 
      description: "Premium e-commerce platform with custom product configurator and subscription management for a luxury lifestyle brand in California, USA."
    }
  ];

  return (
    <section id="portfolio-section" className="py-20 bg-gradient-to-br from-[#0a0f1e] via-[#0f1629] to-[#0a0f1e]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Portfolio</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Successful projects that have transformed businesses
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-8 hover:bg-white/10 transition-all duration-300">
              <h3 className="text-2xl font-bold text-white mb-4">
                {project.title}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;