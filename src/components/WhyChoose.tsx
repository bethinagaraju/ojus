import React from 'react';
import { Award, Clock, Users, MapPin, Shield, Zap } from 'lucide-react';

const benefits = [
  {
    icon: Award,
    title: 'Expert Recruiters',
    description: 'Our team consists of experienced IT recruitment specialists with deep technical knowledge.',
    stats: '10+ Years Average Experience'
  },
  {
    icon: Clock,
    title: 'Quick Hiring Process',
    description: 'Streamlined processes that reduce time-to-hire without compromising on quality.',
    stats: '50% Faster Than Industry Average'
  },
  {
    icon: Users,
    title: 'Quality Candidates',
    description: 'Rigorous screening and vetting process ensures only top-tier talent reaches your desk.',
    stats: '95% Client Satisfaction Rate'
  },
  {
    icon: MapPin,
    title: 'Nationwide Reach',
    description: 'Extensive network covering all major US markets and emerging technology hubs.',
    stats: '50 States Coverage'
  },
  {
    icon: Shield,
    title: 'Guaranteed Results',
    description: 'Comprehensive guarantees and replacement policies to ensure your complete satisfaction.',
    stats: '90-Day Guarantee'
  },
  {
    icon: Zap,
    title: 'Technology-Driven',
    description: 'Leveraging AI and advanced matching algorithms to find the perfect candidate fit.',
    stats: 'AI-Powered Matching'
  }
];

export default function WhyChoose() {
  return (
    <section id="why-choose" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose OJUS?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine industry expertise, innovative technology, and personalized service to deliver exceptional results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div 
                key={index} 
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-lg mr-4 group-hover:bg-blue-200 transition-colors duration-300">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                    <p className="text-gray-600 mb-4">{benefit.description}</p>
                    <div className="bg-blue-50 px-3 py-2 rounded-lg inline-block">
                      <span className="text-blue-700 font-semibold text-sm">{benefit.stats}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-6">Ready to Experience the OJUS Difference?</h3>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who trust OJUS for their IT staffing needs. 
            Let us help you build your dream team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg"
            >
              Start Your Search
            </button>
            <button 
              onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors duration-200"
            >
              View Our Work
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}