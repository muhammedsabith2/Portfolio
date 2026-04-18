import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

const ContactForm = () => {
  const [status, setStatus] = useState('idle'); // idle, submitting, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate form submission
    setTimeout(() => {
      setStatus('success');
      e.target.reset();
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-10">
      <div className="flex items-center mb-8">
        <h2 className="text-3xl font-bold font-mono text-white flex items-center">
          <span className="text-primary mr-3">03.</span> Secure_Channel
        </h2>
        <div className="h-[1px] bg-primary/30 flex-grow ml-6"></div>
      </div>

      <div className="bg-[#111] terminal-border rounded-xl p-8 max-w-2xl mx-auto relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-24 h-24 border-b border-r border-primary/20 rounded-br-xl"></div>
        
        <div className="mb-8 text-center">
          <p className="text-gray-400 font-mono text-sm">
            Ready to enhance your security posture? Establish a secure connection below.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs font-mono text-primary uppercase tracking-wider block">ID / Alias</label>
              <input 
                type="text" 
                id="name" 
                required
                className="w-full bg-black border border-gray-800 rounded px-4 py-3 text-gray-200 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-mono text-sm placeholder-gray-700"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-mono text-primary uppercase tracking-wider block">Return Address</label>
              <input 
                type="email" 
                id="email" 
                required
                className="w-full bg-black border border-gray-800 rounded px-4 py-3 text-gray-200 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-mono text-sm placeholder-gray-700"
                placeholder="john@example.com"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="message" className="text-xs font-mono text-primary uppercase tracking-wider block">Encrypted Payload</label>
            <textarea 
              id="message" 
              required
              rows={4}
              className="w-full bg-black border border-gray-800 rounded px-4 py-3 text-gray-200 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-mono text-sm placeholder-gray-700 resize-none"
              placeholder="Enter your message here..."
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={status !== 'idle'}
            className="w-full bg-primary/10 border border-primary text-primary py-3 rounded font-mono font-bold hover:bg-primary hover:text-black transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {status === 'idle' && (
              <>
                <Send size={18} className="mr-2 group-hover:translate-x-1 transition-transform" />
                Transmit Data
              </>
            )}
            {status === 'submitting' && (
              <span className="flex items-center">
                <span className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin mr-2"></span>
                Encrypting...
              </span>
            )}
            {status === 'success' && (
              <span className="flex items-center text-primary group-hover:text-black">
                <CheckCircle2 size={18} className="mr-2" />
                Transmission Successful
              </span>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
