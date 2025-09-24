import React, { useState } from 'react';
import { Package, Truck, Wrench, CheckCircle, Phone, Mail, Clock, Shield } from 'lucide-react';

const SupportPage: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    productModel: '',
    serialNumber: '',
    issue: '',
    preferredSlot: ''
  });

  const steps = [
    {
      id: 1,
      title: 'Request Service',
      description: 'Submit your repair request with product details',
      icon: Package,
      status: activeStep >= 1 ? 'completed' : 'pending'
    },
    {
      id: 2,
      title: 'Pickup Scheduled',
      description: 'We arrange convenient pickup from your location',
      icon: Truck,
      status: activeStep >= 2 ? 'completed' : activeStep === 1 ? 'current' : 'pending'
    },
    {
      id: 3,
      title: 'Repair & Test',
      description: 'Professional diagnosis and repair by certified technicians',
      icon: Wrench,
      status: activeStep >= 3 ? 'completed' : activeStep === 2 ? 'current' : 'pending'
    },
    {
      id: 4,
      title: 'Return Delivery',
      description: 'Fast delivery of repaired product with test report',
      icon: CheckCircle,
      status: activeStep >= 4 ? 'completed' : activeStep === 3 ? 'current' : 'pending'
    }
  ];

  const supportOptions = [
    {
      icon: Phone,
      title: 'Phone Support',
      description: '24/7 technical assistance',
      contact: '+91-1800-ZION-TECH',
      availability: 'Available 24/7'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Detailed technical queries',
      contact: 'support@ziontech.in',
      availability: 'Response within 4 hours'
    },
    {
      icon: Clock,
      title: 'Live Chat',
      description: 'Instant technical guidance',
      contact: 'Chat with Expert',
      availability: 'Mon-Sat: 9 AM - 9 PM'
    }
  ];

  const warrantyOptions = [
    {
      type: 'Standard Warranty',
      duration: '3 Years',
      coverage: 'Manufacturing defects, performance issues',
      features: ['Free replacement', 'Technical support', 'Onsite pickup']
    },
    {
      type: 'Extended Warranty',
      duration: '5 Years',
      coverage: 'All hardware issues, wear and tear',
      features: ['Priority support', 'Express replacement', 'Advanced diagnostics']
    },
    {
      type: 'Enterprise Warranty',
      duration: 'Up to 7 Years',
      coverage: 'Comprehensive coverage with SLA',
      features: ['4-hour response', 'Dedicated support manager', 'Advance replacement']
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-zc-bg-900 pt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-zc-white mb-6">
            Support & Service
          </h1>
          <p className="text-xl text-zc-muted max-w-4xl mx-auto leading-relaxed">
            Comprehensive support services to keep your memory and storage solutions running at peak performance. 
            From warranty claims to technical assistance, we're here to help.
          </p>
        </div>

        {/* Support Options */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {supportOptions.map((option, index) => (
            <div key={index} className="bg-zc-deep-purple/50 p-8 rounded-xl border border-zc-steel/20 hover:border-zc-electric/30 transition-all duration-300 text-center group">
              <option.icon className="h-12 w-12 text-zc-electric mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-heading font-semibold text-zc-white mb-3">
                {option.title}
              </h3>
              <p className="text-zc-muted mb-4">{option.description}</p>
              <div className="space-y-2">
                <div className="text-zc-electric font-medium">{option.contact}</div>
                <div className="text-sm text-zc-muted">{option.availability}</div>
              </div>
              <button className="mt-4 w-full bg-zc-electric/10 text-zc-electric py-2 rounded-lg hover:bg-zc-electric hover:text-zc-bg-900 transition-colors duration-200">
                Contact Now
              </button>
            </div>
          ))}
        </div>

        {/* Pickup & Drop Service */}
        <div className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-zc-white text-center mb-12">
            Pickup & Drop Service
          </h2>

          {/* Process Steps */}
          <div className="mb-12">
            <div className="flex flex-col md:flex-row items-center justify-between relative">
              {/* Progress Line */}
              <div className="absolute top-8 left-8 md:left-0 md:top-8 w-0.5 md:w-full h-64 md:h-0.5 bg-zc-steel/30 md:ml-8 md:mr-8"></div>
              
              {steps.map((step, index) => (
                <div key={step.id} className="relative z-10 flex flex-col items-center mb-8 md:mb-0">
                  <button
                    onClick={() => setActiveStep(step.id)}
                    className={`w-16 h-16 rounded-full border-4 flex items-center justify-center mb-4 transition-all duration-300 ${
                      step.status === 'completed' 
                        ? 'bg-zc-electric border-zc-electric text-zc-bg-900' 
                        : step.status === 'current'
                        ? 'bg-zc-electric/20 border-zc-electric text-zc-electric animate-pulse-soft'
                        : 'bg-zc-deep-purple border-zc-steel text-zc-steel'
                    }`}
                  >
                    <step.icon className="h-6 w-6" />
                  </button>
                  <h3 className={`font-heading font-semibold mb-2 text-center ${
                    step.status === 'completed' || step.status === 'current' ? 'text-zc-white' : 'text-zc-muted'
                  }`}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-zc-muted text-center max-w-xs">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Service Request Form */}
          <div className="bg-zc-deep-purple/50 p-8 rounded-xl border border-zc-steel/20 max-w-2xl mx-auto">
            <h3 className="text-2xl font-heading font-bold text-zc-white mb-6 text-center">
              Request Pickup Service
            </h3>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-zc-muted text-sm font-medium mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-zc-bg-900/50 border border-zc-steel/30 rounded-lg px-4 py-3 text-zc-white focus:border-zc-electric focus:outline-none transition-colors"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-zc-muted text-sm font-medium mb-2">
                    Contact Number *
                  </label>
                  <input
                    type="tel"
                    name="contact"
                    value={formData.contact}
                    onChange={handleInputChange}
                    className="w-full bg-zc-bg-900/50 border border-zc-steel/30 rounded-lg px-4 py-3 text-zc-white focus:border-zc-electric focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-zc-muted text-sm font-medium mb-2">
                    Product Model *
                  </label>
                  <input
                    type="text"
                    name="productModel"
                    value={formData.productModel}
                    onChange={handleInputChange}
                    className="w-full bg-zc-bg-900/50 border border-zc-steel/30 rounded-lg px-4 py-3 text-zc-white focus:border-zc-electric focus:outline-none transition-colors"
                    placeholder="e.g., ZION DDR4-3200"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-zc-muted text-sm font-medium mb-2">
                    Serial Number
                  </label>
                  <input
                    type="text"
                    name="serialNumber"
                    value={formData.serialNumber}
                    onChange={handleInputChange}
                    className="w-full bg-zc-bg-900/50 border border-zc-steel/30 rounded-lg px-4 py-3 text-zc-white focus:border-zc-electric focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zc-muted text-sm font-medium mb-2">
                  Preferred Time Slot
                </label>
                <select
                  name="preferredSlot"
                  value={formData.preferredSlot}
                  onChange={handleInputChange}
                  className="w-full bg-zc-bg-900/50 border border-zc-steel/30 rounded-lg px-4 py-3 text-zc-white focus:border-zc-electric focus:outline-none transition-colors"
                >
                  <option value="">Select preferred time</option>
                  <option value="morning">Morning (9 AM - 12 PM)</option>
                  <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
                  <option value="evening">Evening (4 PM - 8 PM)</option>
                </select>
              </div>

              <div>
                <label className="block text-zc-muted text-sm font-medium mb-2">
                  Issue Description *
                </label>
                <textarea
                  name="issue"
                  value={formData.issue}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full bg-zc-bg-900/50 border border-zc-steel/30 rounded-lg px-4 py-3 text-zc-white focus:border-zc-electric focus:outline-none transition-colors"
                  placeholder="Please describe the issue you're experiencing..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-zc-electric text-zc-bg-900 py-4 rounded-lg font-medium hover:bg-zc-cyan-600 transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <Package className="h-5 w-5" />
                Schedule Pickup
              </button>
            </form>
          </div>
        </div>

        {/* Warranty Information */}
        <div className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-zc-white text-center mb-12">
            Warranty Options
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {warrantyOptions.map((warranty, index) => (
              <div key={index} className={`p-8 rounded-xl border transition-all duration-300 hover:shadow-zc-soft ${
                index === 1 
                  ? 'bg-zc-electric/10 border-zc-electric shadow-zc-card' 
                  : 'bg-zc-deep-purple/50 border-zc-steel/20 hover:border-zc-electric/30'
              }`}>
                <div className="text-center mb-6">
                  <Shield className={`h-12 w-12 mx-auto mb-4 ${
                    index === 1 ? 'text-zc-electric' : 'text-zc-cyan-600'
                  }`} />
                  <h3 className="text-xl font-heading font-bold text-zc-white mb-2">
                    {warranty.type}
                  </h3>
                  <div className={`text-2xl font-bold mb-2 ${
                    index === 1 ? 'text-zc-electric' : 'text-zc-cyan-600'
                  }`}>
                    {warranty.duration}
                  </div>
                  <p className="text-zc-muted text-sm">{warranty.coverage}</p>
                </div>
                
                <ul className="space-y-3 mb-6">
                  {warranty.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3 text-zc-muted">
                      <CheckCircle className="w-4 h-4 text-zc-electric flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button className={`w-full py-3 rounded-lg font-medium transition-colors duration-200 ${
                  index === 1
                    ? 'bg-zc-electric text-zc-bg-900 hover:bg-zc-cyan-600'
                    : 'bg-zc-electric/10 text-zc-electric hover:bg-zc-electric hover:text-zc-bg-900'
                }`}>
                  {index === 1 ? 'Most Popular' : 'Learn More'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Teaser */}
        <div className="text-center">
          <div className="bg-zc-deep-purple/50 p-8 md:p-12 rounded-2xl border border-zc-steel/20">
            <h2 className="text-3xl font-heading font-bold text-zc-white mb-4">
              Need Quick Answers?
            </h2>
            <p className="text-zc-muted text-lg mb-8 max-w-2xl mx-auto">
              Browse our comprehensive FAQ section or search through our knowledge base 
              to find instant solutions to common questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-zc-electric text-zc-bg-900 px-8 py-4 rounded-lg font-medium hover:bg-zc-cyan-600 transition-colors duration-200">
                Browse FAQ
              </button>
              <button className="text-zc-electric border border-zc-electric px-8 py-4 rounded-lg font-medium hover:bg-zc-electric/10 transition-colors duration-200">
                Search Knowledge Base
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;