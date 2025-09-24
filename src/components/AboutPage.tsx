import React from 'react';
import { Award, Users, Globe, Shield, Target, Zap } from 'lucide-react';

const AboutPage: React.FC = () => {
  const timeline = [
    {
      year: '1998',
      title: 'Company Founded',
      description: 'ZION TECH established with a vision to revolutionize memory technology in India.',
      icon: Target,
    },
    {
      year: '2005',
      title: 'Defense Partnership',
      description: 'Became a trusted supplier to Indian Defence and DRDO for specialized memory solutions.',
      icon: Shield,
    },
    {
      year: '2012',
      title: 'ISRO Collaboration',
      description: 'Selected as memory technology partner for critical space missions and satellite programs.',
      icon: Globe,
    },
    {
      year: '2018',
      title: 'Make in India',
      description: 'Established state-of-the-art manufacturing facility supporting the Make in India initiative.',
      icon: Award,
    },
    {
      year: '2022',
      title: 'DDR5 Innovation',
      description: 'Launched next-generation DDR5 memory modules with industry-leading performance.',
      icon: Zap,
    },
    {
      year: '2024',
      title: 'Global Expansion',
      description: 'Expanded international presence while maintaining commitment to Indian manufacturing.',
      icon: Users,
    },
  ];

  const partnerships = [
    { name: 'ISRO', description: 'Space Technology' },
    { name: 'DRDO', description: 'Defence Research' },
    { name: 'BARC', description: 'Atomic Research' },
    { name: 'PMO', description: 'Government Projects' },
    { name: 'Indian Defence', description: 'Military Systems' },
  ];

  const values = [
    {
      icon: Shield,
      title: 'Reliability',
      description: 'Uncompromising quality and dependability in every product we deliver.',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Pioneering cutting-edge memory technologies for tomorrow\'s computing needs.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Maintaining the highest standards in manufacturing and customer service.',
    },
    {
      icon: Globe,
      title: 'Global Vision',
      description: 'Expanding worldwide while proudly manufacturing in India.',
    },
  ];

  return (
    <div className="min-h-screen bg-zc-bg-900 pt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-zc-white mb-6">
            ABOUT US
          </h1>
          <p className="text-xl text-zc-muted max-w-4xl mx-auto leading-relaxed">
            For over 25 years, ZION TECH has been at the forefront of memory technology innovation in India. 
            We specialize in designing, manufacturing, and supplying high-performance memory modules and storage 
            solutions that power critical applications across defense, space, and enterprise sectors.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-zc-deep-purple/50 to-zc-bg-900 p-8 md:p-12 rounded-2xl border border-zc-steel/20 mb-16">
          <h2 className="text-3xl font-heading font-bold text-zc-white mb-6">Our Mission</h2>
          <p className="text-zc-muted text-lg leading-relaxed mb-6">
            To deliver world-class memory and storage solutions that enable India's technological advancement 
            while supporting critical national infrastructure. We are committed to innovation, quality, and 
            reliability in every product we manufacture.
          </p>
          <div className="flex flex-wrap gap-4">
            <span className="px-4 py-2 bg-zc-electric/10 text-zc-electric rounded-lg border border-zc-electric/20">
              Made in India
            </span>
            <span className="px-4 py-2 bg-zc-gold/10 text-zc-gold rounded-lg border border-zc-gold/20">
              Premium Quality
            </span>
            <span className="px-4 py-2 bg-zc-cyan-600/10 text-zc-cyan-600 rounded-lg border border-zc-cyan-600/20">
              Global Standards
            </span>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-zc-white text-center mb-12">
            Our Journey
          </h2>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-zc-electric/30 md:transform md:-translate-x-0.5"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-col md:justify-center`}>
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-zc-electric rounded-full border-4 border-zc-bg-900 md:transform md:-translate-x-2 z-10"></div>
                  
                  {/* Content Card */}
                  <div className={`ml-16 md:ml-0 md:w-5/12 ${
                    index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                  }`}>
                    <div className="bg-zc-deep-purple/50 p-6 rounded-xl border border-zc-steel/20 hover:border-zc-electric/30 transition-all duration-300">
                      <div className="flex items-start gap-4">
                        <item.icon className="h-8 w-8 text-zc-electric mt-1 flex-shrink-0" />
                        <div>
                          <div className="text-zc-electric font-bold text-sm mb-1">{item.year}</div>
                          <h3 className="text-xl font-heading font-semibold text-zc-white mb-2">
                            {item.title}
                          </h3>
                          <p className="text-zc-muted leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Partnerships */}
        <div className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-zc-white text-center mb-12">
            Trusted Partners
          </h2>
          <div className="bg-zc-deep-purple/30 p-8 rounded-xl border border-zc-steel/20">
            <p className="text-center text-zc-muted mb-8 max-w-3xl mx-auto">
              We are honored to serve India's most prestigious organizations, providing memory solutions 
              for mission-critical applications where failure is not an option.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {partnerships.map((partner, index) => (
                <div key={index} className="text-center">
                  <div className="bg-zc-bg-900/50 p-4 rounded-lg border border-zc-steel/10 mb-2">
                    <div className="text-lg font-heading font-bold text-zc-electric">
                      {partner.name}
                    </div>
                  </div>
                  <div className="text-xs text-zc-muted">{partner.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-zc-white text-center mb-12">
            Our Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-zc-deep-purple/50 p-6 rounded-xl border border-zc-steel/20 hover:border-zc-electric/30 transition-all duration-300 text-center group">
                <value.icon className="h-12 w-12 text-zc-electric mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-heading font-semibold text-zc-white mb-3">
                  {value.title}
                </h3>
                <p className="text-zc-muted leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-zc-electric/10 to-zc-cyan-600/10 p-8 md:p-12 rounded-2xl border border-zc-electric/20">
            <h2 className="text-3xl font-heading font-bold text-zc-white mb-4">
              Join Our Success Story
            </h2>
            <p className="text-zc-muted text-lg mb-8 max-w-2xl mx-auto">
              Experience the reliability and performance that has made ZION TECH the preferred choice 
              for India's most critical applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-zc-electric text-zc-bg-900 px-8 py-4 rounded-lg font-medium hover:bg-zc-cyan-600 transition-colors duration-200">
                Explore Products
              </button>
              <button className="text-zc-electric border border-zc-electric px-8 py-4 rounded-lg font-medium hover:bg-zc-electric/10 transition-colors duration-200">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;