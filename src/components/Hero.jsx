import React, { useState, useEffect } from 'react';
import { Terminal, Shield, Lock } from 'lucide-react';

const Hero = () => {
  const [text, setText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const fullText = "Detecting Threats. Securing Data. Defending Systems.";

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
        setIsTypingComplete(true);
      }
    }, 50); // Speed of typing

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section className="pt-20 pb-10 flex flex-col items-start justify-center relative">
      <div className="absolute top-0 right-0 opacity-10">
        <Shield size={400} />
      </div>
      
      <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/30 text-primary px-4 py-2 rounded-full font-mono text-sm mb-6 shadow-[0_0_15px_rgba(0,255,65,0.2)]">
        <Terminal size={16} />
        <span>System Status: Secure</span>
      </div>
      
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-white">
        Muhammed <span className="text-primary text-shadow-glow">Sabith</span>
      </h1>
      
      <h2 className="text-2xl md:text-3xl font-mono text-gray-400 mb-8 h-12 flex items-center">
        <span className="text-primary mr-2">&gt;</span>
        {text}
        <span className="inline-block w-3 h-8 bg-primary ml-1 animate-blink"></span>
      </h2>
      
      <p className="max-w-2xl text-lg text-gray-500 mb-10 leading-relaxed">
        Cybersecurity Analyst specializing in network defense, threat intelligence, and vulnerability mitigation. Building resilient architectures to withstand tomorrow's zero-day exploits.
      </p>
      
      <div className="flex flex-wrap gap-4 font-mono">
        <a href="#contact" className="bg-primary text-black px-8 py-3 rounded font-bold hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(0,255,65,0.5)] transition-all flex items-center">
          <Lock size={18} className="mr-2" />
          Initiate Contact
        </a>
        <a href="#projects" className="border border-primary/50 text-primary px-8 py-3 rounded font-bold hover:bg-primary/10 transition-all flex items-center">
          <Terminal size={18} className="mr-2" />
          View Logs
        </a>
        <a href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" className="border border-gray-700 text-gray-300 px-8 py-3 rounded font-bold hover:bg-gray-800 transition-all flex items-center">
          <Shield size={18} className="mr-2" />
          Download Resume
        </a>
      </div>
    </section>
  );
};

export default Hero;
