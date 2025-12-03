import React from 'react';
import { Heart, DollarSign, Monitor, ShoppingCart, Shield, Zap, Building2, Plane } from 'lucide-react';

const industries = [
  {
    icon: Heart,
    title: 'Healthcare',
    description: 'EMR systems, telemedicine platforms, and healthcare analytics solutions',
    color: 'bg-red-100 text-red-600'
  },
  {
    icon: DollarSign,
    title: 'Finance',
    description: 'Fintech, banking software, trading systems, and financial analytics',
    color: 'bg-green-100 text-green-600'
  },
  {
    icon: Monitor,
    title: 'Technology',
    description: 'Software development, cloud computing, and emerging technologies',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce & Retail',
    description: 'Online platforms, inventory systems, and customer experience solutions',
    color: 'bg-purple-100 text-purple-600'
  },
  {
    icon: Shield,
    title: 'Cybersecurity',
    description: 'Security solutions, threat detection, and compliance systems',
    color: 'bg-gray-100 text-gray-600'
  },
  {
    icon: Zap,
    title: 'Energy & Utilities',
    description: 'Smart grid technology, renewable energy systems, and IoT solutions',
    color: 'bg-yellow-100 text-yellow-600'
  },
  {
    icon: Building2,
    title: 'Manufacturing',
    description: 'Industrial automation, supply chain management, and quality systems',
    color: 'bg-orange-100 text-orange-600'
  },
  {
    icon: Plane,
    title: 'Aerospace & Defense',
    description: 'Mission-critical systems, simulation software, and defense technologies',
    color: 'bg-indigo-100 text-indigo-600'
  }
];

export default function Industries() {
  return (
    <section id="industries" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Industries We Serve</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Deep expertise across diverse industries, understanding unique technology requirements and business challenges
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <div 
                key={index} 
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105 group"
              >
                <div className={`inline-flex p-3 rounded-lg ${industry.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{industry.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{industry.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-blue-50 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Don't See Your Industry?</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            We work with companies across all industries. Our adaptable approach and extensive network 
            allow us to find the right IT talent regardless of your sector.
          </p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Let's Discuss Your Needs
          </button>
        </div>
      </div>
    </section>
  );
}