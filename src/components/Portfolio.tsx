import React from 'react';
import { Star, Users, Clock, TrendingUp } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'VP of Engineering',
    company: 'TechCorp Solutions',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    quote: 'OJUS helped us build our entire development team in just 3 months. The quality of candidates was exceptional.',
    rating: 5
  },
  {
    name: 'Michael Chen',
    role: 'CTO',
    company: 'InnovateNow',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    quote: 'Their understanding of our technical requirements and company culture was impressive. Highly recommend!',
    rating: 5
  },
  {
    name: 'Emily Rodriguez',
    role: 'HR Director',
    company: 'DataDriven Inc',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    quote: 'OJUS consistently delivers top-tier talent. Their screening process is thorough and professional.',
    rating: 5
  }
];

const caseStudies = [
  {
    title: 'Fortune 500 Digital Transformation',
    challenge: 'Needed 25 cloud architects and DevOps engineers for a critical migration project',
    solution: 'Deployed specialized team within 6 weeks using our extensive network and vetting process',
    result: 'Project completed 20% under budget and 2 weeks ahead of schedule',
    industry: 'Financial Services',
    timeframe: '6 weeks'
  },
  {
    title: 'Startup Scale-Up Success',
    challenge: 'Growing fintech startup needed to triple their development team size quickly',
    solution: 'Provided contract-to-hire solutions with cultural fit assessment and technical validation',
    result: '90% conversion rate from contract to permanent positions',
    industry: 'Fintech',
    timeframe: '3 months'
  },
  {
    title: 'Healthcare Platform Launch',
    challenge: 'Urgent need for HIPAA-compliant development team for telemedicine platform',
    solution: 'Assembled specialized team with healthcare IT experience and compliance expertise',
    result: 'Platform launched on time with zero security issues in first year',
    industry: 'Healthcare',
    timeframe: '8 weeks'
  }
];

const stats = [
  { number: '500+', label: 'Successful Placements' },
  { number: '95%', label: 'Client Satisfaction' },
  { number: '200+', label: 'Partner Companies' },
  { number: '48hrs', label: 'Average Response Time' }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Track Record</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real results for real companies. See how we've helped organizations like yours succeed.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center bg-blue-50 p-6 rounded-xl">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Case Studies */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Success Stories</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-xl font-semibold text-gray-900">{study.title}</h4>
                  <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                    {study.industry}
                  </span>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-gray-700 mb-2">Challenge</h5>
                    <p className="text-gray-600 text-sm">{study.challenge}</p>
                  </div>
                  
                  <div>
                    <h5 className="font-semibold text-gray-700 mb-2">Solution</h5>
                    <p className="text-gray-600 text-sm">{study.solution}</p>
                  </div>
                  
                  <div>
                    <h5 className="font-semibold text-gray-700 mb-2">Result</h5>
                    <p className="text-blue-600 text-sm font-medium">{study.result}</p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-500">{study.timeframe}</span>
                    </div>
                    <TrendingUp className="h-5 w-5 text-green-500" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">What Our Clients Say</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                    <p className="text-sm text-blue-600 font-medium">{testimonial.company}</p>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-600 italic">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}