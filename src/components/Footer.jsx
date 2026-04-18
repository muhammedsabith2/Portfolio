import React from 'react';
import { Linkedin, Github, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-800 mt-20 bg-black pt-16 pb-8 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1/2 bg-primary/5 blur-[100px] rounded-t-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
          
          {/* Quick Connect */}
          <div>
            <h3 className="text-xl font-mono font-bold text-white mb-6 flex items-center">
              <span className="text-primary mr-2">&gt;</span> Quick Connect
            </h3>
            <div className="flex flex-col space-y-4">
              <a href="https://linkedin.com/in/muhammed-sabith-zabith123" target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-400 hover:text-primary transition-colors font-mono w-fit">
                <Linkedin size={20} className="mr-3" />
                linkedin.com/in/muhammed-sabith-zabith123
              </a>
              <a href="https://github.com/muhammedsabith2" target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-400 hover:text-primary transition-colors font-mono w-fit">
                <Github size={20} className="mr-3" />
                github.com/muhammedsabith2
              </a>
              <a href="mailto:m.saabith2004@gmail.com" className="flex items-center text-gray-400 hover:text-primary transition-colors font-mono w-fit">
                <Mail size={20} className="mr-3" />
                m.saabith2004@gmail.com
              </a>
            </div>
          </div>

          {/* Verified Signature */}
          <div className="md:text-right">
             <h3 className="text-xl font-mono font-bold text-white mb-6 flex items-center md:justify-end">
              <span className="text-primary mr-2">#</span> Verification
            </h3>
            <div className="bg-[#0a0a0a] p-4 rounded border border-gray-800 inline-block text-left w-full max-w-sm">
              <pre className="text-[10px] sm:text-xs text-gray-500 font-mono overflow-x-auto">
{`-----BEGIN PGP PUBLIC KEY BLOCK-----

mQINBGI...
Identity: Muhammed Sabith
Role: Cybersecurity Analyst
Status: Active, Defending
Signature: VALID
Fingerprint: 4F92 A837 B911 ...
-----END PGP PUBLIC KEY BLOCK-----`}
              </pre>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-gray-600">
          <p>© {currentYear} Muhammed Sabith. All rights reserved.</p>
          <p className="mt-2 md:mt-0">System.out.println("Stay Secure");</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
