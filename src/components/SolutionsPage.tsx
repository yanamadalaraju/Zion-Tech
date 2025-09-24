import React, { useState } from 'react';
import { Server, Gamepad2, Building, ArrowRight, Cpu, HardDrive, Shield, Zap } from 'lucide-react';

interface Solution {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  features: string[];
  products: string[];
  benefits: string[];
  image: string;
}

const SolutionsPage: React.FC = () => {
  const [activeSolution, setActiveSolution] = useState('enterprise');

  const solutions: Record<string, Solution> = {
    enterprise: {
      id: 'enterprise',
      title: 'Enterprise Solutions',
      description: 'Mission-critical memory and storage solutions for enterprise workloads, data centers, and business applications requiring maximum reliability and performance.',
      icon: Building,
      features: [
        'ECC Memory Modules',
        'Enterprise NVMe SSDs',
        '24/7 Technical Support',
        'Custom Configuration',
        'Bulk Procurement',
        'Extended Warranty'
      ],
      products: [
        'DDR4/DDR5 ECC UDIMM',
        'DDR4/DDR5 ECC SODIMM',
        'Enterprise NVMe Gen4 SSDs',
        'High-Endurance SATA SSDs',
        'Server Memory Kits'
      ],
      benefits: [
        'Maximum uptime and reliability',
        'Error correction and data integrity',
        'Optimized for virtualization',
        'Scalable performance',
        'Enterprise-grade support'
      ],
      image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    server: {
      id: 'server',
      title: 'Server & Data Center',
      description: 'High-performance memory solutions designed for servers, data centers, and cloud infrastructure with proven reliability in demanding environments.',
      icon: Server,
      features: [
        'Registered DIMMs',
        'Load Reduced DIMMs',
        'High-Density Modules',
        'Thermal Management',
        'Power Efficiency',
        'Hot-Swap Support'
      ],
      products: [
        'DDR4/DDR5 RDIMM',
        'DDR4/DDR5 LRDIMM',
        'High-Capacity DIMMs',
        'NVMe U.2 Enterprise',
        'SAS Enterprise SSDs'
      ],
      benefits: [
        'Enhanced signal integrity',
        'Higher memory capacity',
        'Improved power efficiency',
        'Better thermal performance',
        'Datacenter-grade reliability'
      ],
      image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    gaming: {
      id: 'gaming',
      title: 'Gaming & Performance',
      description: 'Ultra-fast memory modules and storage solutions optimized for gaming, content creation, and high-performance computing applications.',
      icon: Gamepad2,
      features: [
        'High-Speed DDR5',
        'RGB Lighting',
        'Overclocking Ready',
        'Gaming Profiles',
        'Heat Spreaders',
        'Performance Tuning'
      ],
      products: [
        'DDR4/DDR5 Gaming Kits',
        'RGB Memory Modules',
        'High-Speed NVMe SSDs',
        'Gaming Storage Kits',
        'Performance Coolers'
      ],
      benefits: [
        'Maximum gaming performance',
        'Reduced loading times',
        'Enhanced multitasking',
        'Future-proof technology',
        'Aesthetic RGB lighting'
      ],
      image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  };

  return (
    <div className="min-h-screen bg-zc-bg-900 pt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-zc-white mb-6">
            Memory Solutions
          </h1>
          <p className="text-xl text-zc-muted max-w-4xl mx-auto leading-relaxed">
            Comprehensive memory and storage solutions tailored for specific industry needs, 
            from enterprise data centers to high-performance gaming systems.
          </p>
        </div>

        {/* Solution Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.values(solutions).map((solution) => (
            <button
              key={solution.id}
              onClick={() => setActiveSolution(solution.id)}
              className={`px-6 py-4 rounded-lg font-medium transition-all duration-300 flex items-center gap-3 ${
                activeSolution === solution.id
                  ? 'bg-zc-electric text-zc-bg-900 shadow-zc-soft'
                  : 'bg-zc-deep-purple/50 text-zc-muted hover:text-zc-white hover:bg-zc-deep-purple border border-zc-steel/20'
              }`}
            >
              <solution.icon className="h-5 w-5" />
              {solution.title}
            </button>
          ))}
        </div>

        {/* Active Solution */}
        <div className="space-y-12">
          {Object.values(solutions).map((solution) => (
            activeSolution === solution.id && (
              <div key={solution.id} className="space-y-12">
                {/* Hero Section */}
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 mb-4">
                      <solution.icon className="h-12 w-12 text-zc-electric" />
                      <h2 className="text-3xl md:text-4xl font-heading font-bold text-zc-white">
                        {solution.title}
                      </h2>
                    </div>
                    <p className="text-zc-muted text-lg leading-relaxed">
                      {solution.description}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button className="bg-zc-electric text-zc-bg-900 px-6 py-3 rounded-lg font-medium hover:bg-zc-cyan-600 transition-colors duration-200 flex items-center gap-2">
                        Get Started
                        <ArrowRight className="h-5 w-5" />
                      </button>
                      <button className="text-zc-electric border border-zc-electric px-6 py-3 rounded-lg font-medium hover:bg-zc-electric/10 transition-colors duration-200">
                        Download Specs
                      </button>
                    </div>
                  </div>
                  <div className="relative">
                    <img 
                      src={solution.image} 
                      alt={solution.title}
                      className="w-full h-80 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zc-bg-900/60 to-transparent rounded-xl"></div>
                  </div>
                </div>

                {/* Features & Products Grid */}
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Features */}
                  <div className="bg-zc-deep-purple/50 p-8 rounded-xl border border-zc-steel/20">
                    <div className="flex items-center gap-3 mb-6">
                      <Zap className="h-6 w-6 text-zc-electric" />
                      <h3 className="text-xl font-heading font-semibold text-zc-white">
                        Key Features
                      </h3>
                    </div>
                    <ul className="space-y-3">
                      {solution.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-3 text-zc-muted">
                          <div className="w-2 h-2 bg-zc-electric rounded-full flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Products */}
                  <div className="bg-zc-deep-purple/50 p-8 rounded-xl border border-zc-steel/20">
                    <div className="flex items-center gap-3 mb-6">
                      <Cpu className="h-6 w-6 text-zc-electric" />
                      <h3 className="text-xl font-heading font-semibold text-zc-white">
                        Products
                      </h3>
                    </div>
                    <ul className="space-y-3">
                      {solution.products.map((product, index) => (
                        <li key={index} className="flex items-center gap-3 text-zc-muted">
                          <HardDrive className="w-4 h-4 text-zc-cyan-600 flex-shrink-0" />
                          {product}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div className="bg-zc-deep-purple/50 p-8 rounded-xl border border-zc-steel/20">
                    <div className="flex items-center gap-3 mb-6">
                      <Shield className="h-6 w-6 text-zc-electric" />
                      <h3 className="text-xl font-heading font-semibold text-zc-white">
                        Benefits
                      </h3>
                    </div>
                    <ul className="space-y-3">
                      {solution.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-center gap-3 text-zc-muted">
                          <div className="w-2 h-2 bg-zc-gold rounded-full flex-shrink-0"></div>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          ))}
        </div>

        {/* Make in India Callout */}
        <div className="mt-16">
          <div className="bg-gradient-to-r from-zc-gold/10 to-zc-electric/10 p-8 md:p-12 rounded-2xl border border-zc-gold/20 text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="text-4xl">🇮🇳</div>
              <h2 className="text-3xl font-heading font-bold text-zc-white">
                Proudly Made in India
              </h2>
            </div>
            <p className="text-zc-muted text-lg mb-8 max-w-3xl mx-auto">
              Supporting the Make in India initiative with world-class manufacturing facilities, 
              local engineering expertise, and commitment to Indian technological advancement.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-zc-gold mb-1">3</div>
                <div className="text-sm text-zc-muted">Manufacturing Units</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-zc-gold mb-1">500+</div>
                <div className="text-sm text-zc-muted">Local Engineers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-zc-gold mb-1">95%</div>
                <div className="text-sm text-zc-muted">Local Sourcing</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-zc-gold mb-1">100%</div>
                <div className="text-sm text-zc-muted">Indian Owned</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-zc-deep-purple/50 p-8 md:p-12 rounded-2xl border border-zc-steel/20">
            <h2 className="text-3xl font-heading font-bold text-zc-white mb-4">
              Ready to Optimize Your Infrastructure?
            </h2>
            <p className="text-zc-muted text-lg mb-8 max-w-2xl mx-auto">
              Let our solution architects design the perfect memory and storage configuration 
              for your specific requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-zc-electric text-zc-bg-900 px-8 py-4 rounded-lg font-medium hover:bg-zc-cyan-600 transition-colors duration-200">
                Schedule Consultation
              </button>
              <button className="text-zc-electric border border-zc-electric px-8 py-4 rounded-lg font-medium hover:bg-zc-electric/10 transition-colors duration-200">
                Request Proposal
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolutionsPage;