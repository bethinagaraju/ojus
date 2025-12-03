import React from "react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center overflow-hidden"
    >
      {/* Decorative background shapes */}
      <div className="absolute top-20 left-[-100px] w-[400px] h-[400px] bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 right-[-150px] w-[500px] h-[500px] bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-left">
            <h1 className="py-4 text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-12 leading-tight">
              
              IT Staffing & Recruiting
            </h1>

            

            
            <p className="text-xl md:text-2xl text-gray-700 mb-6 leading-relaxed">
              Connecting <span className="font-semibold text-blue-600">Top Talent</span> with{" "}
              <span className="font-semibold text-indigo-600">Leading Companies</span>
            </p>
            <p className="text-lg text-gray-600 mb-10 max-w-xl">
              We specialize in providing exceptional IT staffing solutions across the
              United States, helping businesses find the right talent and professionals
              find their ideal opportunities.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToContact}
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-300"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button
                onClick={() =>
                  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition duration-300"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right Side - Hero Illustration */}
          <div className="flex justify-center lg:justify-end">
            <img
              src="hero.png"
              alt="IT Staffing Illustrations"
              className="w-[600px] lg:w-[500px] drop-shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

