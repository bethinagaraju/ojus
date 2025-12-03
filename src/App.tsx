import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Industries from './components/Industries';
import WhyChoose from './components/WhyChoose';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ClientCarousel from './components/ClientCarousel';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        
        <Services />
        <ClientCarousel />
        <Industries />
        <About />
        <WhyChoose />
        
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;