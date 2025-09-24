import React, { useState } from 'react';
import { HardDrive, Cpu, Download, ExternalLink, Zap, Shield } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: 'DDR4' | 'DDR5' | 'SSD';
  category: 'Desktop' | 'Laptop' | 'NVMe' | 'SATA';
  capacity: string;
  speed: string;
  price: string;
  features: string[];
  image: string;
}

const ProductsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');

  const products: Product[] = [
    {
      id: '1',
      name: 'ZION DDR4-3200 Desktop',
      type: 'DDR4',
      category: 'Desktop',
      capacity: '16GB',
      speed: '3200MT/s',
      price: '₹4,999',
      features: ['UDIMM', 'CL16', 'XMP Ready'],
      image: 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '2',
      name: 'ZION DDR5-5600 Gaming',
      type: 'DDR5',
      category: 'Desktop',
      capacity: '32GB',
      speed: '5600MT/s',
      price: '₹12,999',
      features: ['UDIMM', 'CL36', 'RGB Lighting'],
      image: 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '3',
      name: 'ZION NVMe Gen4 SSD',
      type: 'SSD',
      category: 'NVMe',
      capacity: '1TB',
      speed: '7000MB/s',
      price: '₹8,999',
      features: ['M.2 2280', 'PCIe 4.0', '5Y Warranty'],
      image: 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '4',
      name: 'ZION DDR4 Laptop',
      type: 'DDR4',
      category: 'Laptop',
      capacity: '8GB',
      speed: '2933MT/s',
      price: '₹3,299',
      features: ['SODIMM', 'Low Voltage', 'CL21'],
      image: 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '5',
      name: 'ZION SATA SSD Pro',
      type: 'SSD',
      category: 'SATA',
      capacity: '500GB',
      speed: '560MB/s',
      price: '₹3,999',
      features: ['2.5" Form', 'SATA III', '3Y Warranty'],
      image: 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '6',
      name: 'ZION DDR5 Laptop Elite',
      type: 'DDR5',
      category: 'Laptop',
      capacity: '16GB',
      speed: '4800MT/s',
      price: '₹7,999',
      features: ['SODIMM', 'CL40', 'Ultra Thin'],
      image: 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
  ];

  const tabs = [
    { id: 'all', label: 'All Products', count: products.length },
    { id: 'DDR4', label: 'DDR4 Memory', count: products.filter(p => p.type === 'DDR4').length },
    { id: 'DDR5', label: 'DDR5 Memory', count: products.filter(p => p.type === 'DDR5').length },
    { id: 'SSD', label: 'SSD Storage', count: products.filter(p => p.type === 'SSD').length },
  ];

  const filteredProducts = activeTab === 'all' ? products : products.filter(p => p.type === activeTab);

  return (
    <div className="min-h-screen bg-zc-bg-900 pt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-zc-white mb-4">
            Memory & Storage Products
          </h1>
          <p className="text-zc-muted text-lg max-w-3xl mx-auto">
            Discover our comprehensive range of high-performance memory modules and storage solutions, 
            engineered for reliability and optimized for every computing need.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-zc-electric text-zc-bg-900'
                  : 'bg-zc-deep-purple/50 text-zc-muted hover:text-zc-white hover:bg-zc-deep-purple'
              }`}
            >
              {tab.label}
              <span className={`px-2 py-1 rounded-full text-xs ${
                activeTab === tab.id 
                  ? 'bg-zc-bg-900/20 text-zc-bg-900' 
                  : 'bg-zc-electric/20 text-zc-electric'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group bg-zc-deep-purple/50 rounded-xl border border-zc-steel/20 overflow-hidden hover:border-zc-electric/30 transition-all duration-300 hover:shadow-zc-soft">
              <div className="relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    product.type === 'DDR5' ? 'bg-zc-electric/20 text-zc-electric' :
                    product.type === 'DDR4' ? 'bg-zc-gold/20 text-zc-gold' :
                    'bg-zc-cyan-600/20 text-zc-cyan-600'
                  }`}>
                    {product.type}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  {product.type === 'SSD' ? (
                    <HardDrive className="h-6 w-6 text-zc-white/80" />
                  ) : (
                    <Cpu className="h-6 w-6 text-zc-white/80" />
                  )}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-heading font-semibold text-zc-white group-hover:text-zc-electric transition-colors">
                    {product.name}
                  </h3>
                  <span className="text-lg font-bold text-zc-electric">
                    {product.price}
                  </span>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zc-muted">Capacity:</span>
                    <span className="text-zc-white font-medium">{product.capacity}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zc-muted">Speed:</span>
                    <span className="text-zc-white font-medium">{product.speed}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zc-muted">Category:</span>
                    <span className="text-zc-white font-medium">{product.category}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {product.features.map((feature, index) => (
                    <span key={index} className="px-2 py-1 bg-zc-steel/10 text-zc-steel text-xs rounded-md">
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-zc-electric text-zc-bg-900 py-2 px-4 rounded-lg font-medium hover:bg-zc-cyan-600 transition-colors duration-200 flex items-center justify-center gap-2">
                    <Zap className="h-4 w-4" />
                    Buy Now
                  </button>
                  <button className="px-4 py-2 border border-zc-steel/30 text-zc-steel rounded-lg hover:bg-zc-steel/10 transition-colors duration-200">
                    <Download className="h-4 w-4" />
                  </button>
                  <button className="px-4 py-2 border border-zc-steel/30 text-zc-steel rounded-lg hover:bg-zc-steel/10 transition-colors duration-200">
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-zc-deep-purple/50 to-zc-bg-900 p-8 rounded-xl border border-zc-steel/20">
            <h3 className="text-2xl font-heading font-bold text-zc-white mb-4">
              Need Custom Configuration?
            </h3>
            <p className="text-zc-muted mb-6 max-w-2xl mx-auto">
              Our memory specialists can help you find the perfect configuration for your specific requirements.
              Get personalized recommendations and bulk pricing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-zc-electric text-zc-bg-900 px-6 py-3 rounded-lg font-medium hover:bg-zc-cyan-600 transition-colors duration-200 flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Contact Specialist
              </button>
              <button className="text-zc-electric border border-zc-electric px-6 py-3 rounded-lg font-medium hover:bg-zc-electric/10 transition-colors duration-200">
                Download Catalog
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;