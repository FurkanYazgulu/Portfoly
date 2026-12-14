import React from 'react';
import BlackHoleBackground from './components/BlackHoleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-black text-zinc-100 flex flex-col selection:bg-white selection:text-black">
      <BlackHoleBackground />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow">
          <Hero />
          <Services />
          <About />
          <Skills />
          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
