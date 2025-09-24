import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Building, Users, Globe } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  });

  const [selectedState, setSelectedState] = useState('all');

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Headquarters',
      details: [
        'ZION TECH Corporate Office',
        'Tech Park, Sector 18',
        'Gurgaon, Haryana 122015',
        'India'
      ]
    },
    {
      icon: Phone,
      title: 'Phone Support',
      details: [
        'Sales: +91-124-4567890',
        'Support: +91-1800-ZION-TECH',
        'Enterprise: +91-124-4567891',
        'International: +91-124-4567892'
      ]
    },
    {
      icon: Mail,
      title: 'Email Contact',
      details: [
        'General: info@ziontech.in',
        'Sales: sales@ziontech.in',
        'Support: support@ziontech.in',
        'Partners: partners@ziontech.in'
      ]
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: [
        'Mon - Fri: 9:00 AM - 6:00 PM',
        'Saturday: 10:00 AM - 4:00 PM',
        'Sunday: Closed',
        'Support: 24/7 Available'
      ]
    }
  ];

  const dealers = [
    { name: 'Mumbai Tech Hub', state: 'Maharashtra', city: 'Mumbai', phone: '+91-22-12345678' },
    { name: 'Delhi Electronics', state: 'Delhi', city: 'New Delhi', phone: '+91-11-12345678' },
    { name: 'Bangalore Systems', state: 'Karnataka', city: 'Bangalore', phone: '+91-80-12345678' },
    { name: 'Chennai Computers', state: 'Tamil Nadu', city: 'Chennai', phone: '+91-44-12345678' },
    { name: 'Hyderabad Tech', state: 'Telangana', city: 'Hyderabad', phone: '+91-40-12345678' },
    { name: 'Pune Digital', state: 'Maharashtra', city: 'Pune', phone: '+91-20-12345678' },
    { name: 'Kolkata Solutions', state: 'West Bengal', city: 'Kolkata', phone: '+91-33-12345678' },
    { name: 'Ahmedabad Systems', state: 'Gujarat', city: 'Ahmedabad', phone: '+91-79-12345678' },
  ];

  const states = ['all', 'Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'Telangana', 'West Bengal', 'Gujarat'];

  const filteredDealers = selectedState === 'all' 
    ? dealers 
    : dealers.filter(dealer => dealer.state === selectedState);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-zc-bg-900 pt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-zc-white mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-zc-muted max-w-4xl mx-auto leading-relaxed">
            Get in touch with our memory experts. Whether you need technical support, 
            sales assistance, or partnership opportunities, we're here to help.
          </p>
        </div>

        {/* Contact Information Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactInfo.map((info, index) => (
            <div key={index} className="bg-zc-deep-purple/50 p-6 rounded-xl border border-zc-steel/20 hover:border-zc-electric/30 transition-all duration-300 text-center group">
              <info.icon className="h-12 w-12 text-zc-electric mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-lg font-heading font-semibold text-zc-white mb-4">
                {info.title}
              </h3>
              <div className="space-y-2">
                {info.details.map((detail, detailIndex) => (
                  <div key={detailIndex} className="text-zc-muted text-sm">
                    {detail}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form & Map Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <div className="bg-zc-deep-purple/50 p-8 rounded-xl border border-zc-steel/20">
            <h2 className="text-2xl font-heading font-bold text-zc-white mb-6">
              Send us a Message
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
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
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-zc-bg-900/50 border border-zc-steel/30 rounded-lg px-4 py-3 text-zc-white focus:border-zc-electric focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-zc-muted text-sm font-medium mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full bg-zc-bg-900/50 border border-zc-steel/30 rounded-lg px-4 py-3 text-zc-white focus:border-zc-electric focus:outline-none transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-zc-muted text-sm font-medium mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-zc-bg-900/50 border border-zc-steel/30 rounded-lg px-4 py-3 text-zc-white focus:border-zc-electric focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-zc-muted text-sm font-medium mb-2">
                    Inquiry Type
                  </label>
                  <select
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleInputChange}
                    className="w-full bg-zc-bg-900/50 border border-zc-steel/30 rounded-lg px-4 py-3 text-zc-white focus:border-zc-electric focus:outline-none transition-colors"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="sales">Sales & Pricing</option>
                    <option value="support">Technical Support</option>
                    <option value="partnership">Partnership</option>
                    <option value="enterprise">Enterprise Solutions</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-zc-muted text-sm font-medium mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full bg-zc-bg-900/50 border border-zc-steel/30 rounded-lg px-4 py-3 text-zc-white focus:border-zc-electric focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-zc-muted text-sm font-medium mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={6}
                  className="w-full bg-zc-bg-900/50 border border-zc-steel/30 rounded-lg px-4 py-3 text-zc-white focus:border-zc-electric focus:outline-none transition-colors"
                  placeholder="Please describe your inquiry in detail..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-zc-electric text-zc-bg-900 py-4 rounded-lg font-medium hover:bg-zc-cyan-600 transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <Send className="h-5 w-5" />
                Send Message
              </button>
            </form>
          </div>

          {/* Office Locations */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-heading font-bold text-zc-white mb-6">
                Our Offices
              </h2>
              
              <div className="bg-zc-bg-900/50 rounded-xl border border-zc-steel/20 overflow-hidden">
                <div className="h-64 bg-gradient-to-br from-zc-electric/20 to-zc-cyan-600/20 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-zc-electric mx-auto mb-4" />
                    <p className="text-zc-muted">Interactive Map Coming Soon</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-zc-deep-purple/50 p-4 rounded-lg border border-zc-steel/20 text-center">
                <Building className="h-8 w-8 text-zc-electric mx-auto mb-2" />
                <div className="text-xl font-bold text-zc-white">5</div>
                <div className="text-sm text-zc-muted">Offices</div>
              </div>
              <div className="bg-zc-deep-purple/50 p-4 rounded-lg border border-zc-steel/20 text-center">
                <Users className="h-8 w-8 text-zc-electric mx-auto mb-2" />
                <div className="text-xl font-bold text-zc-white">200+</div>
                <div className="text-sm text-zc-muted">Dealers</div>
              </div>
              <div className="bg-zc-deep-purple/50 p-4 rounded-lg border border-zc-steel/20 text-center">
                <Globe className="h-8 w-8 text-zc-electric mx-auto mb-2" />
                <div className="text-xl font-bold text-zc-white">28</div>
                <div className="text-sm text-zc-muted">States</div>
              </div>
            </div>
          </div>
        </div>

        {/* Dealer Network */}
        <div className="mb-16">
          <h2 className="text-3xl font-heading font-bold text-zc-white text-center mb-12">
            Dealer Network
          </h2>

          {/* State Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {states.map((state) => (
              <button
                key={state}
                onClick={() => setSelectedState(state)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedState === state
                    ? 'bg-zc-electric text-zc-bg-900'
                    : 'bg-zc-deep-purple/50 text-zc-muted hover:text-zc-white hover:bg-zc-deep-purple border border-zc-steel/20'
                }`}
              >
                {state === 'all' ? 'All States' : state}
              </button>
            ))}
          </div>

          {/* Dealer Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredDealers.map((dealer, index) => (
              <div key={index} className="bg-zc-deep-purple/50 p-6 rounded-xl border border-zc-steel/20 hover:border-zc-electric/30 transition-all duration-300">
                <h3 className="text-lg font-heading font-semibold text-zc-white mb-2">
                  {dealer.name}
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-zc-muted">
                    <MapPin className="h-4 w-4 text-zc-electric" />
                    {dealer.city}, {dealer.state}
                  </div>
                  <div className="flex items-center gap-2 text-zc-muted">
                    <Phone className="h-4 w-4 text-zc-electric" />
                    {dealer.phone}
                  </div>
                </div>
                <button className="mt-4 w-full bg-zc-electric/10 text-zc-electric py-2 rounded-lg hover:bg-zc-electric hover:text-zc-bg-900 transition-colors duration-200 text-sm">
                  Contact Dealer
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Support */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-zc-electric/10 to-zc-cyan-600/10 p-8 md:p-12 rounded-2xl border border-zc-electric/20">
            <h2 className="text-3xl font-heading font-bold text-zc-white mb-4">
              Need Immediate Assistance?
            </h2>
            <p className="text-zc-muted text-lg mb-8 max-w-2xl mx-auto">
              Our 24/7 emergency support team is ready to help with critical system issues 
              and urgent technical problems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:+911800ZIONTECH" 
                className="bg-zc-electric text-zc-bg-900 px-8 py-4 rounded-lg font-medium hover:bg-zc-cyan-600 transition-colors duration-200 flex items-center gap-2"
              >
                <Phone className="h-5 w-5" />
                Call Emergency Support
              </a>
              <button className="text-zc-electric border border-zc-electric px-8 py-4 rounded-lg font-medium hover:bg-zc-electric/10 transition-colors duration-200">
                Live Chat Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;