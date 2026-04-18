import React from 'react';
import Hero from './components/Hero';
import SkillMatrix from './components/SkillMatrix';
import GitHubFeed from './components/GitHubFeed';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary selection:text-black">
      {/* Background Grid Effect */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(rgba(0, 255, 65, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 65, 0.1) 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-32">
        <Hero />
        <SkillMatrix />
        <GitHubFeed />
        <ContactForm />
      </div>
      <Footer />
    </div>
  );
}

export default App;
