import React, { useState, useEffect } from 'react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const teamMembers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: '/api/placeholder/300/300',
      bio: 'Visionary leader with 15+ years in digital transformation and business strategy.',
      skills: ['Strategic Planning', 'Business Development', 'Leadership'],
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'CTO & Co-Founder',
      image: '/api/placeholder/300/300',
      bio: 'Tech innovator specializing in AI, cloud architecture, and scalable solutions.',
      skills: ['AI/ML', 'Cloud Architecture', 'Full-Stack Development'],
      social: {
        linkedin: '#',
        github: '#'
      }
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Creative Director',
      image: '/api/placeholder/300/300',
      bio: 'Award-winning designer creating compelling visual experiences for global brands.',
      skills: ['UI/UX Design', 'Brand Strategy', 'Creative Direction'],
      social: {
        linkedin: '#',
        dribbble: '#'
      }
    },
    {
      id: 4,
      name: 'David Park',
      role: 'Lead Developer',
      image: '/api/placeholder/300/300',
      bio: 'Senior full-stack developer passionate about clean code and modern technologies.',
      skills: ['React/Next.js', 'Node.js', 'DevOps'],
      social: {
        linkedin: '#',
        github: '#'
      }
    }
  ];

  const values = [
    {
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: 'Innovation',
      description: 'Constantly pushing boundaries with cutting-edge technology and creative solutions.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Excellence',
      description: 'Delivering premium quality solutions that exceed expectations every time.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: 'Collaboration',
      description: 'Working closely with clients as partners to achieve shared success.',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: 'Impact',
      description: 'Creating meaningful digital experiences that drive real business growth.',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const milestones = [
    {
      year: '2019',
      title: 'Founded MKP Digital',
      description: 'Started with a vision to transform businesses through innovative digital solutions.'
    },
    {
      year: '2020',
      title: 'First 50 Clients',
      description: 'Reached our first major milestone of serving 50+ satisfied clients across various industries.'
    },
    {
      year: '2021',
      title: 'Global Expansion',
      description: 'Expanded our services internationally, serving clients in 15+ countries worldwide.'
    },
    {
      year: '2022',
      title: 'AI Integration',
      description: 'Pioneered AI-powered solutions and automated workflows for enhanced client experiences.'
    },
    {
      year: '2023',
      title: '200+ Projects',
      description: 'Successfully delivered 200+ projects with 98% client satisfaction rate.'
    },
    {
      year: '2024',
      title: 'Industry Recognition',
      description: 'Recognized as a leading digital agency with multiple industry awards and certifications.'
    }
  ];

  return (
    <section id="about-section" className="min-h-screen bg-gradient-to-br from-[#0a0f1e] via-[#0f1629] to-[#0a0f1e] pt-12 sm:pt-16 md:pt-20 pb-12 sm:pb-16 md:pb-20 px-3 sm:px-4 md:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 left-16 w-80 h-80 bg-blue-500/8 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-32 right-16 w-96 h-96 bg-purple-500/8 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-2/3 left-1/4 w-64 h-64 bg-cyan-500/6 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className={`text-center mb-12 sm:mb-16 md:mb-20 transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
        }`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/10 border border-blue-500/20 mb-4 sm:mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="text-xs sm:text-sm text-blue-400">About Us</span>
          </div>
          
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 sm:mb-6">
            Meet the <span className="text-blue-500">Visionaries</span>
          </h1>
          
          <p className="text-sm sm:text-base md:text-lg text-gray-400 max-w-4xl mx-auto leading-relaxed">
            We're a passionate team of digital innovators, designers, and developers dedicated to transforming businesses through cutting-edge technology and creative excellence. Our mission is to bridge the gap between imagination and reality.
          </p>
        </div>

        {/* Company Story */}
        <div className={`mb-12 sm:mb-16 md:mb-20 transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-2xl p-6 sm:p-8 md:p-12 border border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6">
                  Our <span className="text-blue-500">Story</span>
                </h2>
                <div className="space-y-4 text-gray-400 leading-relaxed">
                  <p className="text-sm sm:text-base">
                    Founded in 2019, MKP Digital began as a small team with a big vision: to democratize access to world-class digital solutions for businesses of all sizes.
                  </p>
                  <p className="text-sm sm:text-base">
                    What started in a small co-working space has grown into a globally recognized digital agency, serving clients across 15+ countries and delivering innovative solutions that drive measurable results.
                  </p>
                  <p className="text-sm sm:text-base">
                    Today, we're proud to be at the forefront of digital transformation, combining strategic thinking, creative excellence, and technical expertise to help businesses thrive in the digital age.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-video bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-xl border border-blue-500/20 flex items-center justify-center backdrop-blur-sm">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.01M15 10h1.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    {/* <p className="text-gray-400 text-sm">Company Video Coming Soon</p> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Our Values */}
        <div className={`mb-12 sm:mb-16 md:mb-20 transition-all duration-1000 delay-200 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Our <span className="text-blue-500">Values</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
              The principles that guide everything we do and shape our company culture.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredCard(`value-${index}`)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105 text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl`}></div>
                
                <div className="relative">
                  <div className={`w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 rounded-2xl bg-gradient-to-br ${value.color} p-3 sm:p-4 transform transition-all duration-500 ${
                    hoveredCard === `value-${index}` ? 'scale-110 rotate-6' : 'scale-100 rotate-0'
                  } shadow-lg`}>
                    {value.icon}
                  </div>
                  
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                    {value.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>

                <div className={`absolute -top-1 -right-1 w-16 h-16 bg-gradient-to-br ${value.color} opacity-10 blur-2xl rounded-full transition-opacity duration-500 ${
                  hoveredCard === `value-${index}` ? 'opacity-20' : 'opacity-10'
                }`}></div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;