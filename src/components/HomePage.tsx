import React from 'react';
import { ArrowRight, Zap, Shield, Award, Globe } from 'lucide-react';

const HomePage: React.FC = () => {
  const stats = [
    { value: '10M+', label: 'Memory Units Sold' },
    { value: '25', label: 'Years Experience' },
    { value: '99.9%', label: 'Reliability Rate' },
    { value: '24/7', label: 'Support Available' },
  ];

  const features = [
    {
      icon: Zap,
      title: 'Ultra-Fast Performance',
      description: 'DDR5 memory modules delivering unprecedented speeds up to 6400MT/s for next-gen computing.',
    },
    {
      icon: Shield,
      title: 'Military-Grade Reliability',
      description: 'Trusted by ISRO, DRDO, and Indian Defence for mission-critical applications.',
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Manufactured in India with world-class standards and comprehensive warranty coverage.',
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Serving customers worldwide with local support and international shipping.',
    },
  ];

  return (
    <div className="min-h-screen bg-zc-bg-900">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-zc-deep-purple/20 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <span className="inline-block px-4 py-2 bg-zc-electric/10 text-zc-electric text-sm font-medium rounded-full border border-zc-electric/20">
                Memories Forever • Since 1998
              </span>
              <h1 className="text-4xl md:text-6xl font-heading font-bold text-zc-white leading-tight">
                Next-Gen Memory
                <span className="block text-zc-electric">Solutions</span>
              </h1>
              <p className="text-xl text-zc-muted max-w-3xl mx-auto leading-relaxed">
                Premium DDR4 & DDR5 memory modules, high-performance SSDs, and enterprise storage solutions. 
                Trusted by government agencies and defense organizations across India.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-zc-electric text-zc-bg-900 px-8 py-4 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-zc-cyan-600 transition-all duration-200 transform hover:scale-105">
                Explore Products
                <ArrowRight className="h-5 w-5" />
              </button>
              <button className="border border-zc-steel text-zc-white px-8 py-4 rounded-lg font-medium hover:bg-zc-steel/10 transition-colors duration-200">
                Request Quote
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-heading font-bold text-zc-electric">
                  {stat.value}
                </div>
                <div className="text-sm text-zc-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-zc-electric/10 rounded-full blur-xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-zc-gold/10 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-r from-zc-deep-purple/30 to-zc-bg-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-zc-white mb-4">
              Why Choose ZION TECH?
            </h2>
            <p className="text-zc-muted text-lg max-w-2xl mx-auto">
              Leading the memory technology revolution with innovative solutions and unmatched reliability.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-zc-deep-purple/50 p-6 rounded-xl border border-zc-steel/20 hover:border-zc-electric/30 transition-all duration-300 group">
                <feature.icon className="h-12 w-12 text-zc-electric mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-heading font-semibold text-zc-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-zc-muted text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="bg-zc-deep-purple/50 p-12 rounded-2xl border border-zc-steel/20">
            <h2 className="text-3xl font-heading font-bold text-zc-white mb-4">
              Ready to Upgrade Your Memory?
            </h2>
            <p className="text-zc-muted text-lg mb-8">
              Get personalized recommendations from our memory experts and find the perfect solution for your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-zc-electric text-zc-bg-900 px-8 py-4 rounded-lg font-medium hover:bg-zc-cyan-600 transition-colors duration-200">
                Start Configuration
              </button>
              <button className="text-zc-electric border border-zc-electric px-8 py-4 rounded-lg font-medium hover:bg-zc-electric/10 transition-colors duration-200">
                Talk to Expert
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;