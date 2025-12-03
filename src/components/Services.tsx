import React from 'react';
import { Users, Search, Clock, UserCheck, Building, Code } from 'lucide-react';

const services = [
  {
    icon: Users,
    title: 'US IT Staffing',
    description: 'Comprehensive IT staffing solutions across all technology domains and experience levels.',
    features: ['Contract Staffing', 'Contract-to-Hire', 'Direct Placement', 'Project-Based Teams']
  },
  {
    icon: Search,
    title: 'Talent Acquisition',
    description: 'Strategic talent acquisition services to help you build high-performing IT teams.',
    features: ['Executive Search', 'Technical Assessment', 'Cultural Fit Analysis', 'Onboarding Support']
  },
  {
    icon: Clock,
    title: 'Contract Staffing',
    description: 'Flexible contract staffing solutions for short-term projects and temporary needs.',
    features: ['Short-term Projects', 'Seasonal Staffing', 'Peak Load Support', 'Specialized Skills']
  },
  {
    icon: UserCheck,
    title: 'Permanent Hiring',
    description: 'Full-time permanent placement services for long-term organizational growth.',
    features: ['Full-time Positions', 'Leadership Roles', 'Team Building', 'Succession Planning']
  },
  {
    icon: Building,
    title: 'Enterprise Solutions',
    description: 'Customized staffing solutions for large enterprises with complex requirements.',
    features: ['Volume Hiring', 'Managed Services', 'Vendor Management', 'Compliance Support']
  },
  {
    icon: Code,
    title: 'Specialized Recruiting',
    description: 'Expert recruiting for niche technologies and emerging IT disciplines.',
    features: ['AI/ML Specialists', 'Cloud Architects', 'DevOps Engineers', 'Cybersecurity Experts']
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive IT staffing and recruiting solutions tailored to your unique business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index} 
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="flex items-center mb-6">
                  <div className="bg-blue-100 p-3 rounded-lg mr-4">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                </div>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Discuss Your Needs
          </button>
        </div>
      </div>
    </section>
  );
}